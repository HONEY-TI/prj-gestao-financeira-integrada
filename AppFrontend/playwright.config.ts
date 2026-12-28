import { defineConfig, devices } from '@playwright/test';

const accessTokenLifetimeSeconds = Number(
  process.env.E2E_ACCESS_TOKEN_SECONDS ?? '60',
);
const refreshTokenLifetimeSeconds = Number(
  process.env.E2E_REFRESH_TOKEN_SECONDS ?? (process.env.E2E_EXTERNAL ? '120' : '90'),
);
const runMockedTestsOnly = process.argv.some((argument) => argument.includes('e2e/mocked'));

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: '/tmp/appfrontend-playwright-report' }]],
  outputDir: '/tmp/appfrontend-playwright-results',
  use: {
    baseURL:
      process.env.E2E_BASE_URL ??
      process.env.services__webfrontend__http__0 ??
      process.env.services__webfrontend__https__0 ??
      'http://127.0.0.1:4201',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: process.env.E2E_EXTERNAL
    ? undefined
    : runMockedTestsOnly
      ? [
        {
          command: 'npm run dev',
          url: 'http://127.0.0.1:4201',
          reuseExistingServer: !process.env.CI,
          timeout: 120_000,
        },
      ]
      : [
        {
          command: 'dotnet run --no-restore --no-launch-profile --project ../AppHost/AppHost.csproj',
          url: 'http://127.0.0.1:4201',
          reuseExistingServer: false,
          timeout: 180_000,
          env: {
            ASPNETCORE_ENVIRONMENT: 'Development',
            DOTNET_ENVIRONMENT: 'Development',
            RUNNING_IN_DEVCONTAINER: 'true',
            DOTNET_GCHeapHardLimitPercent: '20',
            E2E: 'true',
            E2E_ACCESS_TOKEN_SECONDS: String(accessTokenLifetimeSeconds),
            E2E_REFRESH_TOKEN_SECONDS: String(refreshTokenLifetimeSeconds),
            NG_BUILD_MAX_WORKERS: '1',
            NODE_OPTIONS: '--max-old-space-size=1280',
          },
        },
      ],
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
