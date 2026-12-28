import { readSkills } from './trials.mjs';

// Derive status and links for existing rows. Leave human descriptions and new entries to the author.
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
  const statuses = new Map();
  for (const [status, name] of locations) {
    if (statuses.has(name)) throw Error('Ambiguous skill: ' + name);
    statuses.set(name, status);
  }
  if (statuses.has('johnny-mode')) {
    text = text.replace(/This command is `(trial|trusted)`/, 'This command is `' + statuses.get('johnny-mode') + '`');
  }
  return text.replace(catalogBody, body => {
    for (const { name, cells } of catalogRows(body)) {
      const status = statuses.get(name);
      if (!status) continue;
      const next = [...cells];
      next[0] = `<a href="skills/${name}/SKILL.md"><code>${name}</code></a>`;
      next[3] = status;
      body = body.replace(cells.join('</td><td>'), () => next.join('</td><td>'));
    }
    return body;
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const file = path.join(root, 'README.md');
  const locations = [...readSkills().values()].map(s => [s.status, s.name]);
  const current = fs.readFileSync(file, 'utf8');
  const updated = syncCatalog(current, locations);
  if (updated === current) console.log('Catalog links and statuses match.');
  else if (process.argv[2] === '--apply') fs.writeFileSync(file, updated);
  else console.log('Catalog links and statuses differ. Run node scripts/sync-catalog.mjs --apply');
}
