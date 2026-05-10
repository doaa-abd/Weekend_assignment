import type { Locator, Page } from '@playwright/test';

/**
 * Page Object for https://demoqa.com/automation-practice-form
 * Encapsulates locators and user-facing actions; tests own assertions.
 */
export class DemoQAPracticeFormPage {
  static readonly url = 'https://demoqa.com/automation-practice-form';

  /** Ten-digit mobile accepted by the form (HTML min/max length = 10). */
  static readonly validMobileExample = '1234567890';

  readonly page: Page;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly mobileInput: Locator;
  /** Male — use for selection; `#gender-radio-1` also participates in HTML5 group validity when none selected. */
  readonly maleRadio: Locator;
  readonly femaleRadio: Locator;
  readonly currentAddressInput: Locator;
  readonly submitButton: Locator;

  readonly successHeading: Locator;
  readonly modalContent: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.mobileInput = page.locator('#userNumber');
    this.maleRadio = page.locator('#gender-radio-1');
    this.femaleRadio = page.locator('#gender-radio-2');
    this.currentAddressInput = page.locator('#currentAddress');
    this.submitButton = page.getByRole('button', { name: 'Submit' });

    this.successHeading = page.getByText('Thanks for submitting the form');
    this.modalContent = page.locator('.modal-content');
  }

  async goto(): Promise<void> {
    await this.page.goto(DemoQAPracticeFormPage.url, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async selectGender(gender: 'male' | 'female'): Promise<void> {
    if (gender === 'male') await this.maleRadio.check();
    else await this.femaleRadio.check();
  }

  /**
   * Fills only the fields provided. Omitted fields are left untouched (empty or prior state).
   */
  async fillPracticeForm(fields: {
    firstName?: string;
    lastName?: string;
    mobile?: string;
    gender?: 'male' | 'female';
    email?: string;
    currentAddress?: string;
  }): Promise<void> {
    if (fields.firstName !== undefined) await this.firstNameInput.fill(fields.firstName);
    if (fields.lastName !== undefined) await this.lastNameInput.fill(fields.lastName);
    if (fields.mobile !== undefined) await this.mobileInput.fill(fields.mobile);
    if (fields.gender !== undefined) await this.selectGender(fields.gender);
    if (fields.email !== undefined) await this.emailInput.fill(fields.email);
    if (fields.currentAddress !== undefined) await this.currentAddressInput.fill(fields.currentAddress);
  }
}
