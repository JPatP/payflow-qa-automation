import { test, expect } from '../fixtures/testFixtures';

// Groups all payment-flow coverage into one suite for UI, API, and network scenarios.
test.describe('PayFlow QA Lab — UI, API & Network Suite', () => {
  // Verifies that invalid credentials produce the expected login validation message.
  test('@smoke @regression Invalid login shows clear validation error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.expectErrorContaining('Username and password do not match');
  });

  // Confirms that an authenticated shopper can add an item and update the cart badge.
  test('@smoke @regression Authenticated session adds item to cart', async ({ authenticatedSession }) => {
    const { page } = authenticatedSession;
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  // Creates a synthetic order record, verifies the POST payload response, and GETs a seeded record.
  test('@regression API POST creates record and GET verifies existing record', async ({ apiClient }) => {
    const created = await apiClient.createOrderRecord({
      title: 'PAYFLOW-TX-1001',
      body: 'Transfer request payload verification',
      userId: 101,
    });
    expect(created.title).toBe('PAYFLOW-TX-1001');

    // JSONPlaceholder is a mock REST API so newly created synthetic IDs don't persist in GET,
    // while seeded resource /posts/1 returns 200.
    const existingResponse = await apiClient.getOrderRecord(1);
    expect(existingResponse.status()).toBe(200);
  });

  // Replaces PNG asset responses with aborted routes and verifies core products remain visible.
  test('@regression Network route interception blocks non-essential assets cleanly', async ({
    authenticatedSession,
  }) => {
    const { page } = authenticatedSession;
    await page.route('**/*.png', async (route) => {
      await route.abort();
    });
    await page.reload();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
  });
});