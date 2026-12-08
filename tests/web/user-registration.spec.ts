/**
 * Test Case: OpenCart customer registration
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test.describe('User Registration Flow', () => {
    test('Register a new customer successfully @master @sanity @regression @web', async ({ homePage, registerPage, accountPage }) => {
        const customer = RandomDataUtil.generateOpenCartCustomer();

        await test.step('1) Open the registration page', async () => {
            await homePage.openRegistration();
            expect(await registerPage.isRegisterPageExists()).toBeTruthy();
        });

        await test.step('2) Complete registration with unique data', async () => {
            await registerPage.register(customer);
        });

        await test.step('3) Verify registration confirmation', async () => {
            expect(await accountPage.isRegistrationSuccessVisible()).toBeTruthy();
        });

        await test.step('4) Continue to and verify account navigation', async () => {
            await accountPage.continueToAccount();
            expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
        });

        console.log('✅ Customer registration completed successfully!');
    });
});
