// Checks that jstack follows its own rules. Changes nothing.
//   node scripts/check.mjs [--links] [repo folder]
// --links also opens every web link and reads the open issues, which needs the internet.
import { catalogRows, syncCatalog } from './sync-catalog.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openIssues, compare } from './issue-status.mjs';
import { readSkills, approvalErrors, dependencyProblems, skillNames, versionOf, reviewDue, scratchDir } from './trials.mjs';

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
const MAIN = 'johnny-mode';

// --- Skills ---
const topics = [...read(at('.agents/managing-skills.md')).matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
const skills = readSkills(at('skills'));

const realDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s ?? '') && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);

for (const s of skills.values()) {
  const where = rel(s.dir);
  const file = path.join(s.dir, 'SKILL.md');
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

  const o = s.source;
  for (const k of ['repo', 'path', 'license']) if (typeof o[k] !== 'string' || !o[k].trim()) fail(where, `source.json has no "${k}"`);
  if (!/^[0-9a-f]{40}$/.test(o.commit ?? '')) fail(where, 'source.json needs the full commit id');
  if (!realDate(o.copied_at)) fail(where, 'source.json has no valid "copied_at" date');
  for (const k of ['needs', 'changes']) if (!Array.isArray(o[k])) fail(where, `source.json needs a "${k}" list`);
  if (!realDate(o.reviewed_at)) fail(where, 'needs a "reviewed_at" date');
  if (s.status === 'trusted') {
    for (const problem of approvalErrors(o.trust, versionOf(s.dir), s.name)) fail(where, problem);
    for (const problem of dependencyProblems(o.needs ?? [], skills)) fail(where, problem);
  } else if (o.trust != null) fail(where, 'only a trusted skill can carry an approval');
  if (reviewDue(o.reviewed_at)) notes.push(`${s.name} is due for another look (last: ${o.reviewed_at})`);
}

for (const s of skills.values()) {
  for (const n of skillNames(s.source?.needs)) {
    const other = skills.get(n);
    if (!other) fail(rel(s.dir), `needs the skill "${n}", which is not in jstack`);
  }
  if (s.name !== MAIN) {
    const body = read(path.join(s.dir, 'SKILL.md')).replace(/```[\s\S]*?```/g, '');
    const declared = skillNames(s.source.needs);
    // Only action references imply use. A design system already in the project is context.
    for (const [, name] of body.matchAll(/\b(?:use|read|consult|invoke|run|in|of|via|with help from|through|and) \*\*([a-z][a-z0-9-]*)\*\*/gi)) {
      if (skills.has(name) && name !== s.name && !declared.includes(name))
        fail(rel(s.dir), `declare helper "${name}" in source.json`);
    }
    for (const [, name] of body.matchAll(/\b(?:use|invoke|run|and) \*\*([a-z]+-[a-z-]+)\*\*/gi))
      if (!skills.has(name)) fail(rel(s.dir), `unknown helper "${name}"`);
    for (const [, ref] of body.matchAll(/`((?:references|assets|scripts)\/[\w./-]+)`/g))
      if (ref.split('/').includes('..') || !fs.existsSync(path.join(s.dir, ref)))
        fail(rel(s.dir), 'missing bundled reference: ' + ref);
  }
  // Slipped through twice while adapting skills by hand.
  if (s.source?.repo === 'https://github.com/cursor/plugins')
    for (const f of walk(s.dir).filter((f) => f.endsWith('.md')))
      for (const m of read(f).matchAll(/\.cursor\/|generalPurpose|pstack-models|poteto-mode|agent-transcripts|setup-pstack|poteto-help/g))
        fail(rel(f), `still points to Cursor or pstack: "${m[0]}"`);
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
  const index = path.join(mainSkill.dir, 'principles.md');
  const usedText = `${mainBody}\n${playbookText}\n${fs.existsSync(index) ? read(index) : ''}`;
  const escapeRe = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const mentions = (text, name) => new RegExp(`\\*\\*${escapeRe(name)}\\*\\*|\`/?${escapeRe(name)}\``).test(text);

  const jmUsed = new Set();
  const jmDirect = new Set();
  for (const s of skills.values()) {
    if (s.name === MAIN) continue;
    if (mentions(usedText, s.name)) jmUsed.add(s.name);
    if (mentions(directSection, s.name)) jmDirect.add(s.name);
    if (!jmUsed.has(s.name) && !jmDirect.has(s.name))
      fail(rel(mainSkill.dir), `${s.name} is in ${s.status} but not mentioned in ${MAIN} (playbooks or Direct-use skills)`);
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
if (syncCatalog(readme, skills) !== readme) fail('README.md', 'Run node scripts/sync-catalog.mjs --apply');
for (const { topic } of rows)
  if (!topics.includes(topic)) fail(topic, 'topic missing in managing-skills.md');
for (const s of skills.values()) {
  const count = rows.filter(r => r.name === s.name).length;
  if (count !== 1) fail('README.md', `${s.name} has ${count} rows instead of one`);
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
      if (!repo || !from) continue;
      if (urls.some((u) => u.startsWith(`${repo.replace(/\/$/, '')}/`) && `${u.split(/[?#]/)[0]}/`.includes(`/${from}/`)))
        notes.push(`issue #${i.number} includes ${s.name} already in ${s.status}. Verify all suggestions on GitHub and follow .agents/issues.md before closing.`);
    }
  }
}

// --- Our own files: everything except copied skills ---
const copied = (f) => rel(f).startsWith('skills/') && !rel(f).includes(`/${MAIN}/`);
const own = ['.agents', '.githooks', '.github', 'docs', 'scripts', 'skills'].flatMap((d) => walk(at(d)))
  .concat(list(root).filter((e) => e.isFile()).map((e) => at(e.name)))
  .filter((f) => !copied(f) && /\.(md|mjs|json|yml)$|pre-commit$/.test(f));
const md = own.filter((f) => f.endsWith('.md'));
const imported = walk(at('skills')).filter(f => copied(f) && f.endsWith('.md'));
const noCode = (t) => t.replace(/^[ \t]*(`{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, '');
const slug = (h) => h.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const anchors = (f) => new Set([...noCode(read(f)).matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => slug(m[1])));

const web = new Map();
for (const f of [...md, ...imported]) {
  for (const [, link] of noCode(read(f)).replace(/href="([^"]+)"/g, ']($1)').replace(/`[^`\n]*`/g, '').matchAll(/\]\(\s*<?([^)\s>]+)/g)) {
    if (/^https?:/.test(link)) {
      if (copied(f)) continue; // External citations in vendored examples are upstream's. Validate their local files here.
      const url = link.split('#')[0];
      web.set(url, [...(web.get(url) ?? []), rel(f)]);
      continue;
    }
    if (/^[a-z]+:/i.test(link)) continue;
    const [file, anchor] = link.split('#');
    const target = file ? path.resolve(path.dirname(f), decodeURI(file)) : f;
    if (rel(target).split('/')[0] === '..' || path.isAbsolute(rel(target))) fail(rel(f), 'link escapes repository: ' + link);
    else if (rel(target).split('/')[0] === 'scratch') fail(rel(f), 'links to scratch/, which git ignores');
    else if (!fs.existsSync(target)) fail(rel(f), `broken link: ${link}`);
    else if (anchor && target.endsWith('.md') && !anchors(target).has(anchor)) fail(rel(f), `no such heading: ${link}`);
  }
}

// Words you never want in this repo, one per line. The file itself stays out of git.
const wordFile = path.join(scratchDir(root), 'private-words.txt');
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
const chapters = [...guideIndex.matchAll(/^- \[(\d\d) · (.+?)\]\(([^)]+\.md)\)$/gm)];
const guideFiles = new Set(guide.map(f => path.basename(f)));
if (chapters.length !== 10 || guide.length !== 10 ||
    chapters.some(([, num, name, file], i) => Number(num) !== i + 1 || !guideFiles.delete(file) ||
      read(at('docs/guide', file)).split('\n')[0] !== '# ' + num + ' · ' + name))
  fail('docs/guide/README.md', 'check chapter sequence, names and files for chapters 01–10');

// Valid links can still point to the wrong chapter, playbook or principle.
function checkIndex(file, pattern, names, kind) {
  if (!fs.existsSync(at(file))) return fail(file, 'missing ' + kind + ' index');
  const source = read(at(file));
  const entries = [...source.matchAll(pattern)].map(m => m[1]);
  if (kind === 'playbook' && source.includes('(playbooks/git.md)')) entries.push('git');
  if (kind === 'playbook' && source.includes('(../../skills/johnny-mode/playbooks/git.md)')) entries.push('git');
  for (const name of new Set([...names, ...entries]))
    if (!names.includes(name) || entries.filter(entry => entry === name).length !== 1)
      fail(file, 'check ' + kind + ' link: ' + name);
}
const books = list(at('skills', MAIN, 'playbooks')).filter(f => f.name.endsWith('.md')).map(f => f.name.slice(0, -3));
const leaves = [...skills.keys()].filter(n => n.startsWith('principle-'));
checkIndex('skills/johnny-mode/SKILL.md', /^\|.*\]\(playbooks\/([\w-]+)\.md\)/gm, books, 'playbook');
checkIndex('docs/skills/johnny-mode.md', /^\|.*\]\(\.\.\/\.\.\/skills\/johnny-mode\/playbooks\/([\w-]+)\.md\)/gm, books, 'playbook');
checkIndex('skills/johnny-mode/principles.md', /\]\(\.\.\/(principle-[\w-]+)\/SKILL\.md\)/g, leaves, 'principle');
checkIndex('docs/guide/principles.md', /\]\(\.\.\/skills\/(principle-[\w-]+)\.md\)/g, leaves, 'principle');

for (const f of md.filter(f => rel(f).startsWith('docs/guide/'))) {
  for (const [, name] of read(f).matchAll(/\]\(\.\.\/skills\/([\w-]+)\.md/g)) {
    if (skills.get(name)?.status === 'trial' && !read(f).includes('(../../README.md#skills)'))
      fail(rel(f), 'link the live trial list when using ' + name);
  }
}

const pages = new Set();
for (const s of skills.values()) {
  const page = at('docs/skills', s.name + '.md');
  pages.add(page);
  if (!fs.existsSync(page)) fail(rel(s.dir), `has no page at ${rel(page)}`);
  else {
    const who = s.onlyPerson ? 'Bạn gọi.' : 'Bạn hoặc agent đều có thể gọi.';
    if (!read(page).split('\n').includes('**Ai bắt đầu** · ' + who)) fail(rel(page), 'invocation differs from SKILL.md');
  }
}
for (const f of walk(at('docs/skills'))) if (f.endsWith('.md') && !pages.has(f)) fail(rel(f), 'does not match a skill in trial or trusted');

// --- Web links ---
let opened = 0;
if (checkWeb) {
  const urls = [...web.keys()];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let url = urls.pop(); url; url = urls.pop()) {
      let result;
      for (let i = 0; i < 2 && result !== 200 && result !== 429; i++)
        result = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.message);
      if (result === 200) opened++;
      else if (result === 429) notes.push(`web link not checked, the site is limiting requests: ${url}`);
      else fail(web.get(url)[0], `web link does not open (${result}): ${url}`);
    }
  }));
}

for (const n of [...new Set(notes)]) console.log(`note: ${n}`);
for (const e of [...new Set(errors)].sort()) console.error(`error: ${e}`);
console.log(`${skills.size} skills, ${md.length} pages, ${checkWeb ? opened + '/' : ''}${web.size} web links${checkWeb ? ' opened' : ' not opened'}: ${new Set(errors).size} errors`);
process.exit(errors.length ? 1 : 0);
