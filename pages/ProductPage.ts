import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productHeading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with live OpenCart product controls
        this.productHeading = page.getByRole('heading', { level: 1 });
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.successAlert = page.locator('.alert-success');
    }

    /** Verifies that the requested product details are displayed. */
    async isProductPageExists(productName: string): Promise<boolean> {
        try {
            await this.productHeading.filter({ hasText: productName }).waitFor({ state: 'visible' });
            return true;
        } catch {
            return false;
        }
    }

    /** Adds the requested quantity to the cart. */
    async isSuccessMessageVisible(): Promise<boolean> {
        return this.successAlert.isVisible();
    }

    async addToCart(quantity: string): Promise<void> {
        await this.quantityInput.fill(quantity);
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: 'visible' });
    }
}
