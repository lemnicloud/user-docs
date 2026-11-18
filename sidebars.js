module.exports = {
  guide: [
    {
      type: 'category',
      label: 'Get started',
      collapsed: false,
      items: ['index', 'get-started/create-account', 'get-started/first-deploy', 'get-started/console-tour'],
    },
    {
      type: 'category',
      label: 'Services',
      collapsed: false,
      items: [
        'services/create-service',
        'services/service-page',
        'services/public-traffic',
        'services/build-and-run',
        'services/source-editor',
        'services/environment',
        'services/scaling',
        'services/branches',
        'services/webhooks',
      ],
    },
    {
      type: 'category',
      label: 'Runtimes',
      link: { type: 'doc', id: 'runtimes/index' },
      items: [
        'runtimes/go',
        'runtimes/node-24',
        'runtimes/php-8-apache',
        'runtimes/python-3',
        'runtimes/bun',
        'runtimes/none',
      ],
    },
    {
      type: 'category',
      label: 'Applications',
      link: { type: 'doc', id: 'applications/index' },
      items: [
        'applications/mariadb',
        'applications/pocketid',
        'applications/pocketbase',
        'applications/postgresql',
        'applications/vaultwarden',
        'applications/wordpress',
      ],
    },
    {
      type: 'category',
      label: 'Data and connectivity',
      items: ['storage', 'snapshots', 'scheduled-jobs', 'domains-and-networks', 'secrets'],
    },
    {
      type: 'category',
      label: 'Namespace',
      items: ['activity', 'members', 'settings'],
    },
    'accounts-and-billing',
    'troubleshooting',
  ],
};
