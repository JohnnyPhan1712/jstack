// Humans own the topic, order and short description. Derive the rest.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSkills } from './trials.mjs';

export function catalogRows(text) {
  const rows = [];
  let topic;
  for (const line of text.split(/\r?\n/)) {
    const heading = line.match(/^<tr><th colspan="2" align="left">([^<]+)<\/th><\/tr>$/);
    if (heading) topic = heading[1].toLowerCase().replaceAll(' ', '-');
    if (!line.startsWith('<tr><td>')) continue;
    const cells = line.slice(8, -10).split('</td><td>');
    const name = cells[0].match(/<code>([\w-]+)<\/code>/)?.[1];
    if (!topic || !name || cells.length !== 2 || !cells[1].trim()) throw Error('Invalid catalog row: ' + line);
    rows.push({ topic, name, cells });
  }
  return rows;
}

export function syncCatalog(text, skills) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const derived = /<!-- derived -->[\s\S]*?<!-- \/derived -->/g;
  if (text.match(derived)?.length !== 1) throw Error('Expected one derived section');
  for (const { name, cells } of catalogRows(text)) {
    const links = `<a href="skills/${name}/SKILL.md"><code>${name}</code></a> · <a href="docs/skills/${name}.md">Docs</a>`;
    text = text.replace(cells[0], () => links);
  }
  const all = [...skills.values()];
  const trials = all.filter(s => s.status === 'trial').map(s => s.name).sort();
  const sources = [...new Set(all.map(s => s.source.repo.replace(/\/$/, '')))].sort();
  const note = trials.length ? '**In trial** · ' + trials.map(n => '[' + n + '](docs/skills/' + n + '.md)').join(', ') : 'No skills in trial.';
  return text.replace(derived, () => [
    '<!-- derived -->', note, '', '### Sources', '',
    ...sources.map(url => `- [${url.replace('https://github.com/', '')}](${url})`), '<!-- /derived -->'
  ].join(eol));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const file = fileURLToPath(new URL('../README.md', import.meta.url));
  const current = fs.readFileSync(file, 'utf8');
  const next = syncCatalog(current, readSkills());
  if (next === current) console.log('Catalog matches.');
  else if (process.argv[2] === '--apply') fs.writeFileSync(file, next);
  else {
    console.error('Run node scripts/sync-catalog.mjs --apply');
    process.exitCode = 1;
  }
}
