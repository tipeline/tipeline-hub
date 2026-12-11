import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { verifyCatalog } from '../scripts/verify-catalog.mjs';

const sha256 = (text) => `sha256:${crypto.createHash('sha256').update(text).digest('hex')}`;

/** A catalog folder with one plugin whose file, checksum and page data all match. */
function catalog(edit = (item) => item) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-verify-'));
  fs.mkdirSync(path.join(root, 'public', 'plugins'), { recursive: true });
  fs.mkdirSync(path.join(root, 'public', 'images'), { recursive: true });
  fs.mkdirSync(path.join(root, 'generated', 'items'), { recursive: true });
  fs.writeFileSync(path.join(root, 'public', 'plugins', 'gmail.zip'), 'zip bytes');
  fs.writeFileSync(path.join(root, 'public', 'images', 'plugin-gmail.png'), 'png');
  const item = edit({
    type: 'plugin',
    identifier: 'gmail',
    version: '1.2.0',
    file: 'plugins/gmail.zip',
    checksum: sha256('zip bytes'),
    image: 'images/plugin-gmail.png',
  });
  const items = Array.isArray(item) ? item : [item];
  fs.writeFileSync(path.join(root, 'public', 'hub.json'), JSON.stringify({ items }));
  fs.writeFileSync(path.join(root, 'generated', 'items', 'plugin-gmail.json'), JSON.stringify({ version: '1.2.0' }));
  return root;
}

test('a catalog whose files match passes', () => {
  assert.deepEqual(verifyCatalog(catalog()), { items: 1, errors: [] });
});

test('a missing hub.json says how to make one', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hub-verify-'));
  assert.match(verifyCatalog(root).errors[0], /hub\.json is missing: run npm run publish:hub/);
});

test('a file that does not match its checksum fails', () => {
  const { errors } = verifyCatalog(catalog((item) => ({ ...item, checksum: sha256('other bytes') })));
  assert.deepEqual(errors, ["plugin gmail: plugins/gmail.zip doesn't match its checksum"]);
});

test('a missing file or image fails', () => {
  const { errors } = verifyCatalog(
    catalog((item) => ({ ...item, file: 'plugins/missing.zip', image: 'images/missing.png' }))
  );
  assert.deepEqual(errors, [
    'plugin gmail: file plugins/missing.zip is missing',
    'plugin gmail: image images/missing.png is missing',
  ]);
});

test('a version that is not x.y.z fails, and so does page data for another version', () => {
  const { errors } = verifyCatalog(catalog((item) => ({ ...item, version: '1.2' })));
  assert.deepEqual(errors, [
    "plugin gmail: version 1.2 isn't x.y.z",
    'plugin gmail: page data says 1.2.0, hub.json says 1.2',
  ]);
});

test('an item listed twice fails', () => {
  const { errors } = verifyCatalog(catalog((item) => [item, item]));
  assert.deepEqual(errors, ['plugin gmail: listed twice']);
});
