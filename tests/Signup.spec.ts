import { test, expect } from '@playwright/test';
import SignupPage from '../src/pages/SignupPage';
import TestData from '../src/test-data/TestData';

test.describe('@regression Signup flow', () => {
  test('User can signup', async ({ page }) => {
    const signup = new SignupPage(page);
    await signup.goto('/signup');
    const user = TestData.loadUsers()[0];
    await signup.signup(user.name, user.email, user.password);
    await expect(page).toHaveURL(/welcome|dashboard/);
  });
});
