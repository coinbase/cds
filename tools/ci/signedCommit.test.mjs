import { describe, expect, it } from '@jest/globals';

import {
  buildCommitInput,
  MAX_CONTENTS_BYTES,
  parseRawDiff,
  toFileChanges,
} from './signedCommit.mjs';

const raw = (...entries) => entries.map(([meta, path]) => `${meta}\0${path}\0`).join('');
const added = (mode = '100644') => `:000000 ${mode} 0000000 abc1234 A`;
const modified = `:100644 100644 abc1234 def5678 M`;
const deleted = `:100644 000000 abc1234 0000000 D`;

describe('parseRawDiff', () => {
  it('reads the status, the new mode and the path, whatever characters the path has', () => {
    expect(
      parseRawDiff(
        raw(
          [added(), 'packages/icons/src/svgs/a b.svg'],
          [modified, 'manifest.json'],
          [deleted, 'old.svg'],
        ),
      ),
    ).toEqual([
      { status: 'A', newMode: '100644', path: 'packages/icons/src/svgs/a b.svg' },
      { status: 'M', newMode: '100644', path: 'manifest.json' },
      { status: 'D', newMode: '000000', path: 'old.svg' },
    ]);
  });

  it('reads nothing from an empty diff', () => {
    expect(parseRawDiff('')).toEqual([]);
  });
});

describe('toFileChanges', () => {
  const files = { 'a.png': Buffer.from([0, 255, 16, 128]), 'b.json': Buffer.from('{"a":1}\n') };
  const readFile = (path) => files[path];

  it('sends the bytes of added and changed files as base64, and the paths of deleted ones', () => {
    const { additions, deletions } = toFileChanges(
      [
        { status: 'A', newMode: '100644', path: 'a.png' },
        { status: 'M', newMode: '100644', path: 'b.json' },
        { status: 'D', newMode: '000000', path: 'gone.svg' },
      ],
      readFile,
    );
    expect(additions).toEqual([
      { path: 'a.png', contents: 'AP8QgA==' },
      { path: 'b.json', contents: Buffer.from('{"a":1}\n').toString('base64') },
    ]);
    expect(Buffer.from(additions[0].contents, 'base64')).toEqual(files['a.png']);
    expect(deletions).toEqual([{ path: 'gone.svg' }]);
  });

  it('refuses what the API cannot express instead of dropping it silently', () => {
    expect(() =>
      toFileChanges([{ status: 'A', newMode: '100755', path: 'a.png' }], readFile),
    ).toThrow('file mode 100755 is not supported');
    expect(() =>
      toFileChanges([{ status: 'A', newMode: '120000', path: 'a.png' }], readFile),
    ).toThrow('file mode 120000 is not supported');
    expect(() =>
      toFileChanges([{ status: 'T', newMode: '100644', path: 'a.png' }], readFile),
    ).toThrow('change type T is not supported');
  });

  it('refuses changes over the size one commit may carry', () => {
    const big = Buffer.alloc(Math.ceil((MAX_CONTENTS_BYTES * 3) / 4) + 16);
    expect(() =>
      toFileChanges([{ status: 'A', newMode: '100644', path: 'big.bin' }], () => big),
    ).toThrow('over the 30 MB');
  });
});

describe('buildCommitInput', () => {
  const base = {
    repository: 'coinbase/cds',
    branch: 'icons/2026-12-02',
    expectedHeadOid: 'abc123',
    fileChanges: { additions: [], deletions: [] },
  };

  it('targets the branch and the commit it was cut from', () => {
    expect(buildCommitInput({ ...base, message: 'feat: Publish icons 2026-12-02' })).toEqual({
      branch: { repositoryNameWithOwner: 'coinbase/cds', branchName: 'icons/2026-12-02' },
      message: { headline: 'feat: Publish icons 2026-12-02' },
      expectedHeadOid: 'abc123',
      fileChanges: { additions: [], deletions: [] },
    });
  });

  it('splits a multi-line message into a headline and a body', () => {
    expect(
      buildCommitInput({ ...base, message: 'chore: release icons\n\nBumps the version.\n' })
        .message,
    ).toEqual({
      headline: 'chore: release icons',
      body: 'Bumps the version.',
    });
  });
});
