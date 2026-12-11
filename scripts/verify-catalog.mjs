// Checks what Tipeline will download before the site is built: a catalog entry
// whose file is missing or doesn't match its checksum would fail for everyone
// installing it. Runs as part of `npm run build`, so it also guards deploys.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

/**
 * Every problem with the catalog in `root` (a folder holding public/hub.json and generated/items),
 * as one line each, plus how many items were checked. Tested in test/verify-catalog.test.mjs.
 */
export function verifyCatalog(root) {
  const hubFile = path.join(root, 'public', 'hub.json');
  if (!fs.existsSync(hubFile)) {
    return { items: 0, errors: ['public/hub.json is missing: run npm run publish:hub in tipeline-catalog.'] };
  }

  const errors = [];
  const items = JSON.parse(fs.readFileSync(hubFile, 'utf8')).items ?? [];
  const seen = new Set();
  for (const item of items) {
    const label = `${item.type} ${item.identifier}`;
    const key = `${item.type}-${item.identifier}`;
    if (seen.has(key)) errors.push(`${label}: listed twice`);
    seen.add(key);
    if (!/^\d+\.\d+\.\d+$/.test(String(item.version))) errors.push(`${label}: version ${item.version} isn't x.y.z`);

    const file = path.join(root, 'public', item.file ?? '');
    if (!item.file || !fs.existsSync(file)) {
      errors.push(`${label}: file ${item.file} is missing`);
    } else {
      const hash = `sha256:${crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')}`;
      if (hash !== item.checksum) errors.push(`${label}: ${item.file} doesn't match its checksum`);
    }
    if (item.image && !fs.existsSync(path.join(root, 'public', item.image))) {
      errors.push(`${label}: image ${item.image} is missing`);
    }

    const dataFile = path.join(root, 'generated', 'items', `${key}.json`);
    if (!fs.existsSync(dataFile)) {
      errors.push(`${label}: generated/items/${key}.json is missing`);
    } else {
      const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
      if (data.version !== item.version) errors.push(`${label}: page data says ${data.version}, hub.json says ${item.version}`);
    }
  }
  return { items: items.length, errors };
}

// Run directly (npm run verify): check this repo's catalog.
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { items, errors } = verifyCatalog(root);
  for (const error of errors) console.error(`  error  ${error}`);
  console.log(`${items} catalog items checked: ${errors.length} errors`);
  process.exit(errors.length ? 1 : 0);
}
