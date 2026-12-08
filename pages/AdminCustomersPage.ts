import { Locator, Page } from '@playwright/test';

export class AdminCustomersPage {
    private readonly page: Page;
    private readonly customersMenu: Locator;
    private readonly customersSubmenu: Locator;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.customersMenu = page.locator('#menu-customer > a, #menu-customer a').filter({ hasText: 'Customers' }).first();
        this.customersSubmenu = page.getByRole('link', { name: /Customers$/, exact: false }).last();
        this.emailFilter = page.getByRole('textbox', { name: 'E-Mail' });
        this.filterButton = page.getByRole('button', { name: 'Filter' });
    }

    /** Dismisses the admin security notification if displayed. */
    async dismissSecurityModal(): Promise<void> {
        const dialog = this.page.getByRole('dialog');
        if (await dialog.isVisible()) {
            await dialog.getByRole('button').first().click();
        }
    }

    /** Expands the Customers admin menu. */
    async clickCustomersMenu(): Promise<void> {
        await this.customersMenu.click();
    }

    /** Opens the Customers list. */
    async clickCustomersSubmenu(): Promise<void> {
        await this.customersSubmenu.click();
    }

    /** Verifies the Admin Customers list page. */
    async isCustomersPageExists(): Promise<boolean> {
        return this.page.getByRole('heading', { name: 'Customers', level: 1 }).isVisible();
    }

    /** Filters the customer list by email. */
    async searchCustomerByEmail(email: string): Promise<void> {
        await this.emailFilter.fill(email);
        await this.filterButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    /** Verifies an email row is visible in the filtered list. */
    async isCustomerRowExists(email: string): Promise<boolean> {
        return this.page.getByRole('row').filter({ hasText: email }).isVisible();
    }

    /** Opens the edit page for an email-matching customer row. */
    async clickEditCustomer(email: string): Promise<void> {
        const row = this.page.getByRole('row').filter({ hasText: email });
        await row.getByRole('link', { name: 'Edit' }).click();
    }
}
