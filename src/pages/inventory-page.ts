import { Page } from '@playwright/test';
import { BasePage } from './base-page';
import { Routes } from '../enums/routes';
import { SortOption } from '../enums/sort-option';
import { Product } from '../types';

export class InventoryPage extends BasePage {
  private readonly sortDropdown = this.page.getByTestId('product-sort-container');
  private readonly productNames = this.page.getByTestId('inventory-item-name');
  private readonly productPrices = this.page.getByTestId('inventory-item-price');
  private readonly inventoryItems = this.page.getByTestId('inventory-item');
  private readonly badge = this.page.getByTestId('shopping-cart-badge');

  constructor(page: Page) {
    super(page);
  }

  get pageUrl(): string {
    return Routes.INVENTORY;
  }

  async selectSortingOption(option: SortOption): Promise<void> {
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
    if (await this.badge.isVisible()) {
      const text = await this.badge.textContent();
            return Number(text?.trim() ?? 0);
    }
    return 0;
  }
}
