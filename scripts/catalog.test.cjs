const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { buildCatalog } = require('./refresh-catalog.cjs');

test('catalog reads only local regular images', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-catalog-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const dir = path.join(root, 'demo');
  fs.mkdirSync(dir);
  const write = (icon) => fs.writeFileSync(path.join(dir, 'runtime.json'),
    JSON.stringify({ runtime: { name: 'demo' }, icon }));
  write('icon.png');
  fs.writeFileSync(path.join(dir, 'icon.png'), 'image');
  assert.equal(buildCatalog(root).runtimes[0].icon, '/img/catalog/demo.png');
  write('../other.png');
  assert.throws(() => buildCatalog(root), /local icon/);
  write('alias.png');
  fs.symlinkSync('icon.png', path.join(dir, 'alias.png'));
  assert.throws(() => buildCatalog(root), /regular runtime image/);
});
