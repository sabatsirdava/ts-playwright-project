# Saucedemo Test Suite

Playwright + TypeScript tests for [saucedemo.com](https://www.saucedemo.com), covering login, inventory filtering, and API validation.

## Setup

```bash
npm install
npx playwright install
```

## Running tests

```bash
npm test                   # all tests
npm run test:login         # login suite only
npm run test:inventory     # inventory suite only
npm run test:api           # API suite only
npm run test:headed        # with browser visible
npm run test:report        # open HTML report
```

## Structure

```
config/
  env.ts                   # base URLs and timeouts
src/
  enums/
    Routes.ts              # page URL paths
    SortOption.ts          # sort dropdown values
    UserType.ts            # saucedemo user types
  types/
    index.ts               # User, Product, ApiResponse, LoginResult
  pages/
    BasePage.ts            # abstract base with shared navigation
    LoginPage.ts           # login form + result as typed union
    InventoryPage.ts       # product list, sort, add to cart
  helpers/
    ApiHelper.ts           # generic typed API wrapper
  fixtures/
    index.ts               # Playwright custom fixtures
test-data/
  users.ts                 # all test users, keyed by UserType
tests/
  login.spec.ts
  inventory.spec.ts
  api.spec.ts
```
