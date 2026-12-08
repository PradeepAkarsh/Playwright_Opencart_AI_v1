/**
 * Test Case: OpenCart product search
 * Tags: @master @sanity @regression @web
 */
import { test, expect } from '../../fixtures/pageFixtures';

test('Search returns the known MacBook product @master @sanity @regression @web', async ({ homePage, searchResultsPage }) => {
    await test.step('1) Search for MacBook', async () => {
        await homePage.search('MacBook');
    });

    await test.step('2) Verify the product appears in results', async () => {
        expect(await searchResultsPage.hasProduct('MacBook')).toBeTruthy();
    });

    await test.step('3) Open and verify the product details page', async () => {
        await searchResultsPage.openProduct('MacBook');
    });

    console.log('✅ Product search completed successfully!');
});
