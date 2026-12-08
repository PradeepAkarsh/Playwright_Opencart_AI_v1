import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with accessible roles and stable DOM names
        this.myAccountMenu = page
            .getByRole('button', { name: /My Account/ })
            .or(page.getByRole('link', { name: /My Account/ }))
            .first();
        this.registerLink = page.locator('#top').getByRole('link', { name: 'Register', exact: true });
        this.loginLink = page.locator('#top').getByRole('link', { name: 'Login', exact: true });
        this.logoutLink = page.locator('#top').getByRole('link', { name: 'Logout', exact: true });
        this.searchInput = page.getByPlaceholder('Search');
        this.searchButton = page.locator('#search button');
    }

    /** Opens the account registration page. */
    async openRegistration(): Promise<void> {
        if (!(await this.registerLink.isVisible())) {
            await this.myAccountMenu.click();
        }
        await this.registerLink.click();
        await this.page.waitForURL(/route=account\/register/);
    }

    /** Opens the account login page. */
    async openLogin(): Promise<void> {
        if (!(await this.loginLink.isVisible())) {
            await this.myAccountMenu.click();
        }
        await this.loginLink.click();
    }

    /** Logs the current customer out. */
    async logout(): Promise<void> {
        if (!(await this.logoutLink.isVisible())) {
            await this.myAccountMenu.click();
        }
        await this.logoutLink.click();
    }

    /** Searches for a product and opens the results page. */
    async search(productName: string): Promise<void> {
        const baseUrl = process.env.WEB_APP_URL || 'http://localhost/opencart/upload/';
        const searchUrl = `${baseUrl}index.php?route=product/search&language=en-gb&search=${encodeURIComponent(productName)}`;

        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                await this.page.goto(searchUrl, { waitUntil: 'domcontentloaded' });
            } catch (error) {
                if (!(error instanceof Error) || !error.message.includes('ERR_ABORTED')) {
                    throw error;
                }
            }

            await this.page.waitForLoadState('domcontentloaded');
            if (this.page.url().includes('route=product/search')) {
                return;
            }
        }

        throw new Error(`Search navigation did not reach the product search route for ${productName}`);
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Continues from the logout confirmation page to the homepage. */
    async continueAfterLogout(): Promise<void> {
        await this.page.getByRole('link', { name: 'Continue', exact: true }).click();
    }

    /** Verifies that the homepage has no authentication menu state. */
    async isLogoutLinkVisible(): Promise<boolean> {
        if (!(await this.logoutLink.isVisible())) {
            await this.myAccountMenu.click();
        }
        return this.logoutLink.isVisible();
    }
}
