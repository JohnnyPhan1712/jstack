// Read-only comparison. A reference is a reason to review an issue, never proof of completion.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

function run(root, command, args) {
  return execFileSync(command, args, { cwd: root, encoding: 'utf8', timeout: 20000,
    maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });
}

export function openIssues(root) {
  const rows = JSON.parse(run(root, 'gh', ['issue', 'list', '--state', 'open', '--limit', '500',
    '--json', 'number,title,body,labels']));
  if (rows.length === 500) throw Error('Issue listing reached the limit. Check remaining pages.');
  return rows;
}

export function references(log) {
  const refs = new Map();
  for (const entry of log.split('\0')) {
    const [hash, ...lines] = entry.trim().split(/\r?\n/);
    for (const line of lines) {
      const match = /^Refs:\s*#([1-9]\d*)\s*$/i.exec(line);
      if (match && !refs.has(+match[1])) refs.set(+match[1], hash);
    }
  }
  return refs;
}

export function compare(root, issues) {
  const read = rev => references(run(root, 'git', ['log', '--format=%h%n%B%x00', '--grep=^Refs:', '-i', rev, '--']));
  const local = read('HEAD');
  let upstream;
  try {
    upstream = read('refs/remotes/origin/main');
  } catch {
    // Shallow checkouts and offline copies may have no tracking ref.
  }
  return issues.map(({ number, title, labels }) => {
    const head = local.get(number);
    const remote = upstream?.get(number);
    const status = [
      head && head !== remote ? 'HEAD ' + head : '',
      remote ? 'origin/main ' + remote : '',
      !head && !remote ? 'no matching Refs in available history' : '',
      !upstream ? 'origin/main unavailable' : '',
    ].filter(Boolean).join(', ');
    return { number, title, labels: labels.map(l => l.name), status, linked: !!(head || remote) };
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  try {
    const rows = compare(root, openIssues(root));
    console.log(rows.length + ' open issues. Local tracking refs only. Check acceptance criteria before closing.');
    for (const row of rows)
      console.log(`#${row.number} [${row.labels.join(', ')}] ${row.title} | ${row.status}`);
  } catch (error) {
    console.error('Issue comparison unavailable:', error.message);
    process.exitCode = 1;
  }
}
