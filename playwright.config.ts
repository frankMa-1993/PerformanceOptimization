import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT || '4173');
const BASE_URL = process.env.E2E_BASE_URL || `http://127.0.0.1:${PORT}`;
/** 对已部署站点跑 smoke 时不启动本地静态服务 */
const skipWebServer = process.env.E2E_SKIP_WEBSERVER === '1';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ...devices['Desktop Chrome'],
  },
  timeout: 60_000,
  expect: {
    timeout: 15_000,
  },
  projects: [
    {
      name: 'smoke',
      grep: /@smoke/,
    },
    {
      name: 'regression',
      grep: /@regression/,
    },
  ],
  ...(skipWebServer
    ? {}
    : {
        webServer: {
          command: `npx serve dist -l ${PORT} --no-port-switching`,
          url: BASE_URL,
          reuseExistingServer: !process.env.CI,
          stdout: 'pipe',
          stderr: 'pipe',
          timeout: 120_000,
        },
      }),
});
