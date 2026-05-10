import { DemoQAPracticeFormPage } from '../pages/DemoQAPracticeFormPage';

export type PracticeFormGender = 'male' | 'female';

/**
 * Single place to define “valid” form values for DemoQA practice form tests.
 * Change this object to update data across the suite.
 */
export interface PracticeFormDetails {
  firstName: string;
  lastName: string;
  mobile: string;
  gender: PracticeFormGender;
  email: string;
  currentAddress: string;
}

export const defaultPracticeFormDetails: PracticeFormDetails = {
  firstName: 'Jane',
  lastName: 'Doe',
  mobile: DemoQAPracticeFormPage.validMobileExample,
  gender: 'female',
  email: 'jane@example.com',
  currentAddress: 'Optional address line',
};

/** Shown in the post-submit summary modal. */
export const genderLabel: Record<PracticeFormGender, string> = {
  male: 'Male',
  female: 'Female',
};

/** Intentionally too short for HTML minLength=10 (used in negative mobile test). */
export const invalidShortMobile = '12345';

type FillKey = keyof PracticeFormDetails;

export type PracticeFormFillInput = {
  firstName?: string;
  lastName?: string;
  mobile?: string;
  gender?: PracticeFormGender;
  email?: string;
  currentAddress?: string;
};

/**
 * Builds the argument for {@link DemoQAPracticeFormPage.fillPracticeForm}.
 * - `omit`: keys are skipped so fields stay empty / untouched.
 * - `override`: shallow-merge on top of `details` (e.g. wrong mobile or different gender).
 */
export function practiceFormFillParams(
  details: PracticeFormDetails,
  options?: {
    omit?: FillKey[];
    override?: Partial<PracticeFormDetails>;
  },
): PracticeFormFillInput {
  const merged: PracticeFormDetails = { ...details, ...options?.override };
  const omit = new Set(options?.omit ?? []);
  const keys: FillKey[] = [
    'firstName',
    'lastName',
    'mobile',
    'gender',
    'email',
    'currentAddress',
  ];

  const out: PracticeFormFillInput = {};
  for (const key of keys) {
    if (omit.has(key)) continue;
    switch (key) {
      case 'firstName':
        out.firstName = merged.firstName;
        break;
      case 'lastName':
        out.lastName = merged.lastName;
        break;
      case 'mobile':
        out.mobile = merged.mobile;
        break;
      case 'gender':
        out.gender = merged.gender;
        break;
      case 'email':
        out.email = merged.email;
        break;
      case 'currentAddress':
        out.currentAddress = merged.currentAddress;
        break;
    }
  }

  return out;
}
