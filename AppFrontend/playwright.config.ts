import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: '/tmp/appfrontend-playwright-report' }]],
  outputDir: '/tmp/appfrontend-playwright-results',
  use: {
    baseURL:
      process.env.E2E_BASE_URL ??
      process.env.services__webfrontend__http__0 ??
      process.env.services__webfrontend__https__0 ??
      'http://127.0.0.1:4200',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: process.env.E2E_EXTERNAL
    ? undefined
    : {
        command: 'npm run start:default',
        url: 'http://127.0.0.1:4200',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
      },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
