import { test as base, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';
import { ApiClient } from '../utils/APIClient';

// Custom fixtures shared by tests across the payment flow.
type PayFlowFixtures = {
  cartPage: CartPage;
  inventoryPage: InventoryPage;
  loginPage: LoginPage;
  apiClient: ApiClient;
  authenticatedSession: LoginPage;
};

// Extend Playwright's base test with page objects and preconfigured API access.
export const test = base.extend<PayFlowFixtures>({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  // Provides a LoginPage instance bound to the current Playwright page.
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // Creates an API client using Playwright's isolated request context.
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  // Logs in before the test and confirms the products page is ready for use.
  authenticatedSession: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.getByText('Products')).toBeVisible();
    await use(loginPage);
  },
});

export { expect };