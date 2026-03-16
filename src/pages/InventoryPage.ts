import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { Routes } from '../enums/Routes';
import { SortOption } from '../enums/SortOption';
import { Product } from '../types';

export class InventoryPage extends BasePage {
  private readonly sortDropdown = this.locator('[data-test="product-sort-container"]');
  private readonly productNames = this.locator('[data-test="inventory-item-name"]');
  private readonly productPrices = this.locator('[data-test="inventory-item-price"]');
  private readonly inventoryItems = this.locator('[data-test="inventory-item"]');

  constructor(page: Page) {
    super(page);
  }

  get pageUrl(): string {
    return Routes.INVENTORY;
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async getProductPrices(): Promise<number[]> {
    const rawPrices = await this.productPrices.allTextContents();
    return rawPrices.map((p) => parseFloat(p.replace('$', '')));
  }

  async getProducts(): Promise<Product[]> {
    const names = await this.getProductNames();
    const prices = await this.getProductPrices();

    // Zip names and prices into typed Product objects
    return names.map((name, i) => ({ name, price: prices[i] ?? 0 }));
  }

  async getProductCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async addToCartByName(productName: string): Promise<void> {
    const item = this.inventoryItems.filter({ hasText: productName });
    await item.locator('button').click();
  }

  async getCartItemCount(): Promise<number> {
    const badge = this.locator('.shopping_cart_badge');
    if (!(await badge.count())) {
      return 0;
    }
    const text = await badge.textContent();
    return Number(text?.trim() ?? 0);
  }
}
