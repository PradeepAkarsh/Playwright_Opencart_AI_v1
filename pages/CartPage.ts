import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;
    private readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with live shopping cart structure
        this.cartHeading = page.getByRole('heading', { name: 'Shopping Cart' });
        this.cartTable = page.locator('main table.table, #content table.table').first();
    }

    /** Opens the shopping cart page from the header link. */
    async openCart(): Promise<void> {
        await this.page.getByRole('link', { name: /shopping cart/i }).first().click();
        await this.cartHeading.waitFor({ state: 'visible' });
    }

    /** Verifies the cart heading is visible. */
    async isCartPageExists(): Promise<boolean> {
        return this.cartHeading.isVisible();
    }

    /** Returns the cart quantity for the selected product. */
    async getQuantity(): Promise<string> {
        return this.cartTable.getByRole('textbox').first().inputValue();
    }

    /** Verifies whether the selected product is present. */
    async hasProduct(productName: string): Promise<boolean> {
        return this.cartTable.getByRole('link', { name: productName }).first().isVisible();
    }

    /** Returns the cart product unit price text. */
    async getProductPrice(productName: string): Promise<string> {
        const headers = await this.cartTable.getByRole('row').first().locator('th, td').allTextContents();
        const unitPriceIndex = headers.findIndex((header) => header.trim() === 'Unit Price');
        if (unitPriceIndex < 0) {
            throw new Error('Could not find the Unit Price column in the shopping cart.');
        }

        const row = this.cartTable.getByRole('row').filter({ hasText: productName });
        return row.locator('td').nth(unitPriceIndex).textContent().then((text) => text?.trim() ?? '');
    }

    /** Returns the applicable cart total text. */
    async getCartTotal(): Promise<string> {
        const totalRow = this.page.getByRole('row').filter({ hasText: 'Total' }).last();
        return totalRow.locator('td').last().textContent().then((text) => text?.trim() ?? '');
    }
}
