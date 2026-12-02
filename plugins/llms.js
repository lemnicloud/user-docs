'use strict';

const { generate } = require('../scripts/llms-lib.cjs');
const { loadCatalogData } = require('../scripts/refresh-catalog.cjs');

/** After each build, writes a Markdown copy of every page, llms.txt, and llms-full.txt. */
module.exports = function llmsPlugin() {
  return {
    name: 'angelcloud-llms',
    async postBuild({ siteConfig, outDir }) {
      const { docs } = generate({ outDir, siteUrl: siteConfig.url, catalog: await loadCatalogData() });
      console.log(`[llms] Wrote ${docs.length} Markdown pages, llms.txt, and llms-full.txt`);
    },
  };
};
