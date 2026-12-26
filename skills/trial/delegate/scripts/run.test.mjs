// Uses fake workers, so it spends no quota: node --test run.test.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { run } from './run.mjs';

const fake = `
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const [, , mode, ...args] = process.argv;
const agy = args.includes('-p');
const prompt = agy ? args[args.indexOf('-p') + 1] : fs.readFileSync(0, 'utf8');
if (!prompt.includes('Do this yourself')) process.exit(9);
fs.writeFileSync(process.env.DELEGATE_TEST_LOG, JSON.stringify(args));
const say = (response, extra = {}) => {
  if (agy) console.log(JSON.stringify({ status: 'SUCCESS', response, ...extra }));
  else { fs.writeFileSync(args[args.indexOf('-o') + 1], response); console.log(JSON.stringify({ type: 'turn.completed', usage: { output_tokens: 5 } })); }
};
if (mode === 'write') { fs.writeFileSync('a b é.txt', 'new'); say('done'); }
if (mode === 'claims') say('all done');
if (mode === 'denied') { console.error('auto-denied'); say('', { denied_actions: [{ action: 'command' }] }); }
if (mode === 'quota') { console.log(JSON.stringify({ type: 'turn.failed', error: { message: 'usage limit reached' } })); process.exit(1); }
if (mode === 'breaks') { fs.writeFileSync('half.txt', 'x'); process.exit(1); }
if (mode === 'hangs') setTimeout(() => {}, 60000);
if (mode === 'commits') { fs.writeFileSync('c.txt', 'x'); execFileSync('git', ['add', '.']); execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.com', 'commit', '-qm', 'x']); say('done'); }
`;

function setup(t, { agy = 'write', codex = 'write', git = true } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delegate-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const cwd = path.join(dir, 'pro ject');
  fs.mkdirSync(cwd);
  if (git) execFileSync('git', ['init', '-q'], { cwd });
  fs.writeFileSync(path.join(cwd, 'mine.txt'), 'user work');
  const script = path.join(dir, 'fake.mjs');
  fs.writeFileSync(script, fake);
  const brief = path.join(dir, 'brief.md');
  fs.writeFileSync(brief, 'Write "a file" & keep `ticks`\nsecond line');
  const log = path.join(dir, 'log.json');
  process.env.DELEGATE_TEST_LOG = log;
  const bins = { agy: [process.execPath, script, agy], codex: [process.execPath, script, codex] };
  return { args: () => JSON.parse(fs.readFileSync(log, 'utf8')),
    go: (o) => run({ from: 'claude', job: 'code', brief, cwd, allow: ['npm test'], ...o }, { bins }) };
}

test('reports only what the worker changed', async (t) => {
  const s = setup(t);
  const r = await s.go();
  assert.equal(r.status, 'changed');
  assert.deepEqual(r.files, ['a b é.txt']);
  assert.match(r.worker, /^agy /);
  assert.match(s.args().join(' '), /command\(npm test\)/);
});
test('works outside git', async (t) => {
  assert.deepEqual((await setup(t, { git: false }).go()).files, ['a b é.txt']);
});
test('falls back when Antigravity is refused but claims success', async (t) => {
  const r = await setup(t, { agy: 'denied' }).go();
  assert.match(r.worker, /^codex /);
  assert.match(r.tried[0].why, /permission refused: command/);
});
test('a claim without files is not success', async (t) => {
  assert.equal((await setup(t, { agy: 'claims', codex: 'claims' }).go()).status, 'none');
});
test('quota failure is reported', async (t) => {
  const r = await setup(t, { codex: 'quota' }).go({ job: 'hard' });
  assert.equal(r.status, 'none');
  assert.match(r.tried[0].why, /usage limit/);
});
test('half-finished files stop the fallback', async (t) => {
  const r = await setup(t, { agy: 'breaks' }).go();
  assert.equal(r.status, 'partial');
  assert.match(r.worker, /^agy /);
});
test('a hanging worker is stopped', async (t) => {
  const r = await setup(t, { agy: 'hangs' }).go({ minutes: 0.02 });
  assert.equal(r.status, 'none');
  assert.equal(r.tried.length, 1);
});
test('a commit by the worker is flagged', async (t) => {
  assert.equal((await setup(t, { agy: 'commits' }).go()).committed, true);
});
test('Codex never delegates to itself', async (t) => {
  assert.match((await setup(t).go({ from: 'codex' })).worker, /^agy /);
  assert.equal((await setup(t).go({ from: 'codex', job: 'hard' })).status, 'none');
});
test('Antigravity is skipped without an allowed command', async (t) => {
  assert.match((await setup(t).go({ allow: [] })).worker, /^codex /);
});
test('review is read-only and returns the report', async (t) => {
  const s = setup(t, { codex: 'claims' });
  assert.equal((await s.go({ job: 'review' })).status, 'reported');
  assert.ok(s.args().includes('read-only'));
});
test('effort override reaches both workers', async (t) => {
  assert.match((await setup(t).go({ effort: 'high' })).worker, /neon-high/);
  assert.match((await setup(t).go({ job: 'careful', effort: 'high' })).worker, / high$/);
});
test('bad input is refused', async (t) => {
  await assert.rejects(setup(t).go({ from: 'agy' }), /--from/);
  await assert.rejects(setup(t).go({ job: 'toString' }), /--job/);
  await assert.rejects(setup(t).go({ minutes: NaN }), /--minutes/);
});
