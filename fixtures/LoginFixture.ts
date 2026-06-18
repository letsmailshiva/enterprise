import { test as base } from '@playwright/test';
import ApiUtils from '../api/ApiUtils';

type Fixtures = {
  apiToken: string | null;
};

export const test = base.extend<Fixtures>({
  apiToken: async ({}, use) => {
    const token = await ApiUtils.login(process.env.ADMIN_USER_EMAIL || '', process.env.ADMIN_USER_PASSWORD || '');
    await use(token);
  }
});

export { test as default };
