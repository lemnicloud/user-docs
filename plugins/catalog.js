'use strict';

const { loadCatalogData } = require('../scripts/refresh-catalog.cjs');

/** Reads runtimes/catalog when that tree is present, otherwise the committed snapshot. */
module.exports = function catalogPlugin() {
  return {
    name: 'catalog-data',
    async loadContent() {
      return loadCatalogData();
    },
    async contentLoaded({ content, actions }) {
      actions.setGlobalData(content);
    },
  };
};
