export const TestConfig = {
  browser: process.env.BROWSER || 'Chrome',
  headless: process.env.HEADLESS === 'true',
  baseUrl: process.env.BASE_URL || 'https://stage.dpworks.in',

  timeouts: {
    action: 30_000,
    navigation: 30_000
  },

  videoDir: 'videos',
  traceDir: 'traces',
  screenshotDir: 'screenshots'
};
