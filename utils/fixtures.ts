import { test as base, expect } from '@playwright/test';
import { DemoQAPracticeFormPage } from '../pages/DemoQAPracticeFormPage';

/**
 * Extends base test with a pre-navigated {@link DemoQAPracticeFormPage}.
 */
export const test = base.extend<{ practiceForm: DemoQAPracticeFormPage }>({
  practiceForm: async ({ page }, use) => {
    const practiceForm = new DemoQAPracticeFormPage(page);
    await practiceForm.goto();
    await use(practiceForm);
  },
});

export { expect };
