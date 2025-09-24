const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  retries: 1, // 0 : no retries ( default )  2:twice
  timeout: 30_000,  // for every test time limit 30 seconds
  workers: 3, // Parallel execution (default is # of cores) 4 cores - 4 tests running parallel
  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL: 'http://localhost:5500',
    headless: false,  // false: visible browser  true:headless mode
  },
  projects: [
    {
      name: 'Chromium',
      use: { browserName: 'chromium' },
    },
    {
      name: 'Firefox',
      use: { browserName: 'firefox' },
    },
    {
      name: 'WebKit',
      use: { browserName: 'webkit' },
    },
  ],
});
