import { test, expect } from '../utils/fixtures';
import {
  defaultPracticeFormDetails,
  genderLabel,
  invalidShortMobile,
  practiceFormFillParams,
} from '../utils/practiceFormTestData';

/** Alias so specs stay readable; edit {@link defaultPracticeFormDetails} to change shared data. */
const formData = defaultPracticeFormDetails;

test.describe('DemoQA Automation Practice Form', () => {
  test('blocks submit with empty form and marks all required fields invalid', async ({ practiceForm: form }) => {
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();

    await expect(form.firstNameInput).toHaveJSProperty('validity.valueMissing', true);
    await expect(form.lastNameInput).toHaveJSProperty('validity.valueMissing', true);
    await expect(form.mobileInput).toHaveJSProperty('validity.valueMissing', true);
    await expect(form.maleRadio).toHaveJSProperty('validity.valueMissing', true);
  });

  test('blocks submit when first name is missing', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(practiceFormFillParams(formData, { omit: ['firstName'] }));
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();
    await expect(form.firstNameInput).toHaveJSProperty('validity.valueMissing', true);
  });

  test('blocks submit when last name is missing', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(practiceFormFillParams(formData, { omit: ['lastName'] }));
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();
    await expect(form.lastNameInput).toHaveJSProperty('validity.valueMissing', true);
  });

  test('blocks submit when mobile number is missing', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(practiceFormFillParams(formData, { omit: ['mobile'] }));
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();
    await expect(form.mobileInput).toHaveJSProperty('validity.valueMissing', true);
  });

  test('blocks submit when gender is not selected', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(practiceFormFillParams(formData, { omit: ['gender'] }));
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();
    await expect(form.maleRadio).toHaveJSProperty('validity.valueMissing', true);
  });

  test('blocks submit when mobile number is not exactly 10 digits', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(
      practiceFormFillParams(formData, { override: { mobile: invalidShortMobile } }),
    );
    await form.submit();

    await expect(form.successHeading).not.toBeVisible();
    await expect(form.mobileInput).toHaveJSProperty('validity.tooShort', true);
  });

  test('submits successfully with only required fields (optional fields empty)', async ({ practiceForm: form }) => {
    await form.fillPracticeForm(practiceFormFillParams(formData, { omit: ['email', 'currentAddress'] }));
    await form.submit();

    await expect(form.successHeading).toBeVisible();
    await expect(form.modalContent).toContainText(formData.firstName);
    await expect(form.modalContent).toContainText(formData.lastName);
    await expect(form.modalContent).toContainText(genderLabel[formData.gender]);
    await expect(form.modalContent).toContainText(formData.mobile);
  });

  test('optional email and address do not block submit when filled together with required fields', async ({
    practiceForm: form,
  }) => {
    await form.fillPracticeForm(
      practiceFormFillParams(formData, { override: { gender: 'male' } }),
    );
    await form.submit();

    await expect(form.successHeading).toBeVisible();
    await expect(form.modalContent).toContainText(formData.email);
    await expect(form.modalContent).toContainText(formData.currentAddress);
    await expect(form.modalContent).toContainText(genderLabel.male);
  });
});
