import { defineConfig, devices } from '@playwright/test';
import { config } from './config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
    ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ],
  outputDir: 'reports/test-results',
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testMatch: ['ui/**/*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        baseURL: config.ui.baseUrl,
      },
    },
    {
      name: 'api',
      testMatch: ['api/**/*.spec.ts'],
      use: {
        baseURL: config.api.baseUrl,
      },
    },
  ],
});
