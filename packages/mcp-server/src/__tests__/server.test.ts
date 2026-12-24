import { type ChildProcessWithoutNullStreams, spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

type JsonRpcResponse = {
  id: number;
  result?: Record<string, unknown>;
  error?: { code: number; message: string };
};

type StartServerOptions = {
  args?: string[];
  telemetryDisabled?: boolean;
};

const PACKAGE_ROOT = path.resolve(__dirname, '..', '..');
const REPO_ROOT = path.resolve(PACKAGE_ROOT, '..', '..');
const SERVER_ENTRY = path.join(PACKAGE_ROOT, 'src', 'server.ts');
const packageJson = JSON.parse(
  fs.readFileSync(path.join(PACKAGE_ROOT, 'package.json'), 'utf8'),
) as { version: string };

const initializeParams = {
  protocolVersion: '2024-11-05',
  capabilities: {},
  clientInfo: { name: 'cds-mcp-test', version: '1.0.0' },
};

const createClient = (child: ChildProcessWithoutNullStreams) => {
  let buffer = '';
  const pending = new Map<number, (response: JsonRpcResponse) => void>();

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk: string) => {
    buffer += chunk;
    let newlineIndex = buffer.indexOf('\n');
    while (newlineIndex !== -1) {
      const line = buffer.slice(0, newlineIndex).trim();
      buffer = buffer.slice(newlineIndex + 1);
      if (line) {
        const message = JSON.parse(line) as JsonRpcResponse;
        pending.get(message.id)?.(message);
        pending.delete(message.id);
      }
      newlineIndex = buffer.indexOf('\n');
    }
  });

  let nextId = 1;

  const request = (method: string, params: Record<string, unknown>) =>
    new Promise<JsonRpcResponse>((resolve) => {
      const id = nextId++;
      pending.set(id, resolve);
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });

  const notify = (method: string) => {
    child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method })}\n`);
  };

  return { child, request, notify };
};

const waitForExit = (child: ChildProcessWithoutNullStreams, timeoutMs: number) =>
  new Promise<number | null>((resolve, reject) => {
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`Server did not exit within ${timeoutMs}ms`));
    }, timeoutMs);

    child.once('exit', (code) => {
      clearTimeout(timer);
      resolve(code);
    });
  });

describe('cds-mcp-server', () => {
  const children: ChildProcessWithoutNullStreams[] = [];
  let tempDir: string;

  const startServer = ({ args = [], telemetryDisabled = true }: StartServerOptions = {}) => {
    const env = { ...process.env };
    if (telemetryDisabled) {
      env.DISABLE_CDS_MCP_TELEMETRY = '1';
    } else {
      delete env.DISABLE_CDS_MCP_TELEMETRY;
    }

    const child = spawn(process.execPath, ['--import', 'tsx', ...args, SERVER_ENTRY], {
      cwd: REPO_ROOT,
      env,
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    children.push(child);
    return createClient(child);
  };

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cds-mcp-server-'));
  });

  afterEach(async () => {
    for (const child of children.splice(0)) {
      if (child.exitCode === null && child.signalCode === null) {
        child.kill();
        await once(child, 'exit');
      }
    }
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('reports capabilities in the initialize result and exits when stdin closes', async () => {
    const { child, request, notify } = startServer();

    const initialize = await request('initialize', initializeParams);
    expect(initialize.error).toBeUndefined();
    const result = initialize.result as {
      serverInfo: Record<string, unknown>;
      capabilities: Record<string, unknown>;
    };

    expect(result.serverInfo).toMatchObject({ name: 'cds', version: packageJson.version });
    expect(result.serverInfo).not.toHaveProperty('capabilities');
    expect(result.capabilities.resources).toBeDefined();
    expect(result.capabilities.tools).toBeDefined();

    notify('notifications/initialized');
    const tools = await request('tools/list', {});
    expect((tools.result as { tools: { name: string }[] }).tools.map((tool) => tool.name)).toEqual([
      'list-cds-routes',
      'get-cds-doc',
    ]);

    const exitPromise = waitForExit(child, 3_000);
    child.stdin.end();
    await expect(exitPromise).resolves.toBe(0);
  });

  it('exits promptly when stdin closes while a telemetry request is still pending', async () => {
    const preloadPath = path.join(tempDir, 'hanging-fetch.mjs');
    fs.writeFileSync(
      preloadPath,
      [
        'globalThis.fetch = () => {',
        '  setInterval(() => {}, 1_000);',
        '  return new Promise(() => {});',
        '};',
        '',
      ].join('\n'),
    );

    const { child, request } = startServer({
      args: ['--import', pathToFileURL(preloadPath).href],
      telemetryDisabled: false,
    });

    const initialize = await request('initialize', initializeParams);
    expect(initialize.error).toBeUndefined();

    const exitPromise = waitForExit(child, 1_500);
    child.stdin.end();
    await expect(exitPromise).resolves.toBe(0);
  });
});
