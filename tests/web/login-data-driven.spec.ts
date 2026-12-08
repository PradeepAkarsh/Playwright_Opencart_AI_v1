/**
 * Test Case: OpenCart login data-driven suite
 * Tags: @master @sanity @regression @datadriven @web
 */
import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { executeQuery } from '../../utils/dbClient';

interface LoginDataRow {
    testName: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
}

const loginRows = DataProvider.readJson(
    path.resolve(process.cwd(), 'testdata/opencart_logindata.json'),
) as LoginDataRow[];

test.beforeEach(async () => {
    await executeQuery('DELETE FROM oc_customer_login');
});

test.setTimeout(120_000);

loginRows.forEach((row, index) => {
    const emailLabel = row.email.trim() || '(blank email)';
    const passwordLabel = row.password.trim() || '(blank password)';

    test(`${row.testName} row ${index + 1}: ${emailLabel} / ${passwordLabel} @master @sanity @regression @datadriven @web`, async ({ homePage, registerPage, loginPage, accountPage }) => {
        await test.step('1) Open the login page', async () => {
            await homePage.openLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Submit the supplied credentials', async () => {
            await loginPage.login(row.email.trim(), row.password.trim());
        });

        await test.step('3) Validate the expected login result', async () => {
            if (row.expected === 'success') {
                if (!(await accountPage.isMyAccountPageExists())) {
                    await homePage.openRegistration();
                    await registerPage.register({
                        firstName: 'Pavan',
                        lastName: 'Customer',
                        email: row.email.trim(),
                        password: row.password.trim(),
                        telephone: '1234567890',
                    });
                    expect(await accountPage.isRegistrationSuccessVisible()).toBeTruthy();
                    await accountPage.continueToAccount();
                    await homePage.logout();
                    await homePage.continueAfterLogout();
                    await homePage.openLogin();
                    await loginPage.login(row.email.trim(), row.password.trim());
                }
                expect(await accountPage.isMyAccountPageExists()).toBeTruthy();
            } else {
                expect(await loginPage.getWarningText()).toContain('Warning:');
                expect(await accountPage.isMyAccountPageExists()).toBeFalsy();
            }
        });
    });
});
