import { FullConfig, chromium } from '@playwright/test';
import ApiUtils from '../api/ApiUtils';
import fs from 'fs';
import path from 'path';

export default async function globalSetup(config: FullConfig) {
  const email = process.env.ADMIN_USER_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_USER_PASSWORD || 'Password123!';
  const token = await ApiUtils.login(email, password);

  const artifactsDir = path.resolve(process.cwd(), 'enterprise-playwright-framework', 'artifacts');
  if (!fs.existsSync(artifactsDir)) fs.mkdirSync(artifactsDir, { recursive: true });

  if (token) {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.addInitScript((t) => {
      window.localStorage.setItem('auth_token', t);
    }, token);
    await page.goto(process.env.BASE_URL || 'about:blank');
    const storagePath = path.join(artifactsDir, 'storageState.auth.json');
    await context.storageState({ path: storagePath });
    await browser.close();
  }
}
