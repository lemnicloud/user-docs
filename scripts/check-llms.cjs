'use strict';

// Checks the agent-facing build output from plugins/llms.js: a .md file for every sidebar page,
// llms.txt and llms-full.txt whose links all resolve, no MDX left in the Markdown, and a
// <link rel="alternate" type="text/markdown"> on every HTML page.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { url: siteUrl } = require('../docusaurus.config.js');
const { loadDocs } = require('./llms-lib.cjs');

const build = path.resolve(__dirname, '../build');
const read = (rel) => fs.readFileSync(path.join(build, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(build, rel));

// Addresses outside /docs/ that llms.txt names. The backend serves these, not the docs build.
const external = new Set([
  `${siteUrl}/mcp`,
  `${siteUrl}/.well-known/oauth-protected-resource/mcp`,
  `${siteUrl}/api/`,
  `${siteUrl}/api/openapi.json`,
  `${siteUrl}/llms-full.txt`,
]);

/** The file under build/ a site URL maps to, or null for a URL outside /docs/. */
function buildFileOf(href) {
  const url = new URL(href);
  if (url.origin !== new URL(siteUrl).origin || !url.pathname.startsWith('/docs/')) return null;
  const rel = decodeURIComponent(url.pathname.slice('/docs/'.length));
  return rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel;
}

function checkLinks(name, text) {
  let count = 0;
  const prose = text.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '');
  const escaped = siteUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const bare = new RegExp(`\\]\\((https?://[^)\\s]+)\\)|(?<![(\\w])(${escaped}/[^\\s)\\]>,]*[^\\s)\\]>,.:])`, 'g');
  for (const m of prose.matchAll(bare)) {
    const href = m[1] || m[2];
    if (!href.startsWith(siteUrl)) continue;
    count++;
    const [bare, hash] = href.split('#');
    if (external.has(bare)) continue;
    const file = buildFileOf(bare);
    // Other site addresses, such as /app/ or the abcli downloads, are not part of the docs build.
    if (!file) continue;
    assert(exists(file), `${name}: broken link ${href} (no build/${file})`);
    if (hash && file.endsWith('.md')) {
      const html = read(file.replace(/\.md$/, '') === 'index' ? 'index.html' : file.replace(/\.md$/, '/index.html'));
      assert(html.includes(`id="${hash}"`), `${name}: broken anchor ${href}`);
    }
  }
  return count;
}

function checkMarkdown(name, md) {
  let fence = false;
  md.split('\n').forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return; }
    if (fence) return;
    const where = `${name}:${i + 1}`;
    assert(!/^\s*:::/.test(line), `${where}: admonition fence left in Markdown`);
    assert(!/^import\s|^export\s/.test(line), `${where}: MDX import or export left in Markdown`);
    assert(!/<\/?[A-Z][\w.]*[\s/>]/.test(line.replace(/`[^`]*`/g, '')), `${where}: JSX component left in Markdown`);
    assert(!/\{#[\w-]+\}\s*$/.test(line), `${where}: heading id left in Markdown`);
    assert(!/<!--/.test(line), `${where}: HTML comment left in Markdown`);
    assert(!/^\s*<\/?(span|div|a)[\s>]/.test(line), `${where}: HTML tag left in Markdown`);
  });
  assert(!fence, `${name}: unclosed code fence`);
  assert(!md.startsWith('---'), `${name}: front matter left in Markdown`);
}

const { docs } = loadDocs(siteUrl);
let links = 0;
for (const doc of docs) {
  assert(exists(doc.mdFile), `Missing build/${doc.mdFile} for ${doc.id}`);
  const md = read(doc.mdFile);
  assert(md.startsWith(`# ${doc.title}\n\nSource: ${doc.pageUrl}\n`), `${doc.mdFile}: must start with its title and Source line`);
  checkMarkdown(doc.mdFile, md);
  links += checkLinks(doc.mdFile, md);
  const htmlFile = doc.route ? `${doc.route}/index.html` : 'index.html';
  const html = read(htmlFile);
  const alternate = `<link data-rh="true" rel="alternate" type="text/markdown" href="${doc.mdUrl}"`;
  assert(html.includes(alternate) || html.includes(`rel="alternate" type="text/markdown" href="${doc.mdUrl}"`),
    `${htmlFile}: missing <link rel="alternate" type="text/markdown" href="${doc.mdUrl}">`);
}

const llms = read('llms.txt');
assert(llms.startsWith('# angelbase\n\n> '), 'llms.txt must start with an H1 and a summary blockquote');
assert(llms.includes('## For AI agents'), 'llms.txt must list the agent entry points');
for (const doc of docs) {
  assert(llms.includes(`](${doc.mdUrl})`), `llms.txt must list ${doc.mdUrl}`);
  assert(doc.description, `${doc.id} needs a description for llms.txt`);
}
links += checkLinks('llms.txt', llms);

const full = read('llms-full.txt');
for (const doc of docs) assert(full.includes(`\nURL: ${doc.pageUrl}\n`), `llms-full.txt must include ${doc.pageUrl}`);
checkMarkdown('llms-full.txt', full);
links += checkLinks('llms-full.txt', full);

console.log(`llms checks passed: ${docs.length} Markdown pages, llms.txt, llms-full.txt, ${links} links resolved.`);
