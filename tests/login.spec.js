import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import loginData from '../testData/loginData.json' assert { type: 'json' };

test.describe('Login Page Tests by Pankaj', () => {
  test('Valid Login Test', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.login(
      loginData.username,
      loginData.password,
      loginData.confirmPassword
    );

    // Example validation: Check if next page URL is as expected
    await expect(page).toHaveURL('https://www.knowledgeware.in/reg.html');
  });
});
