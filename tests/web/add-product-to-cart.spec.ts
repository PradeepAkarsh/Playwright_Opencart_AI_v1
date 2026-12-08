/**
 * Test Case: Add MacBook to the OpenCart cart
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from '../../fixtures/pageFixtures';

test('Add MacBook to cart and verify quantity @master @sanity @regression @web', async ({ homePage, searchResultsPage, productPage, cartPage }) => {
    await test.step('1) Search and open MacBook', async () => {
        await homePage.search('MacBook');
        await searchResultsPage.openProduct('MacBook');
        expect(await productPage.isProductPageExists('MacBook')).toBeTruthy();
    });

    await test.step('2) Add one MacBook to the cart', async () => {
        await productPage.addToCart('1');
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
    });

    await test.step('3) Verify product and quantity in cart', async () => {
        await cartPage.openCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.hasProduct('MacBook')).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe('1');
    });

    console.log('✅ Product was added to the cart with the requested quantity!');
});
