const siteUrl = process.env.SITE_URL || 'https://angelbase.ai.id';

const siteDescription =
  'Run your apps on FreeBSD with angelbase. Deploy from Git or the console editor, or start from a ready-to-use app, then scale it behind HTTPS.';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'angelbase docs',
  favicon: 'favicon.svg',
  tagline: 'Run your apps on FreeBSD, each service in its own jail',
  url: siteUrl,
  baseUrl: '/docs/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  headTags: [
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'angelbase',
        url: siteUrl,
        description: 'A FreeBSD platform that runs your apps, each service in its own jail.',
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'angelbase docs',
        url: `${siteUrl}/docs/`,
        description: siteDescription,
        publisher: { '@type': 'Organization', name: 'angelbase', url: siteUrl },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'angelbase',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'FreeBSD',
        url: siteUrl,
        description: 'A FreeBSD platform that runs your apps, each service in its own jail.',
      }),
    },
  ],
  presets: [
    ['classic', {
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
      blog: false,
      pages: false,
      sitemap: {
        lastmod: 'date',
        changefreq: null,
        priority: null,
        ignorePatterns: ['/docs/404.html'],
        createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
          const { statSync } = require('node:fs');
          const { join } = require('node:path');
          const items = await defaultCreateSitemapItems(params);
          // The site root and the legal pages are served by the console, outside /docs.
          // lastmod comes from the frontend source files, not the docs build time.
          const lastmodOf = (relative) => {
            try {
              return statSync(join(__dirname, relative)).mtime.toISOString().slice(0, 10);
            } catch {
              return undefined;
            }
          };
          const root = [
            { page: '/', file: '../frontend/landing.html' },
            { page: '/privacy', file: '../frontend/privacy.html' },
            { page: '/tos', file: '../frontend/tos.html' },
          ].map(({ page, file }) => {
            const item = { url: new URL(page, params.siteConfig.url).href };
            const lastmod = lastmodOf(file);
            if (lastmod) item.lastmod = lastmod;
            return item;
          });
          return [...root, ...items];
        },
      },
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  plugins: [
    './plugins/catalog.js',
    './plugins/robots.js',
    './plugins/noindex-404.js',
    './plugins/llms.js',
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          { from: '/snapshots', to: '/backups' },
        ],
      },
    ],
  ],
  clientModules: ['./src/clientModules/imageZoom.js'],
  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      { property: 'og:type', content: 'website' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
    ],
    navbar: {
      title: 'angelbase / docs',
      logo: {
        alt: 'angelbase mascot',
        src: 'img/mascot.svg',
        srcDark: 'img/mascot-dark.svg',
        width: 40,
        height: 26,
      },
      // These links leave Docusaurus's /docs/ base URL.
      items: [
        { type: 'html', position: 'right', value: '<a class="navbar__link docs-site-link" href="/api/">API</a>' },
        { to: '/', label: 'Docs', position: 'right', className: 'docs-site-link', activeBasePath: '/' },
        { type: 'html', position: 'right', value: '<a class="navbar__link docs-site-link" href="/app/">Console</a>' },
      ],
    },
    colorMode: { respectPrefersColorScheme: true },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.vsDark,
    },
  },
};

module.exports = config;
