import { Locator, Page } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with the live search results heading
        this.heading = page.getByRole('heading', { name: /Search/ });
    }

    /** Verifies that the expected product appears in search results. */
    async hasProduct(productName: string): Promise<boolean> {
        return this.page.getByRole('link', { name: productName, exact: true }).first().isVisible();
    }

    /** Opens a matching product from search results. */
    async openProduct(productName: string): Promise<void> {
        await this.heading.waitFor({ state: 'visible' });
        await this.page.getByRole('link', { name: productName, exact: true }).first().click();
    }
}
