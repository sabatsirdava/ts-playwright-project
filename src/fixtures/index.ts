import { test as base, APIRequestContext } from '@playwright/test';
import { LoginPage } from '../pages/login-page';
import { InventoryPage } from '../pages/inventory-page';
import { ApiHelper } from '../helpers/api-helper';
import { ReqresUser, ReqresUserPayload } from '../types';

type ReqresUserResponse = {
  data: ReqresUser;
  support: { url: string; text: string };
};

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  userApi: ApiHelper<ReqresUserResponse>;
  payloadApi: ApiHelper<ReqresUserPayload>;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  userApi: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new ApiHelper<ReqresUserResponse>(request));
  },
  payloadApi: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new ApiHelper<ReqresUserPayload>(request));
  },
});

export { expect } from '@playwright/test';
