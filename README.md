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
