'use strict';

const { generate } = require('../scripts/llms-lib.cjs');

/** After each build, writes a Markdown copy of every page, llms.txt, and llms-full.txt. */
module.exports = function llmsPlugin() {
  let catalog;
  return {
    name: 'angelcloud-llms',
    allContentLoaded({ allContent }) {
      // Use the same snapshot as the HTML pages without copying icons twice.
      catalog = allContent['catalog-data'].default;
    },
    async postBuild({ siteConfig, outDir }) {
      const { docs } = generate({ outDir, siteUrl: siteConfig.url, catalog });
      console.log(`[llms] Wrote ${docs.length} Markdown pages, llms.txt, and llms-full.txt`);
    },
  };
};
