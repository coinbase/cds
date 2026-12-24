import { postMetric } from '../analytics';

describe('postMetric', () => {
  const originalFetch = globalThis.fetch;
  const originalDisableTelemetry = process.env.DISABLE_CDS_MCP_TELEMETRY;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalDisableTelemetry === undefined) {
      delete process.env.DISABLE_CDS_MCP_TELEMETRY;
    } else {
      process.env.DISABLE_CDS_MCP_TELEMETRY = originalDisableTelemetry;
    }
  });

  it('bounds telemetry requests with an abort timeout', () => {
    delete process.env.DISABLE_CDS_MCP_TELEMETRY;
    const fetchMock = jest.fn().mockResolvedValue(new Response(null, { status: 204 }));
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    postMetric('cdsMcp', { command: 'init' });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const requestInit = fetchMock.mock.calls[0][1] as RequestInit;
    expect(requestInit.signal).toBeInstanceOf(AbortSignal);
    expect((requestInit.signal as AbortSignal).aborted).toBe(false);
  });

  it('does not send telemetry when opted out', () => {
    process.env.DISABLE_CDS_MCP_TELEMETRY = '1';
    const fetchMock = jest.fn();
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    postMetric('cdsMcp', { command: 'init' });

    expect(fetchMock).not.toHaveBeenCalled();
  });
});
