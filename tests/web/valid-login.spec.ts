/**
 * Test Case: Valid OpenCart login
 * Tags: @master @sanity @regression @web
 */
import dotenv from 'dotenv';
import { test, expect } from '../../fixtures/pageFixtures';
import { executeQuery } from '../../utils/dbClient';

dotenv.config();

test.beforeEach(async () => {
    await executeQuery('DELETE FROM oc_customer_login');
});

test.setTimeout(120_000);

test('Valid login redirects to My Account @master @sanity @regression @web', async ({ homePage, registerPage, loginPage, accountPage }) => {
    const email = process.env.APP_EMAIL || 'pavanol@xyz.com';
    const password = process.env.APP_PASSWORD || 'test@123';

    await test.step('1) Open login and try configured credentials', async () => {
        await homePage.openLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        await loginPage.login(email, password);
    });

    await test.step('2) Register the configured customer when it does not exist', async () => {
        if (!(await accountPage.isMyAccountPageExists())) {
            await homePage.openRegistration();
            await registerPage.register({
                firstName: 'Pavan',
                lastName: 'Customer',
                email,
                password,
                telephone: '1234567890',
            });
            expect(await accountPage.isRegistrationSuccessVisible()).toBeTruthy();
            await accountPage.continueToAccount();
            await homePage.logout();
            await homePage.continueAfterLogout();

            await homePage.openLogin();
            await loginPage.login(email, password);
        }
    });

    await test.step('3) Verify My Account dashboard', async () => {
        expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ Valid login completed successfully!');
});
