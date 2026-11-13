const siteUrl = process.env.SITE_URL || 'https://angelcloud.lemniskett.moe';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'angelcloud docs',
  favicon: 'favicon.svg',
  tagline: 'Deploy and manage your services',
  url: siteUrl,
  baseUrl: '/docs/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    ['classic', {
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
      blog: false,
      pages: false,
      sitemap: {
        changefreq: null,
        priority: null,
        ignorePatterns: ['/docs/404.html'],
        createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
          const items = await defaultCreateSitemapItems(params);
          return [{ url: new URL('/', params.siteConfig.url).href }, ...items];
        },
      },
      theme: { customCss: './src/css/custom.css' },
    }],
  ],
  plugins: ['./plugins/robots.js'],
  themes: [
    [require.resolve('@easyops-cn/docusaurus-search-local'), {
      hashed: 'filename',
      language: 'en',
      docsRouteBasePath: '/',
      indexDocs: true,
      indexBlog: false,
      indexPages: false,
      highlightSearchTermsOnTargetPage: true,
      explicitSearchResultPath: true,
      searchBarShortcut: false,
    }],
  ],
  themeConfig: {
    navbar: {
      title: 'angelcloud / docs',
      logo: {
        alt: 'angelcloud mascot',
        src: 'img/mascot.svg',
        srcDark: 'img/mascot-dark.svg',
        width: 40,
        height: 26,
      },
      items: [{ type: 'html', position: 'right', value: '<a class="navbar__item navbar__link" href="/app/">Open console</a>' }],
    },
    colorMode: { respectPrefersColorScheme: true },
    footer: {
      style: 'dark',
      links: [{ title: 'angelcloud', items: [
        { html: '<a class="footer__link-item" href="/">Home</a>' },
        { html: '<a class="footer__link-item" href="/app/">Console</a>' },
      ] }],
    },
  },
};

module.exports = config;
