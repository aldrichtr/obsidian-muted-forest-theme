// Build .cache/settings.yaml (the Style Settings block that postcss puts at the top of theme.css) from the
// yaml files in src/styles/, using yq.
//
// Order follows main.css: main.yaml first, then the .yaml files in each @import-glob folder, in the order
// main.css lists the folders (sorted by name within a folder). Lists are appended, not replaced (`*+`), and
// settings with the same id are deduped (the first one wins, and a warning names it).
import { execFileSync } from 'node:child_process';
import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stylesDir = join(root, 'src', 'styles');
const outFile = join(root, '.cache', 'settings.yaml');

const entry = readFileSync(join(stylesDir, 'main.css'), 'utf8');
const patterns = [
  'main.yaml',
  ...[...entry.matchAll(/^@import-glob\s+['"]([^'"]+)['"]/gm)]
    .map((m) => m[1].replace(/^\.\//, '').replace(/\.css$/, '.yaml'))
];

const files = [];
for (const pattern of patterns) {
  for (const file of globSync(pattern, { cwd: stylesDir }).map((f) => f.replaceAll('\\', '/')).sort()) {
    if (!files.includes(file)) files.push(file);
  }
}

console.log(`Merging ${files.length} settings file(s):\n  ${files.join('\n  ')}`);

const yq = (expression) => {
  try {
    return execFileSync('yq', ['eval-all', expression, ...files], { cwd: stylesDir, encoding: 'utf8' });
  } catch (error) {
    console.error(error.code === 'ENOENT' ? 'yq was not found on the PATH' : error.message);
    process.exit(1);
  }
};

const ids = yq('[.settings[].id] | .[]').split('\n').filter(Boolean);
const dupes = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
if (dupes.length) console.warn(`Duplicate setting id(s), keeping the first: ${dupes.join(', ')}`);

const merged = yq('. as $item ireduce ({}; . *+ $item) | .settings |= unique_by(.id)');

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, merged);
console.log(`Wrote ${outFile}`);
