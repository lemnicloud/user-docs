const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { baseUrl } = require('../docusaurus.config.js');

async function main() {
  const build = path.resolve(__dirname, '../build');
  const bundle = path.join(build, 'pagefind');
  const originalFetch = globalThis.fetch;
  let pagefind;
  try {
    // Run the built browser module and its actual WASM index without a browser
    // or network server. Only transport is replaced: fetch reads build files.
    globalThis.fetch = async (input) => {
      const file = fileURLToPath(new URL(input));
      assert(file.startsWith(`${bundle}${path.sep}`), `Unexpected search asset: ${file}`);
      return new Response(await fs.readFile(file));
    };
    const source = await fs.readFile(path.join(bundle, 'pagefind.js'), 'utf8');
    pagefind = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`);
    await pagefind.options({ basePath: `${pathToFileURL(bundle).href}/`, baseUrl });

    async function search(term) {
      const { results } = await pagefind.search(term);
      return Promise.all(results.map((hit) => hit.data()));
    }

    for (const [term, expected] of [
      ['lemniskett', ['Introduction', 'Create a service']],
      ['angelcloud.lemniskett.moe', ['Introduction', 'Create a service']],
      ['PORT', ['Build and run']],
      ['ANGEL_', ['Environment and secrets']],
      ['quiescing', ['Snapshots and schedules']],
      ['SigV4', ['Troubleshooting']],
      ['"lemniskett"', ['Introduction', 'Create a service']],
      ['"public HTTPS address"', ['Introduction']],
    ]) {
      const hits = await search(term);
      for (const title of expected) {
        assert(hits.some((hit) => hit.meta.title === title), `${term} must find ${title}`);
      }
    }
    assert.equal((await search('"address HTTPS public"')).length, 0, 'Quoted phrases must preserve word order');
    assert.equal((await search('zzznomatchingwordzzz')).length, 0, 'Unmatched terms must return no results');
    const ports = await search('PORT');
    assert(ports.some((hit) => hit.sub_results.some((section) =>
      section.url === `${baseUrl}services/build-and-run/#ports-and-service-types`)), 'Body matches must provide section links');

    const pages = await search(null);
    assert(pages.length > 0, 'Search index must contain documentation');
    for (const page of pages) {
      assert(page.meta.title && !page.meta.title.includes('Page Not Found'), 'Error pages must not be indexed');
      for (const result of [page, ...page.sub_results]) {
        assert(result.url.startsWith(baseUrl), `Result escapes docs base URL: ${result.url}`);
        const url = new URL(result.url, 'https://docs.test');
        const html = await fs.readFile(path.join(build, decodeURIComponent(url.pathname.slice(baseUrl.length)), 'index.html'), 'utf8');
        if (url.hash) {
          const id = decodeURIComponent(url.hash.slice(1));
          assert(html.includes(`id="${id}"`), `Missing section: ${result.url}`);
        }
      }
    }
    const home = await fs.readFile(path.join(build, 'index.html'), 'utf8');
    assert(home.includes('docs-search-trigger'), 'Navbar search trigger must render');
    assert(home.includes('role="combobox"'), 'Search input must render');
    console.log(`Search checks passed: ${pages.length} pages; domain fragments, full domains, quoted terms, environment variables, body text, section links, and ${baseUrl} URLs verified.`);
  } finally {
    if (pagefind) await pagefind.destroy();
    globalThis.fetch = originalFetch;
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
