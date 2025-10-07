import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:9000/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Quasar App/);
});

test('basic form test', async ({ page }) => {
  await page.goto('http://localhost:9000/');

  // Check if the form heading exists
  await expect(page.getByRole('heading', { name: 'Basic Form' })).toBeVisible();

  // Fill in the form fields
  await page.fill('input[aria-label="Your name *"]', 'John Doe');
  await page.fill('input[aria-label="Your email *"]', 'john.doe@example.com');
  await page.fill('input[aria-label="Age"]', '25');

  // Check the toggle
  await page.click('label:has-text("I accept the license and terms")');

  // Click submit button
  await page.click('button:has-text("Submit")');

  // Expect success message to appear
  await expect(page.locator('.q-notification__message:has-text("Submitted")')).toBeVisible();
});

test('form validation test', async ({ page }) => {
  await page.goto('http://localhost:9000/');

  // Try to submit without accepting terms
  await page.fill('input[aria-label="Your name *"]', 'John Doe');
  await page.fill('input[aria-label="Your email *"]', 'john.doe@example.com');
  await page.fill('input[aria-label="Age"]', '25');

  // Don't check the toggle
  await page.click('button:has-text("Submit")');

  // Expect warning message to appear
  await expect(page.locator('.q-notification__message:has-text("You need to accept the license and terms first")')).toBeVisible();
});
