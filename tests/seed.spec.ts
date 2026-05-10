import { test, expect } from '@playwright/test';

test.describe('Test group', () => {
  test('seed', async ({ page }) => {
    page.goto("https://demoqa.com/automation-practice-form");
  });
});
