import { test, expect } from '@playwright/test';
import LoginPage from '../src/pages/LoginPage';
import path from 'path';

test.describe('@smoke Login flow', () => {
  test('User can login', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto('/login');
    await login.login(process.env.ADMIN_USER_EMAIL || 'admin@example.com', process.env.ADMIN_USER_PASSWORD || 'Password123!');
    await expect(page).toHaveURL(/dashboard|profile|home/);
    const storagePath = path.resolve(process.cwd(), 'enterprise-playwright-framework', 'artifacts', 'storageState.loggedIn.json');
    await page.context().storageState({ path: storagePath });
  });
});
