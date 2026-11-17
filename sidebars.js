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
