import { Locator, Page } from '@playwright/test';

export class AdminCustomerEditPage {
    private readonly page: Page;
    private readonly heading: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly status: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByText('Edit Customer', { exact: true }).first();
        this.firstName = page.getByRole('textbox', { name: '* First Name' });
        this.lastName = page.getByRole('textbox', { name: '* Last Name' });
        this.email = page.getByRole('textbox', { name: '* E-Mail' });
        this.status = page.locator('#input-status');
    }

    /** Verifies the Edit Customer page. */
    async isEditCustomerPageExists(): Promise<boolean> {
        return this.heading.isVisible();
    }

    /** Returns the customer first name. */
    async getFirstNameValue(): Promise<string> {
        return this.firstName.inputValue();
    }

    /** Returns the customer last name. */
    async getLastNameValue(): Promise<string> {
        return this.lastName.inputValue();
    }

    /** Returns the customer email. */
    async getEmailValue(): Promise<string> {
        return this.email.inputValue();
    }

    /** Returns the checkbox status as 1 or 0. */
    async getStatusValue(): Promise<string> {
        return (await this.status.isChecked()) ? '1' : '0';
    }
}
