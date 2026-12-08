import { Locator, Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly createdHeading: Locator;
    private readonly accountHeading: Locator;
    private readonly logoutHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with live OpenCart headings
        this.createdHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!', level: 1 });
        this.accountHeading = page
            .getByRole('heading', { name: 'My Account', exact: true, level: 1 })
            .or(page.getByRole('heading', { name: 'My Account', exact: true, level: 2 }))
            .first();
        this.logoutHeading = page.getByRole('heading', { name: 'Account Logout', level: 1 });
    }

    /** Verifies the registration success page. */
    async isRegistrationSuccessVisible(): Promise<boolean> {
        try {
            await this.createdHeading.waitFor({ state: 'visible' });
            return true;
        } catch {
            return false;
        }
    }

    /** Verifies the authenticated account dashboard. */
    async isLogoutConfirmationVisible(): Promise<boolean> {
        try {
            await this.logoutHeading.waitFor({ state: 'visible' });
            return true;
        } catch {
            return false;
        }
    }

    /** Continues from registration success to the account dashboard. */
    async continueToAccount(): Promise<void> {
        await this.page.getByRole('link', { name: 'Continue', exact: true }).click();
    }

    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.accountHeading.waitFor({ state: 'visible', timeout: 5_000 });
            return true;
        } catch {
            return false;
        }
    }
}
