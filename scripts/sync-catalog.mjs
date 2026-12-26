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

// The README heading is the only record of a skill's topic, so rows never change group here.
export function syncCatalog(text, locations) {
  const shelves = new Map();
  for (const [shelf, name] of locations) {
    if (shelves.has(name)) throw Error('Ambiguous skill: ' + name);
    shelves.set(name, shelf);
  }
  return text.replace(catalogBody, body => {
    for (const { name, cells } of catalogRows(body)) {
      const shelf = shelves.get(name);
      if (!shelf) continue;
      const next = [...cells];
      next[0] = `<a href="skills/${shelf}/${name}/SKILL.md"><code>${name}</code></a>`;
      next[3] = shelf;
      body = body.replace(cells.join('</td><td>'), () => next.join('</td><td>'));
    }
    return body;
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const file = path.join(root, 'README.md');
  const locations = [...fs.globSync('skills/*/*/SKILL.md', { cwd: root })]
    .map(f => f.split(/[\\/]/).slice(1, 3));
  const current = fs.readFileSync(file, 'utf8');
  const updated = syncCatalog(current, locations);
  if (updated === current) console.log('Catalog locations match.');
  else if (process.argv[2] === '--apply') fs.writeFileSync(file, updated);
  else console.log('Catalog locations differ. Run node scripts/sync-catalog.mjs --apply');
}
