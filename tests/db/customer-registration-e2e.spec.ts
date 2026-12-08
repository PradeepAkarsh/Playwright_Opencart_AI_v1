/**
 * Test Case: OpenCart UI + Admin + MySQL End-to-End Customer Registration Validation
 *
 * Tags: @master @end-to-end @db @regression
 *
 * Steps:
 * 1) Register a unique customer through the frontend
 * 2) Verify the customer in the OpenCart Admin Portal
 * 3) Verify the customer record in the MySQL oc_customer table
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

const ADMIN_URL = process.env.ADMIN_URL || 'http://localhost/opencart/upload/admin/index.php';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin';

test.describe('OpenCart Customer Registration - UI + Admin + DB Validation', () => {
    test('Register customer, verify in admin portal and MySQL @master @end-to-end @db @regression', async ({
        page,
        homePage,
        registerPage,
        successPage,
        adminLoginPage,
        adminCustomersPage,
        adminCustomerEditPage,
    }) => {
        const customer = RandomDataUtil.generateOpenCartCustomer();

        await test.step('1) Register a new customer through the frontend', async () => {
            await homePage.openRegistration();
            expect(await registerPage.isRegisterPageExists(), 'Register Account page should be displayed').toBeTruthy();

            await registerPage.register(customer);

            expect(await successPage.isSuccessPageExists(), 'Account created success page should be displayed').toBeTruthy();
            expect(await successPage.getSuccessHeadingText()).toContain('Your Account Has Been Created!');
        });

        await test.step('2) Verify the customer in the Admin Portal', async () => {
            await page.goto(ADMIN_URL);

            expect(await adminLoginPage.isAdminLoginPageExists(), 'Admin login page should be displayed').toBeTruthy();
            await adminLoginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
            await page.waitForURL(/route=common\/dashboard/);

            await adminCustomersPage.dismissSecurityModal();
            await adminCustomersPage.clickCustomersMenu();
            await adminCustomersPage.clickCustomersSubmenu();
            await page.waitForURL(/route=customer\/customer/);

            expect(await adminCustomersPage.isCustomersPageExists(), 'Admin Customers list page should be displayed').toBeTruthy();
            await adminCustomersPage.searchCustomerByEmail(customer.email);

            expect(
                await adminCustomersPage.isCustomerRowExists(customer.email),
                `Customer with email ${customer.email} should appear in the admin customer list`,
            ).toBeTruthy();

            await adminCustomersPage.clickEditCustomer(customer.email);

            expect(await adminCustomerEditPage.isEditCustomerPageExists(), 'Edit Customer page should be displayed').toBeTruthy();
            expect(await adminCustomerEditPage.getFirstNameValue(), 'First name should match').toBe(customer.firstName);
            expect(await adminCustomerEditPage.getLastNameValue(), 'Last name should match').toBe(customer.lastName);
            expect(await adminCustomerEditPage.getEmailValue(), 'Email should match').toBe(customer.email);
            expect(await adminCustomerEditPage.getStatusValue(), 'Customer status should be enabled (1)').toBe('1');
        });

        await test.step('3) Verify the customer in the MySQL oc_customer table', async () => {
            const rows = await executeQuery(
                'SELECT customer_id, firstname, lastname, email, status, date_added FROM oc_customer WHERE email = ?',
                [customer.email],
            ) as Array<{ firstname: string; lastname: string; email: string; status: number; date_added: Date | string }>;

            expect(rows.length, `Exactly one customer record should exist for email ${customer.email}`).toBe(1);

            const dbCustomer = rows[0];
            expect(dbCustomer.firstname, 'DB firstname should match generated first name').toBe(customer.firstName);
            expect(dbCustomer.lastname, 'DB lastname should match generated last name').toBe(customer.lastName);
            expect(dbCustomer.email, 'DB email should match generated email').toBe(customer.email);
            expect(dbCustomer.status, 'DB status should be 1 (enabled)').toBe(1);
            expect(dbCustomer.date_added, 'DB date_added should exist').toBeTruthy();
        });

        console.log('✅ Customer registration validated across UI, Admin and MySQL successfully!');
    });
});
