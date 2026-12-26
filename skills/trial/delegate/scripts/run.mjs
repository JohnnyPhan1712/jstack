// Runs one brief on Codex or Antigravity and prints a short JSON result.
//   node run.mjs --from claude|codex --job <name in routes.json> --brief <file> --cwd <folder>
//                [--allow "<exact command>"]... [--effort low|medium|high|xhigh] [--minutes 15]
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const here = path.dirname(fileURLToPath(import.meta.url));
const EFFORTS = ['low', 'medium', 'high', 'xhigh'];
const RULES = `

Standing rules:
- Do this yourself. Do not use a delegate skill or hand any part to another agent.
- Stay inside the current folder. Do not commit, push, install anything or delete files you did not create.
- Do not open .env files, keys or credentials.
- Make the smallest change that fully does the job.
- Finish with at most 10 lines: files changed, checks run with their real result, anything unfinished or guessed.`;

// npm installs Codex on Windows as a .cmd file, which mangles arguments, so run its script directly.
export function findBin(name) {
  for (const dir of (process.env.PATH ?? '').split(path.delimiter).filter(path.isAbsolute)) {
    const exe = path.join(dir, process.platform === 'win32' ? `${name}.exe` : name);
    if (fs.existsSync(exe)) return [exe];
    const script = path.join(dir, 'node_modules/@openai/codex/bin/codex.js');
    if (process.platform === 'win32' && name === 'codex' && fs.existsSync(script)) return [process.execPath, script];
  }
  return null;
}

const git = (cwd, ...args) => {
  const r = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28, windowsHide: true });
  return r.status === 0 ? r.stdout : null;
};

function snapshot(cwd) {
  const listed = git(cwd, 'ls-files', '-coz', '--exclude-standard');
  const walk = (d) => fs.readdirSync(path.join(cwd, d), { withFileTypes: true }).flatMap((e) => {
    if (['.git', 'node_modules'].includes(e.name)) return [];
    const p = d ? `${d}/${e.name}` : e.name;
    return e.isDirectory() ? walk(p) : [p];
  });
  const files = new Map();
  for (const f of listed === null ? walk('') : listed.split('\0').filter(Boolean)) {
    const s = fs.lstatSync(path.join(cwd, f), { throwIfNoEntry: false });
    if (s) files.set(f, `${s.size}:${s.mtimeMs}`);
  }
  return { files, head: git(cwd, 'rev-parse', '-q', '--verify', 'HEAD') };
}

const changes = (a, b) => [...new Set([...a.files.keys(), ...b.files.keys()])]
  .filter((f) => a.files.get(f) !== b.files.get(f)).sort();

const json = (text) => { try { return JSON.parse(text); } catch { return null; } };

function command(step, { prompt, allow, readOnly, reportFile }) {
  if (step.worker === 'codex') return {
    args: ['exec', '--ephemeral', '--skip-git-repo-check', '--json', '-s', readOnly ? 'read-only' : 'workspace-write',
      '-m', step.model, '-c', `model_reasoning_effort=${step.effort}`, '-o', reportFile, '-'],
    input: prompt,
  };
  return {
    args: ['-p', prompt, '--mode', 'accept-edits', '--model', step.model, '--output-format', 'json',
      '--settings', JSON.stringify({ permissions: { allow: allow.map((c) => `command(${c})`) } })],
    input: '',
  };
}

function start(bin, { args, input }, cwd, ms) {
  return new Promise((done) => {
    const child = spawn(bin[0], [...bin.slice(1), ...args], { cwd, windowsHide: true, detached: process.platform !== 'win32' });
    let out = '', err = '', timedOut = false;
    child.stdout.setEncoding('utf8').on('data', (d) => { out += d; });
    child.stderr.setEncoding('utf8').on('data', (d) => { err += d; });
    child.stdin.on('error', () => {});
    child.stdin.end(input);
    const timer = setTimeout(() => {
      timedOut = true;
      if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true });
      else try { process.kill(-child.pid, 'SIGKILL'); } catch {}
    }, ms);
    child.on('error', (e) => { clearTimeout(timer); done({ code: -1, out, err: e.message, timedOut }); });
    child.on('close', (code) => { clearTimeout(timer); done({ code, out, err, timedOut }); });
  });
}

function readResult(worker, r, reportFile) {
  if (worker === 'agy') {
    const o = json(r.out) ?? {};
    return { report: o.response ?? '', usage: o.usage, denied: (o.denied_actions ?? []).map((d) => d.action),
      ok: r.code === 0 && o.status === 'SUCCESS' && !!o.response, error: r.err };
  }
  const events = r.out.split('\n').map(json).filter(Boolean);
  const bad = events.filter((e) => ['error', 'turn.failed'].includes(e.type)).map((e) => e.message ?? e.error?.message);
  return { report: fs.existsSync(reportFile) ? fs.readFileSync(reportFile, 'utf8') : '', denied: [],
    usage: events.findLast((e) => e.type === 'turn.completed')?.usage,
    ok: r.code === 0, error: bad.filter(Boolean).join('\n') || r.err };
}

export async function run({ from, job, brief, cwd, allow = [], effort, minutes = 15 }, { bins = {}, routes } = {}) {
  routes ??= json(fs.readFileSync(path.join(here, '../routes.json'), 'utf8'));
  if (!['claude', 'codex'].includes(from)) throw new Error('--from must be claude or codex');
  if (!Object.hasOwn(routes, job ?? '')) throw new Error(`--job must be one of: ${Object.keys(routes).join(', ')}`);
  if (effort && !EFFORTS.includes(effort)) throw new Error(`--effort must be one of: ${EFFORTS.join(', ')}`);
  if (!(minutes > 0)) throw new Error('--minutes must be a positive number');
  if (!brief || !cwd) throw new Error('--brief and --cwd are required');
  const prompt = fs.readFileSync(brief, 'utf8').trim() + RULES;
  if (!fs.statSync(cwd).isDirectory()) throw new Error('--cwd is not a folder');

  const readOnly = job === 'review';
  const tried = [];
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'delegate-'));
  try {
    for (const route of routes[job]) {
      const step = { ...route };
      if (effort && step.worker === 'codex') step.effort = effort;
      if (effort && step.worker === 'agy') step.model = step.model.replace(/-(low|medium|high|xhigh)$/, `-${effort}`);
      const name = [step.worker, step.model, step.effort].filter(Boolean).join(' ');
      const skip = (why) => tried.push({ worker: name, why });
      if (from === 'codex' && step.worker === 'codex') { skip('Codex only delegates downward'); continue; }
      if (step.worker === 'agy' && !allow.length) { skip('needs --allow with the check command'); continue; }
      if (step.worker === 'agy' && process.platform === 'win32' && prompt.length > 30000) { skip('brief too long for the Windows command line'); continue; }
      const bin = bins[step.worker] ?? findBin(step.worker);
      if (!bin) { skip('not installed'); continue; }

      const reportFile = path.join(temp, `${step.worker}.txt`);
      const before = snapshot(cwd);
      const began = Date.now();
      const raw = await start(bin, command(step, { prompt, allow, readOnly, reportFile }), cwd, minutes * 60000);
      const after = snapshot(cwd);
      const files = changes(before, after);
      const committed = before.head !== after.head;
      const got = readResult(step.worker, raw, reportFile);
      const ok = got.ok && !raw.timedOut;
      const why = raw.timedOut ? `stopped after ${minutes} minutes`
        : got.denied.length ? `permission refused: ${got.denied.join(', ')}`
        : ok ? 'finished without changing a file'
        : (got.error || `exit ${raw.code}`).trim().slice(-400);

      if (files.length || committed || (readOnly && ok && got.report)) return {
        status: readOnly && !files.length && !committed ? 'reported' : ok ? 'changed' : 'partial',
        worker: name, seconds: Math.round((Date.now() - began) / 1000),
        files: files.slice(0, 40), fileCount: files.length, committed,
        ...(ok ? {} : { why }), ...(got.denied.length ? { denied: got.denied } : {}),
        report: got.report.trim().slice(0, readOnly ? 6000 : 1500), usage: got.usage, tried,
      };
      skip(why);
      if (raw.timedOut) break;
    }
    return { status: 'none', tried };
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  try {
    const { values } = parseArgs({ options: {
      from: { type: 'string' }, job: { type: 'string' }, brief: { type: 'string' }, cwd: { type: 'string' },
      allow: { type: 'string', multiple: true }, effort: { type: 'string' }, minutes: { type: 'string', default: '15' },
    } });
    const result = await run({ ...values, minutes: Number(values.minutes) });
    console.log(JSON.stringify(result, null, 1));
    process.exitCode = ['changed', 'reported'].includes(result.status) ? 0 : 1;
  } catch (e) {
    console.error(`delegate: ${e.message}`);
    process.exitCode = 2;
  }
}
