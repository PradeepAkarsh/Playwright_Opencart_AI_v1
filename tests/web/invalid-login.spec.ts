/**
 * Test Case: Invalid OpenCart login
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { executeQuery } from '../../utils/dbClient';

test.beforeEach(async () => {
    await executeQuery('DELETE FROM oc_customer_login');
});

test('Invalid login shows warning @master @sanity @regression @web', async ({ homePage, loginPage, accountPage }) => {
    await test.step('1) Open the login page', async () => {
        await homePage.openLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit invalid credentials', async () => {
        await loginPage.login('abcxyz@xyz.com', 'abcxyx');
    });

    await test.step('3) Verify authentication failure', async () => {
        expect(await loginPage.getWarningText()).toContain('Warning: No match for E-Mail Address and/or Password.');
        expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
    });

    console.log('✅ Invalid login rejected with the expected warning!');
});
