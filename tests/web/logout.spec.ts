/**
 * Test Case: OpenCart logout
 * Tags: @master @sanity @regression @web
 */
import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { executeQuery } from '../../utils/dbClient';

dotenv.config();

test.beforeEach(async () => {
    await executeQuery('DELETE FROM oc_customer_login');
});

test('Customer logout redirects and removes authenticated options @master @sanity @regression @web', async ({ homePage, loginPage, accountPage }) => {
    const email = process.env.APP_EMAIL || 'pavanol@xyz.com';
    const password = process.env.APP_PASSWORD || 'test@123';

    await test.step('1) Log in with valid credentials', async () => {
        await homePage.openLogin();
        await loginPage.login(email, password);
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Logout and verify confirmation', async () => {
        await homePage.logout();
        expect(await accountPage.isLogoutConfirmationVisible()).toBeTruthy();
    });

    await test.step('3) Continue and verify homepage logout state', async () => {
        await homePage.continueAfterLogout();
        expect(await homePage.isLogoutLinkVisible()).toBeFalsy();
    });

    console.log('✅ Customer logout completed successfully!');
});
