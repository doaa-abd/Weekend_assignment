import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

/**
 * Local runs: Chromium only, one test after another, headed browser, slower actions so you can follow along.
 * CI (when CI=true): headless, same parallelism rules if you use CI later.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    trace: 'on-first-retry',
    ...devices['Desktop Chrome'],
    headless: isCI,
    launchOptions: isCI ? undefined : { slowMo: 200 },
  },

  projects: [
    {
      name: 'chromium',
      use: {},
    },
  ],
});
