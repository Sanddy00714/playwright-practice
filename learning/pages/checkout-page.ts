
import type { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;

  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;

  readonly error: Locator;

  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;

  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.postalCode = page.getByPlaceholder('Zip/Postal Code');

    this.continueButton = page.getByRole('button', {
      name: 'Continue',
    });
    this.finishButton = page.getByRole('button', {
      name: 'Finish',
    });
    this.backHomeButton = page.getByRole('button', {
      name: 'Back Home',
    });

    this.error = page.getByTestId('error');

    this.itemTotal = page.getByTestId('subtotal-label');
    this.tax = page.getByTestId('tax-label');
    this.total = page.getByTestId('total-label');

    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInfo(first: string, last: string, zip: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueButton.click();
  }
}
