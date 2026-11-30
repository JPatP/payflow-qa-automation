import { Locator, Page, expect } from '@playwright/test';

export class CartPage {
  readonly backpackRemoveButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.backpackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
    this.cartItems = page.locator('[data-test="cart-list"] .cart_item');
  }

  async removeBackpack(): Promise<void> {
    await this.backpackRemoveButton.click();
  }

  async expectEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }
}
