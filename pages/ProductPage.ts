import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly productName: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('.inventory_details_name');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.backToProductsButton = page.getByRole('button', { name: 'Back to products' });
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async expectLoaded(expectedName?: string): Promise<void> {
    await expect(this.productName).toBeVisible();
    if (expectedName) await expect(this.productName).toHaveText(expectedName);
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.removeButton).toBeVisible();
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}

