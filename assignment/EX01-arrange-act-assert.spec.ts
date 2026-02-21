import { test, expect } from '@playwright/test';

const BASE_URL = 'https://katalon-demo-cura.herokuapp.com/';
const VALID_USERNAME = 'John Doe';
const VALID_PASSWORD = 'ThisIsNotAPassword';

async function goToLogin(page: any) {
  await page.goto(BASE_URL);
  await page.getByRole('link', { name: 'Make Appointment' }).click();
}

async function login(page: any, username: string, password: string) {
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('EX01 - Arrange Act Assert', () => {
  test('Verify login pass with valid user', async ({ page }) => {
    // Arrange
    await goToLogin(page);

    // Act
    await login(page, VALID_USERNAME, VALID_PASSWORD);

    // Assert
    await expect(page).toHaveURL(/#appointment/);
    await expect(page.getByRole('heading', { name: 'Make Appointment' })).toBeVisible();
  });

  test('Verify login fail with invalid password', async ({ page }) => {
    // Arrange
    await goToLogin(page);

    // Act
    await login(page, VALID_USERNAME, 'WrongPassword123');

    // Assert
    await expect(page).toHaveURL(/profile\.php#login/);
    await expect(page.locator('.text-danger')).toContainText('Login failed');
  });

  test('Verify login fail with invalid username', async ({ page }) => {
    // Arrange
    await goToLogin(page);

    // Act
    await login(page, 'WrongUser', VALID_PASSWORD);

    // Assert
    await expect(page).toHaveURL(/profile\.php#login/);
    await expect(page.locator('.text-danger')).toContainText('Login failed');
  });
});