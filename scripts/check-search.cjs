const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

// Exercise the same Lunr engine and serialized indexes the browser worker uses.
const pluginRequire = createRequire(require.resolve('@easyops-cn/docusaurus-search-local'));
const lunr = pluginRequire('lunr');
const { baseUrl } = require('../docusaurus.config.js');
const build = path.join(__dirname, '../build');
const files = fs.readdirSync(build).filter((name) => /^search-index-[a-f\d]+\.json$/.test(name));
assert.equal(files.length, 1, 'Build must produce one content-hashed search index');
const groups = JSON.parse(fs.readFileSync(path.join(build, files[0]), 'utf8'));
const indexes = groups.map((group) => lunr.Index.load(group.index));

function matches(term, types) {
  return types.flatMap((type) => indexes[type].search(term).map((hit) =>
    groups[type].documents.find((doc) => String(doc.i) === hit.ref)));
}

// These terms occur inside paragraphs/table cells, not page or section titles.
for (const [term, expected] of [
  ['quiescing', 'snapshots/'],
  ['SigV4', 'troubleshooting/'],
]) {
  assert.equal(matches(term, [0, 1]).length, 0, `${term} must remain a content-only test`);
  assert(matches(term, indexes.map((_, i) => i).filter((i) => i > 1))
    .some((doc) => doc.u === `${baseUrl}${expected}`), `${term} must find its guide through body content`);
}
assert(matches('PORT', indexes.map((_, i) => i).filter((i) => i > 1))
  .some((doc) => doc.u === `${baseUrl}services/build-and-run/` && doc.h), 'Body matches should link to a section');

for (const group of groups) {
  for (const doc of group.documents) {
    assert(doc.u.startsWith(baseUrl), `Result escapes docs base URL: ${doc.u}`);
    const html = path.join(build, decodeURIComponent(doc.u.slice(baseUrl.length)), 'index.html');
    assert(fs.existsSync(html), `Search result page does not exist: ${doc.u}`);
    if (doc.h) {
      const id = decodeURIComponent(doc.h.slice(1));
      assert(fs.readFileSync(html, 'utf8').includes(`id="${id}"`), `Missing section: ${doc.u}${doc.h}`);
    }
  }
}
assert(fs.readFileSync(path.join(build, 'index.html'), 'utf8').includes('navbar__search-input'), 'Search input must render in the navbar');
console.log(`Search checks passed: ${groups[0].documents.length} pages; body-only matches, section anchors, and ${baseUrl} URLs verified.`);
