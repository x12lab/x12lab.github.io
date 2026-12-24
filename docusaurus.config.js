const config = {
  title: 'x12lab Documentation',
  favicon: 'img/brand/favicon.svg',
  url: 'https://x12lab.github.io',
  baseUrl: '/',
  organizationName: 'x12lab',
  projectName: 'x12lab.github.io',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw'}},
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en'},
      ru: {label: 'Русский', htmlLang: 'ru'},
    },
  },
  presets: [
    ['classic', {
      docs: {
        routeBasePath: '/',
        sidebarPath: './sidebars.js',
        showLastUpdateTime: false,
      },
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themes: [
    ['@easyops-cn/docusaurus-search-local', {
      hashed: true,
      language: ['en', 'ru'],
      indexDocs: true,
      indexBlog: false,
      indexPages: false,
      docsRouteBasePath: '/',
      highlightSearchTermsOnTargetPage: true,
      searchResultLimits: 8,
    }],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      logo: {
        alt: 'x12lab.',
        src: 'img/brand/wordmark-black.svg',
        srcDark: 'img/brand/wordmark-white.svg',
        width: 126,
        height: 29,
      },
      items: [
        {type: 'doc', docId: 'cost-of-running/index', position: 'left', label: 'User guide'},
        {href: 'https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec', label: 'Connect IQ Store', position: 'right'},
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {style: 'dark', copyright: '© x12lab'},
    docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
  },
};
module.exports = config;
