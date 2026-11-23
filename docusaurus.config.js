const siteUrl = process.env.SITE_URL || 'https://angelcloud.lemniskett.moe';

const siteDescription =
  'Run your apps on FreeBSD with angelcloud. Deploy from Git or the console editor, or start from a ready-to-use app, then scale it behind HTTPS.';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'angelcloud docs',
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
        name: 'angelcloud',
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
        name: 'angelcloud docs',
        url: `${siteUrl}/docs/`,
        description: siteDescription,
        publisher: { '@type': 'Organization', name: 'angelcloud', url: siteUrl },
      }),
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'angelcloud',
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
          const items = await defaultCreateSitemapItems(params);
          // The site root and the legal pages are served by the console, outside /docs.
          const root = ['/', '/privacy', '/tos'].map((page) => ({ url: new URL(page, params.siteConfig.url).href }));
          return [...root, ...items];
        },
      },
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  plugins: [
    './plugins/catalog.js',
    './plugins/robots.js',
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
      title: 'angelcloud / docs',
      logo: {
        alt: 'angelcloud mascot',
        src: 'img/mascot.svg',
        srcDark: 'img/mascot-dark.svg',
        width: 40,
        height: 26,
      },
      items: [{ type: 'html', position: 'right', value: '<a class="navbar__item navbar__link docs-console-link" href="/app/">Console</a>' }],
    },
    colorMode: { respectPrefersColorScheme: true },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.vsDark,
    },
  },
};

module.exports = config;
