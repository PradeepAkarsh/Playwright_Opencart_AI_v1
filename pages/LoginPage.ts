import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly email: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;
    private readonly warning: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with live OpenCart form labels
        this.heading = page.getByRole('heading', { name: 'New Customer' });
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.locator('#input-password');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.warning = page.locator('.alert-danger');
    }

    /** Verifies that the login page is displayed. */
    async isLoginPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Logs in with customer credentials. */
    async login(email: string, password: string): Promise<void> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /** Verifies the invalid-login warning. */
    async getWarningText(): Promise<string> {
        await this.warning.waitFor({ state: 'visible' });
        return (await this.warning.textContent())?.trim() ?? '';
    }
}
