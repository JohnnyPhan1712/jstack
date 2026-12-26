// Derive locations for existing rows. Leave human descriptions and new entries to the author.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const catalogBody = /<tbody>\s*<tr><th colspan="5"[\s\S]*?<\/tbody>/;

export function catalogRows(text) {
  const rows = [];
  let topic;
  const body = text.match(catalogBody)?.[0] ?? '';
  for (const line of body.split(/\r?\n/)) {
    const heading = line.match(/^<tr><th colspan="5" align="left">([^<]+)<\/th><\/tr>$/);
    if (heading) topic = heading[1].toLowerCase().replaceAll(' ', '-');
    if (!line.startsWith('<tr><td>')) continue;
    const cells = line.slice(8, -10).split('</td><td>');
    const name = cells[0].match(/<code>([\w-]+)<\/code>/)?.[1];
    if (!topic || !name || cells.length !== 5) throw Error('Invalid catalog row: ' + line);
    rows.push({ topic, name, cells });
  }
  return rows;
}

export function syncCatalog(text, locations) {
  const byName = new Map();
  for (const [shelf, topic, name] of locations) {
    if (byName.has(name)) throw Error('Ambiguous skill: ' + name);
    byName.set(name, { shelf, topic });
  }
  return text.replace(catalogBody, body => {
    const newline = body.includes('\r\n') ? '\r\n' : '\n';
    const rows = catalogRows(body);
    const groups = new Map(rows.map(row => [row.topic, []]));
    for (const { topic, name, cells } of rows) {
      const entry = byName.get(name);
      const target = entry?.topic ?? topic;
      if (entry) {
        cells[0] = `<a href="skills/${entry.shelf}/${target}/${name}/SKILL.md"><code>${name}</code></a>`;
        cells[3] = entry.shelf;
      }
      if (!groups.has(target)) groups.set(target, []);
      groups.get(target).push(`<tr><td>${cells.join('</td><td>')}</td></tr>`);
    }
    const lines = ['<tbody>'];
    for (const [topic, members] of groups) {
      if (!members.length) continue;
      const title = topic[0].toUpperCase() + topic.slice(1).replaceAll('-', ' ');
      lines.push(`<tr><th colspan="5" align="left">${title}</th></tr>`, ...members);
    }
    return [...lines, '</tbody>'].join(newline);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const file = path.join(root, 'README.md');
  const locations = [...fs.globSync('skills/*/*/*/SKILL.md', { cwd: root })]
    .map(f => f.split(/[\\/]/).slice(1, 4));
  const current = fs.readFileSync(file, 'utf8');
  const updated = syncCatalog(current, locations);
  if (updated === current) console.log('Catalog locations match.');
  else if (process.argv[2] === '--apply') fs.writeFileSync(file, updated);
  else console.log('Catalog locations differ. Run node scripts/sync-catalog.mjs --apply');
}
