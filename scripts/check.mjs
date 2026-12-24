// Checks that jstack follows its own rules. Changes nothing.
//   node scripts/check.mjs [--links] [repo folder]
// --links also opens every web link, which needs the internet.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const checkWeb = args.includes('--links');
const root = path.resolve(args.find((a) => !a.startsWith('--')) ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const at = (...p) => path.join(root, ...p);
const rel = (p) => path.relative(root, p).replaceAll('\\', '/');
const read = (p) => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
const list = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : []);
const dirs = (d) => list(d).filter((e) => e.isDirectory()).map((e) => e.name);
const walk = (d) => list(d).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));

const errors = [];
const notes = [];
const fail = (where, what) => errors.push(`${where}: ${what}`);
const SHELVES = ['review', 'trial', 'trusted'];
const MAIN = 'johnny-mode';

// --- Skills ---
const topics = [...read(at('.agents/managing-skills.md')).matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
const skills = new Map();
for (const shelf of dirs(at('skills'))) {
  if (!SHELVES.includes(shelf)) fail(`skills/${shelf}`, 'is not one of the three shelves');
  for (const topic of dirs(at('skills', shelf))) {
    if (!topics.includes(topic)) fail(`skills/${shelf}/${topic}`, 'topic is not in the table in managing-skills.md');
    for (const name of dirs(at('skills', shelf, topic))) {
      if (skills.has(name)) fail(`skills/${shelf}/${topic}/${name}`, 'another skill has the same name');
      skills.set(name, { name, shelf, topic, dir: at('skills', shelf, topic, name) });
    }
  }
}

const realDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '') && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const sixMonthsAgo = new Date();
sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

for (const s of skills.values()) {
  const where = rel(s.dir);
  const file = path.join(s.dir, 'SKILL.md');
  if (!fs.existsSync(file)) {
    fail(where, 'has no SKILL.md');
    continue;
  }
  const head = read(file).match(/^---\n([\s\S]*?)\n---(?:\n|$)/)?.[1] ?? '';
  const name = head.match(/^name:\s*(.+)$/m)?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');
  if (name !== s.name) fail(where, `is called "${name ?? ''}" inside SKILL.md`);
  if (!/^description:\s*\S/m.test(head)) fail(where, 'SKILL.md has no description');
  s.onlyPerson = /^disable-model-invocation:\s*true\s*$/m.test(head);
  if (!list(s.dir).some((e) => /^licen[sc]e/i.test(e.name))) fail(where, 'has no license file');

  try {
    s.source = JSON.parse(read(path.join(s.dir, 'source.json')));
  } catch (e) {
    fail(where, `source.json cannot be read (${e.message})`);
    continue;
  }
  const o = s.source;
  for (const k of ['repo', 'path', 'license']) if (typeof o[k] !== 'string' || !o[k].trim()) fail(where, `source.json has no "${k}"`);
  if (!/^[0-9a-f]{40}$/.test(o.commit ?? '')) fail(where, 'source.json needs the full commit id');
  if (!realDate(o.copied_at)) fail(where, 'source.json has no valid "copied_at" date');
  for (const k of ['needs', 'changes']) if (!Array.isArray(o[k])) fail(where, `source.json needs a "${k}" list`);
  if (s.shelf !== 'review' && !realDate(o.reviewed_at)) fail(where, 'is in use but has no "reviewed_at" date');
  if (realDate(o.reviewed_at) && new Date(o.reviewed_at) < sixMonthsAgo) notes.push(`${s.name} is due for another look (last: ${o.reviewed_at})`);
}

for (const s of skills.values()) {
  for (const need of s.source?.needs ?? []) {
    for (const n of need.match(/^Skills?:\s*(.+)$/)?.[1].split(',').map((x) => x.trim()) ?? []) {
      const other = skills.get(n);
      if (!other) fail(rel(s.dir), `needs the skill "${n}", which is not in jstack`);
      else if (s.shelf !== 'review' && other.shelf === 'review') fail(rel(s.dir), `needs "${n}", which is still in review`);
    }
  }
  // Slipped through twice while adapting skills by hand.
  if (s.source?.repo === 'https://github.com/cursor/plugins' && s.shelf !== 'review')
    for (const f of walk(s.dir).filter((f) => f.endsWith('.md')))
      for (const m of read(f).matchAll(/\.cursor\/|generalPurpose|pstack-models|poteto-mode|agent-transcripts/g))
        fail(rel(f), `still points to Cursor or pstack: "${m[0]}"`);
}

// --- README table ---
const readme = read(at('README.md'));
const rows = readme.split('\n').filter((l) => /^\|.*\]\(skills\//.test(l)).map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
for (const s of skills.values()) {
  const mine = rows.filter((r) => r[1]?.startsWith(`[\`${s.name}\`]`));
  if (s.name === MAIN) {
    if (!readme.includes(`(${rel(s.dir)}/SKILL.md)`)) fail('README.md', `does not link to ${s.name}`);
    continue;
  }
  if (mine.length !== 1) {
    fail('README.md', `${s.name} has ${mine.length} rows in the skill table, not 1`);
    continue;
  }
  const [topic, , , starts, shelf, source] = mine[0];
  if (topic !== s.topic) fail('README.md', `${s.name}: topic should be ${s.topic}`);
  if (shelf !== s.shelf) fail('README.md', `${s.name}: shelf should be ${s.shelf}`);
  if ((starts === 'Only you') !== s.onlyPerson) fail('README.md', `${s.name}: "who starts it" does not match SKILL.md`);
  if (/, changed$/.test(source) !== (s.source?.changes ?? []).length > 0) fail('README.md', `${s.name}: "changed" does not match source.json`);
}
for (const r of rows) if (!skills.has(r[1].match(/`(.+?)`/)?.[1])) fail('README.md', `row for a skill that is not here: ${r[1]}`);
for (const m of read(at('.agents/rejected.md')).matchAll(/^\| \[?`?([a-z0-9-]+)`?/gm))
  if (skills.has(m[1])) fail('.agents/rejected.md', `${m[1]} is rejected but still in skills/`);

// --- Our own files: everything except copied skills ---
const copied = (f) => rel(f).startsWith('skills/') && !rel(f).includes(`/${MAIN}/`);
const own = ['.agents', '.githooks', '.github', 'docs', 'scripts', 'skills'].flatMap((d) => walk(at(d)))
  .concat(list(root).filter((e) => e.isFile()).map((e) => at(e.name)))
  .filter((f) => !copied(f) && /\.(md|mjs|json|yml)$|pre-commit$/.test(f));
const md = own.filter((f) => f.endsWith('.md'));
const noCode = (t) => t.replace(/^[ \t]*(`{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, '');
const slug = (h) => h.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const anchors = (f) => new Set([...noCode(read(f)).matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => slug(m[1])));

const web = new Map();
for (const f of md) {
  for (const [, link] of noCode(read(f)).replace(/`[^`\n]*`/g, '').matchAll(/\]\(\s*<?([^)\s>]+)/g)) {
    if (/^https?:/.test(link)) {
      const url = link.split('#')[0];
      web.set(url, [...(web.get(url) ?? []), rel(f)]);
      continue;
    }
    if (/^[a-z]+:/i.test(link)) continue;
    const [file, anchor] = link.split('#');
    const target = file ? path.resolve(path.dirname(f), decodeURI(file)) : f;
    if (rel(target).split('/')[0] === 'scratch') fail(rel(f), 'links to scratch/, which git ignores');
    else if (!fs.existsSync(target)) fail(rel(f), `broken link: ${link}`);
    else if (anchor && target.endsWith('.md') && !anchors(target).has(anchor)) fail(rel(f), `no such heading: ${link}`);
  }
}

// Words you never want in this repo, one per line. The file itself stays out of git.
const wordFile = at('scratch/private-words.txt');
const words = fs.existsSync(wordFile) ? read(wordFile).split('\n').map((w) => w.trim().toLowerCase()).filter(Boolean) : [];
const secrets = /\b(sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|AIza[\w-]{35})|-----BEGIN [A-Z ]*PRIVATE KEY/;
const homes = /[A-Za-z]:[\\/]+(Users|Workspace)[\\/]+\w|\/(Users|home)\/\w/;
for (const f of own) {
  const text = read(f);
  if (homes.test(text)) fail(rel(f), 'has a path from someone\'s computer');
  if (/[\w.+-]+@(gmail|outlook|hotmail|yahoo|icloud)\.\w+/i.test(text)) fail(rel(f), 'has a personal email address');
  if (/[ăđơưạ-ỹ]/i.test(text.normalize('NFC')) && !f.endsWith('check.mjs')) fail(rel(f), 'has Vietnamese text; this repo is in English');
}
for (const f of [...own, ...walk(at('skills')).filter((f) => /\.(md|json)$/.test(f))]) {
  const text = read(f);
  if (secrets.test(text)) fail(rel(f), 'looks like it holds a key or password');
  for (const w of words) if (text.toLowerCase().includes(w)) fail(rel(f), 'has a word from your private list');
}

// --- Docs ---
const guide = md.filter((f) => rel(f).startsWith('docs/guide/') && path.basename(f) !== 'README.md');
const guideIndex = read(at('docs/guide/README.md'));
for (const f of guide) if (!guideIndex.includes(`(${path.basename(f)})`)) fail('docs/guide/README.md', `does not list ${path.basename(f)}`);
for (const f of md.filter((f) => rel(f).startsWith('docs/')))
  for (const s of skills.values())
    if (s.shelf !== 'trusted' && new RegExp(`\`/?${s.name}\`|(^|[\\s(])/${s.name}\\b|skills/${s.shelf}/`, 'm').test(read(f)))
      fail(rel(f), `mentions ${s.name}, which is not trusted yet`);
for (const s of skills.values())
  if (s.shelf === 'trusted' && !fs.existsSync(at('docs/skills', s.topic, `${s.name}.md`))) fail(rel(s.dir), 'is trusted but has no page in docs/skills/');
for (const f of walk(at('docs/skills')).filter((f) => f.endsWith('.md') && path.basename(f) !== 'README.md'))
  if (skills.get(path.basename(f, '.md'))?.shelf !== 'trusted') fail(rel(f), 'is a page for a skill that is not trusted');

// --- Web links ---
if (checkWeb) {
  const urls = [...web.keys()];
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let url = urls.pop(); url; url = urls.pop()) {
      let result;
      for (let i = 0; i < 2 && result !== 200; i++)
        result = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.message);
      if (result !== 200) fail(web.get(url)[0], `web link does not open (${result}): ${url}`);
    }
  }));
}

for (const n of [...new Set(notes)]) console.log(`note: ${n}`);
for (const e of [...new Set(errors)].sort()) console.error(`error: ${e}`);
console.log(`${skills.size} skills, ${md.length} pages, ${web.size} web links${checkWeb ? ' opened' : ' not opened'}: ${new Set(errors).size} errors`);
process.exit(errors.length ? 1 : 0);
