# Playwright Practice

This repository contains my Playwright automation practice project using TypeScript. I built automated tests to verify login functionality, error handling, product sorting, shopping cart operations, and checkout workflows.

The goal is to learn reliable end-to-end testing and understand how tests behave across different browsers.

## Tech

- Playwright with TypeScript
- Node.js and npm
- Chromium, Firefox, and WebKit
- Visual Studio Code
- Git and GitHub

## Sites Under Test

- [Sauce Demo](https://www.saucedemo.com)
- [The Internet](https://the-internet.herokuapp.com)

## How to Run

Install project dependencies:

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

Open Playwright UI mode:

```bash
npx playwright test --ui
```

Run tests only on Chromium:

```bash
npx playwright test --project=chromium
```

Run tests with repeated execution:

```bash
npx playwright test --project=chromium --repeat-each=10
```

## Tests

| File | What It Covers |
|---|---|
| `tests/login.spec.ts` | Sauce Demo login, logout, locked-out users, adding products to the cart, and checkout validation. |
| `tests/internet-login.spec.ts` | Valid login, incorrect username, and incorrect password scenarios on The Internet. |
| `tests/saucedemo-sort.spec.ts` | Sorting products by price from high to low and low to high, and adding the cheapest product to the cart. |

## Stability

Completed two stability testing runs successfully.

### Run 1 – Chromium

**Command:**

```bash
npx playwright test --project=chromium --repeat-each=10
```

- 110 tests passed.
- 0 failures.

**Status: PASS**

### Run 2 – Cross-Browser

**Command:**

```bash
npx playwright test --repeat-each=3
```

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 33/33 | 0 |
| Firefox | 33/33 | 0 |
| WebKit | 33/33 | 0 |
| **Total** | **99/99** | **0** |

**Status: PASS**

### Overall Stability Result

- Total test executions: 209
- Total passed: 209
- Total failed: 0
- Success rate: 100%

One flaky test was found and fixed during these runs. See [notes/stability.md](notes/stability.md) for the details.

## What I Learned in Week 4

- A recorded test is not necessarily a finished test. I learned to review and verify generated code instead of assuming everything is correct.
- Watching tests fail is important because it helps identify problems before trusting the automation.
- JavaScript sorting requires the correct comparison logic. I learned the difference between `a - b` and `b - a` for ascending and descending price order.
- Playwright's `-g` option allows me to run tests by matching their group or test name, making debugging easier.
- Playwright UI mode helps me inspect test execution visually, understand failures, and verify that the shopping cart badge correctly displays `1`.

---

**Week 4 completed:** Practiced writing, debugging, repeating, and validating Playwright tests across three browsers.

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
