import { Locator, Page } from '@playwright/test';

export class AdminLoginPage {
    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    /** Verifies the admin login page. */
    async isAdminLoginPageExists(): Promise<boolean> {
        return this.username.isVisible();
    }

    /** Logs in to the OpenCart Admin Portal. */
    async login(username: string, password: string): Promise<void> {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
