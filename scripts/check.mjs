// Checks that jstack follows its own rules. Changes nothing.
//   node scripts/check.mjs [--links] [repo folder]
// --links also opens every web link and reads the open issues, which needs the internet.
import { catalogRows } from './sync-catalog.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openIssues, compare } from './issue-status.mjs';
import { approvalErrors, dependencyProblems, skillNames, versionOf, reviewDue } from './trials.mjs';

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
  // ChatGPT ignores the flag above and reads its own file instead.
  const openai = path.join(s.dir, 'agents', 'openai.yaml');
  const onlyPersonInChatGPT = fs.existsSync(openai) && /^\s+allow_implicit_invocation:\s*false\s*$/m.test(read(openai));
  if (s.onlyPerson !== onlyPersonInChatGPT) fail(where, 'SKILL.md and agents/openai.yaml disagree on whether only a person can start it');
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
  if (s.shelf !== 'review' && !realDate(o.reviewed_at)) fail(where, 'needs a "reviewed_at" date');
  if (s.shelf === 'trusted') {
    for (const problem of approvalErrors(o.trust, versionOf(s.dir), s.name)) fail(where, problem);
    for (const problem of dependencyProblems(o.needs ?? [], skills)) fail(where, problem);
  } else if (o.trust != null) fail(where, 'only a trusted skill can carry an approval');
  if (s.shelf !== 'review' && reviewDue(o.reviewed_at)) notes.push(`${s.name} is due for another look (last: ${o.reviewed_at})`);
}

for (const s of skills.values()) {
  for (const n of skillNames(s.source?.needs)) {
    const other = skills.get(n);
    if (!other) fail(rel(s.dir), `needs the skill "${n}", which is not in jstack`);
    else if (s.shelf !== 'review' && other.shelf === 'review') fail(rel(s.dir), `needs "${n}", which is still in review`);
  }
  // Slipped through twice while adapting skills by hand.
  if (s.source?.repo === 'https://github.com/cursor/plugins' && s.shelf !== 'review')
    for (const f of walk(s.dir).filter((f) => f.endsWith('.md')))
      for (const m of read(f).matchAll(/\.cursor\/|generalPurpose|pstack-models|poteto-mode|agent-transcripts|setup-pstack|poteto-help/g))
        fail(rel(f), `still points to Cursor or pstack: "${m[0]}"`);
  if (s.shelf !== 'review')
    for (const f of walk(s.dir).filter((f) => f.endsWith('.md')))
      for (const m of read(f).matchAll(/\/?setup-matt-pocock-skills\b|\/ask-matt\b|\/setup-pstack\b|\/poteto-help\b/g))
        fail(rel(f), `still points to an external setup or pack command: "${m[0]}"`);
}

const section = (text, heading) => {
  const m = text.match(new RegExp(`^## ${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n`, 'm'));
  if (!m) return '';
  const rest = text.slice(m.index + m[0].length);
  const next = rest.search(/^## /m);
  return next === -1 ? rest : rest.slice(0, next);
};

// --- johnny-mode coverage and source.json sync ---
const mainSkill = skills.get(MAIN);
if (mainSkill) {
  const mainMd = read(path.join(mainSkill.dir, 'SKILL.md'));
  const directSection = section(mainMd, 'Direct-use skills');
  const mainBody = directSection ? mainMd.replace(directSection, '') : mainMd;
  const playbookText = walk(path.join(mainSkill.dir, 'playbooks'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => read(f))
    .join('\n');
  const usedText = `${mainBody}\n${playbookText}`;
  const escapeRe = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const mentions = (text, name) => new RegExp(`\\*\\*${escapeRe(name)}\\*\\*|\`/?${escapeRe(name)}\``).test(text);

  const jmUsed = new Set();
  const jmDirect = new Set();
  for (const s of skills.values()) {
    if (s.name === MAIN || s.shelf === 'review') continue;
    if (mentions(usedText, s.name)) jmUsed.add(s.name);
    if (mentions(directSection, s.name)) jmDirect.add(s.name);
    if (s.shelf === 'trusted' && !jmUsed.has(s.name) && !jmDirect.has(s.name))
      fail(rel(mainSkill.dir), `${s.name} is in ${s.shelf} but not mentioned in ${MAIN} (playbooks or Direct-use skills)`);
  }
  const jmNeeds = new Set(skillNames(mainSkill.source?.needs));
  for (const n of jmUsed)
    if (!jmNeeds.has(n)) fail(`${rel(mainSkill.dir)}/source.json`, `needs is missing "${n}", which is used in ${MAIN}`);
  for (const n of jmNeeds)
    if (!jmUsed.has(n)) fail(`${rel(mainSkill.dir)}/source.json`, `needs lists "${n}", which is not used in ${MAIN} playbooks or SKILL.md`);
}

// --- README table ---
const readme = read(at('README.md'));
const rows = catalogRows(readme);
for (const s of skills.values()) {
  const mine = rows.filter(r => r.name === s.name);
  if (s.name === MAIN) {
    if (!readme.includes(`(${rel(s.dir)}/SKILL.md)`)) fail('README.md', `does not link to ${s.name}`);
    continue;
  }
  if (mine.length !== 1) {
    fail('README.md', `${s.name} has ${mine.length} rows in the skill table, not 1`);
    continue;
  }
  const { topic, cells: [link, , starts, shelf, source] } = mine[0];
  if (!link.includes(`href="${rel(s.dir)}/SKILL.md"`)) fail('README.md', `Wrong link for ${s.name}`);
  if (topic !== s.topic) fail('README.md', `${s.name}: topic should be ${s.topic}`);
  if (shelf !== s.shelf) fail('README.md', `${s.name}: shelf should be ${s.shelf}`);
  if ((starts === 'Only you') !== s.onlyPerson) fail('README.md', `${s.name}: "who starts it" does not match SKILL.md`);
  if (/, changed$/.test(source) !== (s.source?.changes ?? []).length > 0) fail('README.md', `${s.name}: "changed" does not match source.json`);
}
for (const r of rows) if (!skills.has(r.name)) fail('README.md', `Unknown skill: ${r.name}`);
for (const m of read(at('.agents/rejected.md')).matchAll(/^\| \[?`?([a-z0-9-]+)`?/gm))
  if (skills.has(m[1])) fail('.agents/rejected.md', `${m[1]} is rejected but still in skills/`);

// --- Issues: no skill already in use left open as a suggestion ---
// The first line that is not a heading holds the link, in our own issues and in the "Suggest a skill" form.
if (checkWeb) {
  let suggestions = [];
  try {
    const issues = openIssues(root);
    suggestions = issues.filter((i) => i.title.startsWith('[Skill]'));
    const rows = compare(root, issues);
    for (const row of rows.filter(r => r.linked))
      notes.push(`open issue #${row.number} has related commits (${row.status}). Verify remaining work.`);
    const unlinked = rows.filter(r => !r.linked).length;
    if (unlinked) notes.push(`${unlinked} open issues without matching Refs in available history. Review with node scripts/issue-status.mjs`);
  } catch (error) {
    notes.push('issue comparison incomplete: ' + error.message);
  }
  for (const i of suggestions) {
    const first = i.body.split(/\r?\n/).find((l) => l.trim() && !l.startsWith('#')) ?? '';
    const urls = first.match(/https?:\/\/[^\s,)]+/g) ?? [];
    for (const s of skills.values()) {
      const { repo, path: from } = s.source ?? {};
      if (s.shelf === 'review' || !repo || !from) continue;
      if (urls.some((u) => u.startsWith(`${repo.replace(/\/$/, '')}/`) && `${u.split(/[?#]/)[0]}/`.includes(`/${from}/`)))
        notes.push(`issue #${i.number} includes ${s.name} already in ${s.shelf}. Verify all suggestions on GitHub before requesting closure.`);
    }
  }
}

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
  for (const [, link] of noCode(read(f)).replace(/href="([^"]+)"/g, ']($1)').replace(/`[^`\n]*`/g, '').matchAll(/\]\(\s*<?([^)\s>]+)/g)) {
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
const personalEmails = /[\w.+-]+@(gmail|outlook|hotmail|yahoo|icloud)\.\w+/i;
for (const f of own) {
  const text = read(f);
  const vietnamese = /[ăđơưạ-ỹ]/i.test(text.normalize('NFC'));
  if (rel(f).startsWith('docs/')) {
    if (!vietnamese) fail(rel(f), 'is not in Vietnamese; docs/ is');
  } else if (vietnamese && !/(check\.mjs|writing-docs\.md)$/.test(f)) fail(rel(f), 'has Vietnamese text; only docs/ is in Vietnamese');
}
const allText = [...new Set([...own, ...walk(at('skills')).filter((f) => /\.(md|json|ya?ml|m?js|cjs|ts|py|sh|txt)$/.test(f))])];
for (const f of allText) {
  const text = read(f);
  if (homes.test(text)) fail(rel(f), 'has a path from someone\'s computer');
  if (personalEmails.test(text)) fail(rel(f), 'has a personal email address');
  if (secrets.test(text)) fail(rel(f), 'looks like it holds a key or password');
  for (const w of words) if (text.toLowerCase().includes(w)) fail(rel(f), 'has a word from your private list');
}

// --- Docs ---
const guide = md.filter((f) => rel(f).startsWith('docs/guide/') && path.basename(f) !== 'README.md');
const guideIndex = read(at('docs/guide/README.md'));
for (const f of guide) if (!guideIndex.includes(`(${path.basename(f)})`)) fail('docs/guide/README.md', `does not list ${path.basename(f)}`);
for (const f of md.filter((f) => rel(f).startsWith('docs/guide/')))
  for (const s of skills.values())
    if (s.shelf !== 'trusted' && new RegExp(`\`/?${s.name}\`|(^|[\\s(])/${s.name}\\b|skills/${s.shelf}/`, 'm').test(read(f)))
      fail(rel(f), `mentions ${s.name}, which is not trusted yet`);
const page = (s) => `${s.topic}/${s.name}.md`;
const inUse = [...skills.values()].filter((s) => s.shelf !== 'review');
const skillIndex = fs.existsSync(at('docs/skills/README.md')) ? read(at('docs/skills/README.md')) : '';
for (const s of inUse) {
  if (!fs.existsSync(at('docs/skills', page(s)))) fail(rel(s.dir), `has no page at docs/skills/${page(s)}`);
  if (!skillIndex.includes(`(${page(s)})`)) fail('docs/skills/README.md', `does not list ${s.name}`);
}
const pages = new Set([at('docs/skills/README.md'), ...inUse.map((s) => at('docs/skills', page(s)))]);
for (const f of walk(at('docs/skills'))) if (f.endsWith('.md') && !pages.has(f)) fail(rel(f), 'does not match a skill in trial or trusted');

// --- Web links ---
if (checkWeb) {
  const urls = [...web.keys()];
  await Promise.all(Array.from({ length: 12 }, async () => {
    for (let url = urls.pop(); url; url = urls.pop()) {
      let result;
      for (let i = 0; i < 2 && result !== 200; i++)
        result = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.message);
      if (result === 429) notes.push(`web link not checked, the site is limiting requests: ${url}`);
      else if (result !== 200) fail(web.get(url)[0], `web link does not open (${result}): ${url}`);
    }
  }));
}

for (const n of [...new Set(notes)]) console.log(`note: ${n}`);
for (const e of [...new Set(errors)].sort()) console.error(`error: ${e}`);
console.log(`${skills.size} skills, ${md.length} pages, ${web.size} web links${checkWeb ? ' opened' : ' not opened'}: ${new Set(errors).size} errors`);
process.exit(errors.length ? 1 : 0);
