// Derive locations for existing rows. Leave human descriptions and new entries to the author.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function syncCatalog(text, locations) {
  const byName = new Map();
  for (const [shelf, topic, name] of locations) {
    if (byName.has(name)) throw Error('Ambiguous skill: ' + name);
    byName.set(name, { shelf, topic });
  }
  return text.replace(/^\| [^|]+ \| \[\x60([\w-]+)\x60\]\(skills\/[^)]+\) \|([^|]+\|[^|]+\|) [^|]+ \|/gm,
    (row, name, middle) => {
      const entry = byName.get(name);
      if (!entry) return row;
      const { shelf, topic } = entry;
      return `| ${topic} | [\`${name}\`](skills/${shelf}/${topic}/${name}/SKILL.md) |${middle} ${shelf} |`;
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
