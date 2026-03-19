import { test, expect } from '../src/fixtures';
import { users } from '../test-data/users';
import { UserType } from '../src/enums/user-type';
import { SortOption } from '../src/enums/sort-option';

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.navigate();
    await loginPage.login(users[UserType.STANDARD]);
    await inventoryPage.waitForUrl(`**${inventoryPage.pageUrl}`);
  });

  test('inventory page shows 6 products', async ({ inventoryPage }) => {
    const count = await inventoryPage.getProductCount();
    expect(count).toBe(6);
  });

  test('products can be sorted by name A→Z', async ({ inventoryPage }) => {
    await inventoryPage.selectSortingOption(SortOption.NAME_ASC);

    const names = await inventoryPage.getProductNames();
    const sorted = names.sort();

    expect(names).toEqual(sorted);
  });

  test('products can be sorted by name Z→A', async ({ inventoryPage }) => {
    await inventoryPage.selectSortingOption(SortOption.NAME_DESC);

    const names = await inventoryPage.getProductNames();
    const sortedDesc = [...names].sort().reverse();

    expect(names).toEqual(sortedDesc);
  });

  test('products can be sorted by price low→high', async ({ inventoryPage }) => {
    await inventoryPage.selectSortingOption(SortOption.PRICE_ASC);

    const prices = await inventoryPage.getProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]!);
    }
  });

  test('products can be sorted by price high→low', async ({ inventoryPage }) => {
    await inventoryPage.selectSortingOption(SortOption.PRICE_DESC);

    const prices = await inventoryPage.getProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]!);
    }
  });

  test('each product has a name and a positive price', async ({ inventoryPage }) => {
    const products = await inventoryPage.getProducts();

    for (const { name, price } of products) {
      expect(name).toBeTruthy();
      expect(price).toBeGreaterThan(0);
    }
  });

  test('a specific product can be added to cart', async ({ inventoryPage }) => {
    await inventoryPage.addToCartByName('Sauce Labs Backpack');

    const quantity = await inventoryPage.getCartItemCount();
    expect(quantity).toBe(1);
  });
});
