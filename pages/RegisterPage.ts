import { Locator, Page } from '@playwright/test';

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly passwordConfirmation: Locator;
    private readonly privacyPolicy: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors confirmed by live OpenCart DOM
        this.heading = page.getByRole('heading', { name: 'Register Account' });
        this.firstName = page.getByRole('textbox', { name: '* First Name' });
        this.lastName = page.getByRole('textbox', { name: '* Last Name' });
        this.email = page.getByRole('textbox', { name: '* E-Mail' });
        this.telephone = page.getByRole('textbox', { name: '* Telephone' });
        this.password = page.locator('#input-password');
        this.passwordConfirmation = page.locator('#input-confirm');
        this.privacyPolicy = page.getByText('I have read and agree to the').locator('..').getByRole('checkbox');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
    }

    /** Verifies that the registration page is displayed. */
    async isRegisterPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Completes customer registration. */
    async register(customer: {
        firstName: string;
        lastName: string;
        email: string;
        telephone?: string;
        password: string;
    }): Promise<void> {
        await this.firstName.fill(customer.firstName);
        await this.lastName.fill(customer.lastName);
        await this.email.fill(customer.email);
        if (await this.telephone.count()) {
            await this.telephone.fill(customer.telephone ?? '');
        }
        await this.password.fill(customer.password);
        if (await this.passwordConfirmation.count()) {
            await this.passwordConfirmation.fill(customer.password);
        }
        await this.privacyPolicy.check();
        await this.continueButton.click();
    }
}
