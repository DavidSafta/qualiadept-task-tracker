import { defineConfig, devices } from '@playwright/test';

/**
 * Configurația Playwright pentru proiectul Task Tracker E2E.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  fullyParallel: true,

  use: {
    baseURL: process.env.BASE_URL ?? 'https://tasktracker.qualiadept.eu',
    testIdAttribute: 'data-testid',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});