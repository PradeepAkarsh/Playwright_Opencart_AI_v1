import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const USER_ID = Number(process.env.USER_ID ?? 1);
const CART_ID = Number(process.env.CART_ID ?? 1);

 test.describe.serial('FakeStore API CRUD Workflows', () => {
    test('Product CRUD workflow @master @sanity @regression @end-to-end @api', async ({ request }) => {
        const createdPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(created.id).toBeTruthy();

        const updatedPayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateRoute = Routes.UPDATE_PRODUCT.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatedPayload });
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.title).toBe(updatedPayload.title);

        const deleteRoute = Routes.DELETE_PRODUCT.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test('User CRUD workflow @master @sanity @regression @end-to-end @api', async ({ request }) => {
        const createdPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(created.id).toBeTruthy();

        const updatedPayload = RandomDataUtil.generateUserUpdatePayload();
        const updateRoute = Routes.UPDATE_USER.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatedPayload });
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.username).toBe(updatedPayload.username);

        const deleteRoute = Routes.DELETE_USER.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });

    test('Cart CRUD workflow @master @sanity @regression @end-to-end @api', async ({ request }) => {
        const createdPayload = RandomDataUtil.generateCartPayload(USER_ID);
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(created.id).toBeTruthy();
        expect(created.userId).toBe(USER_ID);

        const updatedPayload = RandomDataUtil.generateCartPayload(USER_ID);
        updatedPayload.products[0].quantity = 9;
        const updateRoute = Routes.UPDATE_CART.replace('{id}', String(created.id));
        const updateResponse = await request.put(`${BASE_URL}${updateRoute}`, { data: updatedPayload });
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.products[0].quantity).toBe(9);

        const deleteRoute = Routes.DELETE_CART.replace('{id}', String(created.id));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteRoute}`);
        expect(deleteResponse.status()).toBe(200);
    });
});
