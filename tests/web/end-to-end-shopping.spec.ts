/**
 * Test Case: Complete OpenCart customer shopping journey
 *
 * Tags: @master @sanity @regression @end-to-end @web
 *
 * Steps:
 * 1) Register a unique customer
 * 2) Log out and log in with the new credentials
 * 3) Search, open, and add MacBook to the cart
 * 4) Validate product, quantity, price, and total
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test.describe.serial('End-to-End Shopping Flow', () => {
    test.setTimeout(120_000);

    test('Complete customer shopping journey @master @sanity @regression @end-to-end @web', async ({
        homePage,
        registerPage,
        accountPage,
        loginPage,
        searchResultsPage,
        productPage,
        cartPage,
    }) => {
        const customer = RandomDataUtil.generateOpenCartCustomer();

        await test.step('1) Register a new customer', async () => {
            await homePage.openRegistration();
            expect(await registerPage.isRegisterPageExists()).toBeTruthy();

            await registerPage.register(customer);
        });

        await test.step('2) Verify registration and log out', async () => {
            expect(await accountPage.isRegistrationSuccessVisible()).toBeTruthy();
            await homePage.logout();
            await homePage.continueAfterLogout();
            expect(await homePage.isLogoutLinkVisible()).toBeFalsy();
        });

        await test.step('3) Log in with the newly created credentials', async () => {
            await homePage.openLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();

            await loginPage.login(customer.email, customer.password);
            expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
        });

        await test.step('4) Search and open MacBook', async () => {
            await homePage.search('MacBook');
            await searchResultsPage.openProduct('MacBook');
            expect(await productPage.isProductPageExists('MacBook')).toBeTruthy();
        });

        await test.step('5) Add MacBook to the cart', async () => {
            await productPage.addToCart('1');
        });

        await test.step('6) Validate the shopping cart', async () => {
            await cartPage.openCart();

            expect(await cartPage.isCartPageExists()).toBeTruthy();
            expect(await cartPage.hasProduct('MacBook')).toBeTruthy();
            expect(await cartPage.getQuantity()).toBe('1');

            const unitPrice = await cartPage.getProductPrice('MacBook');
            expect(unitPrice).toBe('$602.00');

            const cartTotal = await cartPage.getCartTotal();
            expect(cartTotal).toBe('$602.00');
        });

        console.log('✅ Completed the full OpenCart shopping journey successfully!');
    });
});
