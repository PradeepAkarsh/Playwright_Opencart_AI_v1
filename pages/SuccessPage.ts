import { Locator, Page } from '@playwright/test';

export class SuccessPage {
    private readonly heading: Locator;

    constructor(private readonly page: Page) {
        this.heading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
            level: 1,
        });
    }

    /** Verifies the account-created success page. */
    async isSuccessPageExists(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible' });
            return true;
        } catch {
            return false;
        }
    }

    /** Returns the account-created heading text. */
    async getSuccessHeadingText(): Promise<string> {
        return (await this.heading.textContent())?.trim() ?? '';
    }
}
