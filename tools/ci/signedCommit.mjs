import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/**
 * Commits the staged changes to a branch through the GitHub API instead of `git commit` and
 * `git push`. GitHub signs a commit made this way with the workflow token, and the protected
 * branches of this repository only accept signed commits (a bot commit made with plain git is
 * unsigned and blocks the merge of a sync pull request).
 *
 * The API takes file contents, so the commit is one request. A file mode other than 100644 (an
 * executable or a symlink) cannot be expressed and is refused.
 */

const NORMAL_FILE_MODE = '100644';
// A conservative cap on the request body; a regular sync is a few megabytes.
export const MAX_CONTENTS_BYTES = 30 * 1024 * 1024;

const COMMIT_MUTATION = `
  mutation ($input: CreateCommitOnBranchInput!) {
    createCommitOnBranch(input: $input) {
      commit { oid url signature { isValid state wasSignedByGitHub } }
    }
  }
`;

/** The staged changes from `git diff --cached --raw -z --no-renames`. */
export const parseRawDiff = (output) => {
  const tokens = output.split('\0');
  const changes = [];
  for (let index = 0; index + 1 < tokens.length; index += 2) {
    if (!tokens[index].startsWith(':')) continue;
    const [, newMode, , , status] = tokens[index].slice(1).split(' ');
    changes.push({ status, newMode, path: tokens[index + 1] });
  }
  return changes;
};

/** The API's `fileChanges` for the staged changes; `readFile` returns a file's bytes. */
export const toFileChanges = (changes, readFile) => {
  const additions = [];
  const deletions = [];
  let bytes = 0;
  changes.forEach(({ status, newMode, path }) => {
    if (status === 'D') {
      deletions.push({ path });
      return;
    }
    if (status !== 'A' && status !== 'M') {
      throw new Error(`Cannot commit ${path}: change type ${status} is not supported.`);
    }
    if (newMode !== NORMAL_FILE_MODE) {
      throw new Error(
        `Cannot commit ${path}: file mode ${newMode} is not supported by createCommitOnBranch.`,
      );
    }
    const contents = readFile(path).toString('base64');
    bytes += contents.length;
    additions.push({ path, contents });
  });
  if (bytes > MAX_CONTENTS_BYTES) {
    throw new Error(
      `The changes are ${Math.round(bytes / 1024 / 1024)} MB, over the ${MAX_CONTENTS_BYTES / 1024 / 1024} MB that one signed commit may carry.`,
    );
  }
  return { additions, deletions };
};

/** The mutation input; the commit message is a headline and an optional body. */
export const buildCommitInput = ({ repository, branch, expectedHeadOid, message, fileChanges }) => {
  const [headline, ...rest] = message.split('\n');
  const body = rest.join('\n').trim();
  return {
    branch: { repositoryNameWithOwner: repository, branchName: branch },
    message: body ? { headline, body } : { headline },
    expectedHeadOid,
    fileChanges,
  };
};

const run = (command, args, input) =>
  execFileSync(command, args, { input, encoding: 'utf-8', maxBuffer: 256 * 1024 * 1024 });
const git = (...args) => run('git', args).trim();

/** Points the remote branch at `sha`, creating it, or replacing an earlier push of the same day. */
const pointBranchAt = (repository, branch, sha) => {
  try {
    run('gh', [
      'api',
      '-X',
      'POST',
      `repos/${repository}/git/refs`,
      '-f',
      `ref=refs/heads/${branch}`,
      '-f',
      `sha=${sha}`,
    ]);
  } catch {
    run('gh', [
      'api',
      '-X',
      'PATCH',
      `repos/${repository}/git/refs/heads/${branch}`,
      '-f',
      `sha=${sha}`,
      '-F',
      'force=true',
    ]);
  }
};

const parseArguments = (args) => {
  const options = { resetBranch: false };
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] === '--branch') options.branch = args[(index += 1)];
    else if (args[index] === '--message') options.message = args[(index += 1)];
    else if (args[index] === '--reset-branch') options.resetBranch = true;
  }
  if (!options.branch || !options.message) {
    throw new Error(
      'Usage: signedCommit.mjs --branch <branch> --message <message> [--reset-branch]',
    );
  }
  return options;
};

const main = () => {
  const { branch, message, resetBranch } = parseArguments(process.argv.slice(2));
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository) throw new Error('GITHUB_REPOSITORY is not set.');

  const head = git('rev-parse', 'HEAD');
  const changes = parseRawDiff(run('git', ['diff', '--cached', '--raw', '-z', '--no-renames']));
  if (!changes.length) throw new Error('Nothing is staged, so there is nothing to commit.');
  const fileChanges = toFileChanges(changes, (path) => readFileSync(path));

  // With --reset-branch the branch starts again from the current commit, as a forced push did.
  if (resetBranch) pointBranchAt(repository, branch, head);
  const input = buildCommitInput({
    repository,
    branch,
    expectedHeadOid: head,
    message,
    fileChanges,
  });
  const response = JSON.parse(
    run(
      'gh',
      ['api', 'graphql', '--input', '-'],
      JSON.stringify({ query: COMMIT_MUTATION, variables: { input } }),
    ),
  );
  const commit = response.data?.createCommitOnBranch?.commit;
  if (!commit)
    throw new Error(`createCommitOnBranch failed: ${JSON.stringify(response.errors ?? response)}`);

  // The local clone follows the commit the API made, so later steps can build on it.
  git('fetch', 'origin', `+refs/heads/${branch}:refs/remotes/origin/${branch}`);
  git('checkout', '-B', branch);
  git('reset', '--hard', `origin/${branch}`);

  const { isValid, state, wasSignedByGitHub } = commit.signature ?? {};
  console.log(
    `Committed ${commit.oid} to ${branch}: signature ${state ?? 'none'}, valid=${isValid}, signed by GitHub=${wasSignedByGitHub}`,
  );
  if (!isValid)
    console.log(
      `::warning::The commit ${commit.oid} is not verified yet; the pull request may not be mergeable.`,
    );
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
