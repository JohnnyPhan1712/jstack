// Links skills from skills/ into Claude Code, Antigravity, and ChatGPT.
// Shows a preview by default. Run with --apply to make the changes, or --check to fail if out of sync.
// It never touches a real folder, or a link that points outside this repo.
import { readSkills } from './trials.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const home = (...p) => path.join(os.homedir(), ...p);
// An agent counts as installed when its "app" folder exists.
// The ChatGPT desktop app and Codex keep settings in ~/.codex but read skills from ~/.agents/skills.
const targets = {
  'Claude Code': { app: home('.claude'), dir: home('.claude', 'skills') },
  Antigravity: { app: home('.gemini', 'config'), dir: home('.gemini', 'config', 'skills') },
  ChatGPT: { app: home('.codex'), dir: home('.agents', 'skills') },
};
// Limit a rollout to named skills without touching unrelated existing links.
const selected = new Set(process.argv.slice(2).filter(a => !a.startsWith('--')));
const include = name => !selected.size || selected.has(name);
for (const arg of process.argv.slice(2)) {
  if (arg.startsWith('--') && !['--check', '--apply', '--check-linked'].includes(arg)) throw new Error('Unknown option: ' + arg);
}
const linkedOnly = process.argv.includes('--check-linked');
const check = linkedOnly || process.argv.includes('--check');
const apply = !check && process.argv.includes('--apply');
let failed = false;
let outOfSync = false;
const skills = new Map();
for (const { name, dir } of readSkills().values()) {
  if (include(name)) skills.set(name, dir);
}
const stat = (p) => fs.lstatSync(p, { throwIfNoEntry: false });
const same = (a, b) => path.relative(a, b) === '';
const linkTarget = (p) => path.resolve(path.dirname(p), fs.readlinkSync(p));
const inRepo = (p) => {
  const r = path.relative(repo, p);
  return r !== '' && !r.startsWith('..') && !path.isAbsolute(r);
};

for (const [agent, { app, dir }] of Object.entries(targets)) {
  if (!fs.existsSync(app)) {
    console.log(`${agent}: not installed, skipped`);
    continue;
  }
  // The commit hook checks only apps with links owned by this checkout.
  if (linkedOnly && (!fs.existsSync(dir) || !fs.readdirSync(dir).some(name => {
    const p = path.join(dir, name);
    return stat(p)?.isSymbolicLink() && inRepo(linkTarget(p));
  }))) continue;
  if (apply) fs.mkdirSync(dir, { recursive: true });
  const add = [], remove = [], blocked = [];
  let kept = 0;
  for (const name of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (!include(name)) continue;
    const p = path.join(dir, name);
    if (stat(p)?.isSymbolicLink() && inRepo(linkTarget(p)) && !(skills.has(name) && same(linkTarget(p), skills.get(name))))
      remove.push(p);
  }
  for (const [name, source] of skills) {
    const p = path.join(dir, name);
    const s = stat(p);
    if (!s || remove.includes(p)) add.push([source, p]);
    else if (s.isSymbolicLink() && same(linkTarget(p), source)) kept++;
    else blocked.push(name);
  }
  if (apply) {
    for (const p of remove) fs.unlinkSync(p);
    for (const [source, p] of add) fs.symlinkSync(source, p, 'junction');
  } else if (add.length || remove.length) {
    outOfSync = true;
  }
  console.log(`${agent}: ${apply ? 'linked' : 'would link'} ${add.length}, ${apply ? 'removed' : 'would remove'} ${remove.length} old, already right ${kept}`);
  for (const [, p] of add) console.log(`  + ${path.basename(p)}`);
  for (const p of remove) console.log(`  - ${path.basename(p)}`);
  for (const name of blocked) {
    console.log(`  ! ${name}: something else is already there, left alone`);
    failed = true;
  }
}
if (check) {
  if (outOfSync || failed) {
    console.error('Skill links are out of sync. Run: node scripts/link-skills.mjs --apply');
    process.exit(1);
  }
  process.exit(0);
}
if (!apply) console.log('Preview only. Run again with --apply to make these changes.');
process.exit(failed ? 1 : 0);
