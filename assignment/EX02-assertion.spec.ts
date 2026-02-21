import { test, expect } from '@playwright/test';

const BASE_URL = 'https://katalon-demo-cura.herokuapp.com/';
const VALID_USERNAME = 'John Doe';
const VALID_PASSWORD = 'ThisIsNotAPassword';

test.describe('EX02 - Assertion (Using fixtures)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: 'Make Appointment' }).click();
    await page.getByLabel('Username').fill(VALID_USERNAME);
    await page.getByLabel('Password').fill(VALID_PASSWORD);
    await page.getByRole('button', { name: 'Login' }).click();

    // Ensure login success and appointment page loaded
    await expect(page).toHaveURL(/#appointment/);
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
  });

  test('Verify that make appointment page display “Make Appointment” in h2', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: 'Make Appointment' })).toBeVisible();
  });

  test('Verify that can select all facility combo boxes', async ({ page }) => {
    const facility = page.locator('#combo_facility');

    // Tokyo CURA Healthcare Center
    await facility.selectOption('Tokyo CURA Healthcare Center');
    await expect(facility).toHaveValue('Tokyo CURA Healthcare Center');

    // Hongkong CURA Healthcare Center
    await facility.selectOption('Hongkong CURA Healthcare Center');
    await expect(facility).toHaveValue('Hongkong CURA Healthcare Center');

    // Seoul CURA Healthcare Center
    await facility.selectOption('Seoul CURA Healthcare Center');
    await expect(facility).toHaveValue('Seoul CURA Healthcare Center');
  });

  test('Verify that can select apply for hospital readmission checkbox', async ({ page }) => {
    const readmission = page.locator('#chk_hospotal_readmission');
    await readmission.check();
    await expect(readmission).toBeChecked();

    // optional: test uncheck ได้ด้วย
    await readmission.uncheck();
    await expect(readmission).not.toBeChecked();
  });

  test('Verify that can select health care program radio button', async ({ page }) => {
    const medicaid = page.locator('#radio_program_medicaid');
    const medicare = page.locator('#radio_program_medicare');
    const none = page.locator('#radio_program_none');

    await medicaid.check();
    await expect(medicaid).toBeChecked();

    await medicare.check();
    await expect(medicare).toBeChecked();

    await none.check();
    await expect(none).toBeChecked();
  });

  test('Verify that can input current date on Visit Date', async ({ page }) => {
    const visitDate = page.locator('#txt_visit_date');

    // Example format used by the site: dd/mm/yyyy
    const currentDate = '21/02/2026';
    await visitDate.fill(currentDate);

    await expect(visitDate).toHaveValue(currentDate);
  });

  test('Verify that can input comment', async ({ page }) => {
    const comment = page.locator('#txt_comment');
    const text = 'Playwright assignment test comment';

    await comment.fill(text);
    await expect(comment).toHaveValue(text);
  });

  test('Verify that book appointment button is displayed and enabled', async ({ page }) => {
    const bookButton = page.getByRole('button', { name: 'Book Appointment' });

    await expect(bookButton).toBeVisible();
    await expect(bookButton).toBeEnabled();
  });
});