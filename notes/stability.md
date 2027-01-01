# Playwright Stability Test Results

## Run 1: Chromium Stability Test

### Command

```powershell
npx playwright test --project=chromium --repeat-each=10
```

### Configuration

- Browser: Chromium
- Original tests: 11
- Repetitions: 10
- Workers: 4
- Expected runs: 110

### Results

| Metric   |      Result |
| -------- | ----------: |
| Passed   |         110 |
| Failed   |           0 |
| Total    |         110 |
| Duration | 1.4 minutes |

**Status: PASS**

All 11 tests passed 10 consecutive repetitions on Chromium.

---

## Run 2: Cross-Browser Stability Test

### Command

```powershell
npx playwright test --repeat-each=3
```

### Configuration

- Browsers: Chromium, Firefox, WebKit
- Original tests: 11
- Repetitions: 3
- Workers: 4
- Expected runs: 99

### Results

| Browser   | Passed | Failed |  Total |
| --------- | -----: | -----: | -----: |
| Chromium  |     33 |      0 |     33 |
| Firefox   |     33 |      0 |     33 |
| WebKit    |     33 |      0 |     33 |
| **Total** | **99** |  **0** | **99** |

**Duration:** 2.4 minutes

**Status: PASS**

All tests passed across all three browsers.

No browser-specific failures were observed.

---

## Failure Investigation

No failures occurred in either final stability run.

### Flaky test found and fixed

**Test:** `saucedemo-sort.spec.ts` › cheapest product can be added to the cart

**Symptom:** It usually passed, but failed once during `--repeat-each=10` with a strict mode violation: the product-name locator matched 6 elements instead of 1.

**Root cause:** Timing. The assertion ran before the cart page had loaded, so it found the 6 product names still on the products page.

**First attempt (didn't work):** Scoping the locator to the item card. On the products page there are still 6 cards, so the race could still happen.

**Fix:** Wait for the cart page first with `await expect(page).toHaveURL(/cart\.html/)`, then check `toHaveCount(1)` before checking the name.

**Verification:** Re-ran it with `--repeat-each=20`, and every run passed.

## Final Stability Summary

| Metric                  |  Result |
| ----------------------- | ------: |
| Chromium repeated tests | 110/110 |
| Cross-browser tests     |   99/99 |
| Total executions        |     209 |
| Total passed            |     209 |
| Total failed            |       0 |
| Success rate            |    100% |

**FINAL STATUS: PASS**

All 209 test executions passed successfully.

The Playwright test suite demonstrates consistent behavior across Chromium, Firefox, and WebKit in these test runs.

## 4 Dec 2026: Week 5 locator suite for checkout-flow.spec.ts 
- Command: 5 files, --project=chromium --repeat-each=10 (headless)
- Result: 260 passed

## 11 Dec 2026: Week 6 interaction, frame, iframe, dropdown and all.ts 
- Command: 5 files, --project=chromium --repeat-each=10 (headless)
- Result: 260 passed

## 21 Dec 2026: Week 7 Day 5 – Page Object Model Stability Test

### Command

```powershell
npx playwright test tests/pom-login.spec.ts tests/pom-shopping.spec.ts --project=chromium --repeat-each=10
```

### Configuration

- Browser: Chromium
- Test files: 2
- Original tests: 5 (4 login + 1 shopping)
- Repetitions: 10
- Expected repeated test runs: 50
- Additional setup execution: 1
- Actual executions: 51
- Mode: Headless

### Results

| Metric | Result |
|---|---:|
| Passed | 51 |
| Failed | 0 |
| Total | 51 |
| Duration | 50.7 seconds |
| Success rate | 100% |

**Status: PASS**

### Coverage

- LoginPage: Valid login, locked-out user and incorrect password scenarios.
- InventoryPage: Product sorting and adding products to cart.
- CartPage: Cart item verification.
- CheckoutPage: Empty form validation, customer information, order totals and order completion.
- Fixtures: All four page objects delivered through reusable custom fixtures.

### Final Stability Summary

| Metric | Result |
|---|---:|
| Expected repeated executions | 50 |
| Additional setup execution | 1 |
| Actual passed | 51 |
| Actual failed | 0 |
| Total executions | 51 |
| Success rate | 100% |

**FINAL STATUS: PASS**

All 51 test executions passed successfully during the Chromium stability run.

### Coverage
- LoginPage: Valid login, empty username, empty password, locked-out user, incorrect password, and logout scenarios.
- InventoryPage: Product count verification, sorting products from low to high, and adding a product to the cart.
- CartPage: Adding a backpack, adding two products, and removing a product from the cart.
- CheckoutPage: Empty form validation, missing postal code validation, full checkout completion, and checkout total calculations.
- Checkout totals: Four data-driven scenarios covering Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Onesie, and Backpack + Bike Light.
- Fixtures: Page objects are provided through reusable custom fixtures.
- Authentication setup: A separate setup test authenticates the user before the test suite runs.
Final Stability Summary
The 19 test scenarios were each executed 3 times during the repeated Chromium run. The authentication setup ran once.
Metric	Result
Unique test scenarios per run	19
Repeated test runs	10
Expected repeated test executions	191
Additional authentication setup	1
Actual passed	191
Actual failed	0
Total executions	191
Success rate	100%
**FINAL STATUS: PASS**

All 191 executions passed successfully: 190 test executions across three repetitions, plus one authentication setup execution.
Execution Results
The execution output shows the following 19 test scenarios repeated three times:
1. Cart – adding two products displays both in cart
2. Cart – removing a product updates cart
3. Checkout totals – Sauce Labs Backpack
4. Cart – adding backpack displays it in cart
5. Checkout totals – Sauce Labs Bike Light
6. Checkout totals – Sauce Labs Onesie
7. Checkout totals – Backpack and Bike Light
8. Checkout – empty form shows an error
9. Checkout – missing postal code shows an error
10. Checkout – full checkout completes
11. Inventory – shows 6 products
12. Inventory – sorts products from low to high
13. Inventory – adding a product updates cart badge
14. Login – valid user can login
15. Login – login fails: empty username
16. Login – login fails: empty password
17. Login – login fails: locked out user
18. Login – login fails: wrong password
19. Login – user can log out
The separate auth.setup.ts authentication setup passed once.

**Resolved**
Checkout loop missing fro postal code catched using --repeat-each=10

# Playwright Test Automation Project

## What this is

A Playwright + TypeScript test automation project covering a demo shopping website (Sauce Demo) and a REST API (Restful Booker). I built this project while learning UI automation, API testing, reusable test frameworks, and debugging.

## What's tested

### UI Testing – Sauce Demo
- Login: valid login, invalid credentials, empty fields, and locked-out users.
- Inventory: product count, sorting, and adding products to cart.
- Cart: adding multiple products and removing products.
- Checkout: form validation and completing an order.
- Checkout totals: data-driven tests for individual products and combined purchases.
- API mocking: testing error responses and identifying a loading-state bug.

### API Testing – Restful Booker
- GET, POST, PUT, PATCH, and DELETE requests.
- Authentication using a token.
- Protected API checks for requests without authentication.
- Response status and data validation.
- Typed API methods using a reusable `BookingClient`.

## Project Structure

```text
src/
├── pages/          # Page objects for UI tests
├── components/     # Shared UI components such as Header
├── api/            # API client and related code
├── data/           # Test data stored in JSON files
├── fixtures.ts     # Reusable Playwright fixtures

tests/
├── api/            # REST API tests
└──                 # UI tests

learning/           # Practice exercises and learning notes
notes/              # Test stability reports
```

## How to Run

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run API tests:

```bash
npm run test:api
```

## Highlights

- **Reusable authentication:** Uses a separate setup project to log in once and reuse the saved authentication session.
- **Page Object Model:** Keeps page interactions separate from test logic and provides page objects through custom fixtures.
- **Shared components:** Uses a reusable Header component instead of repeating common UI interactions.
- **Data-driven testing:** Stores test data in JSON files and uses reusable methods to calculate expected checkout totals.
- **API testing:** Built a typed `BookingClient` to handle API requests and tested authentication, including verifying that an unauthorized request returns 403 without changing existing data.
- **Mocking and stability:** Used mocked API responses to identify a bug where the page stays on "LOADING..." after a 500 response. Recorded repeated test results in `notes/stability.md`.

## Learning Goals

My goal is to keep improving my skills in Playwright, TypeScript, API automation, test framework design, and writing reliable automated tests.

**Test stability:** Latest execution completed with **130 tests passed, 0 failures in 35 seconds**.