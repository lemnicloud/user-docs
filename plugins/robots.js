const { writeFile } = require('node:fs/promises');
const path = require('node:path');

module.exports = function robots() {
  return {
    name: 'angelcloud-robots',
    async postBuild({ siteConfig, outDir }) {
      const sitemap = new URL('/sitemap.xml', siteConfig.url).href;
      await writeFile(path.join(outDir, 'robots.txt'), [
        'User-agent: *',
        'Allow: /',
        'Disallow: /app',
        'Disallow: /api',
        'Disallow: /_',
        'Disallow: /metrics',
        'Disallow: /internal',
        '',
        `Sitemap: ${sitemap}`,
        '',
      ].join('\n'));
    },
  };
};
