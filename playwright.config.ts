import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const retries = process.env.RETRIES ? parseInt(process.env.RETRIES) : 1;
const workers = process.env.WORKERS ? parseInt(process.env.WORKERS) : 1;

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  retries,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }],
    ['allure-playwright']
  ],
  use: {
    // Run tests in headed Chromium only per request
    headless: false,
    browserName: 'chromium',
    baseURL: process.env.BASE_URL || 'https://example.com',
    viewport: { width: 1280, height: 720 },
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ignoreHTTPSErrors: true
  },
  projects: [
    { name: 'Chromium', use: { ...devices['Desktop Chrome'] } }
  ],
  globalSetup: require.resolve('./global-setup/GlobalSetup'),
  globalTeardown: require.resolve('./global-teardown/GlobalTeardown'),
  outputDir: 'artifacts'
});
