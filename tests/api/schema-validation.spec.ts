import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import Ajv from 'ajv';
import path from 'path';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const ajv = new Ajv({ allErrors: true });

 test.describe('FakeStore JSON Schema Validation', () => {
    test('Product response matches schema @master @sanity @regression @api', async ({ request }) => {
        const id = Number(process.env.PRODUCT_ID ?? 1);
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(id));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const schema = DataProvider.readJson(path.resolve(process.cwd(), 'api/schemas/product_api_schema.json'));
        const validate = ajv.compile(schema);
        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });

    test('User response matches schema @master @sanity @regression @api', async ({ request }) => {
        const id = Number(process.env.USER_ID ?? 1);
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(id));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const schema = DataProvider.readJson(path.resolve(process.cwd(), 'api/schemas/user_api_schema.json'));
        const validate = ajv.compile(schema);
        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });

    test('Cart response matches schema @master @sanity @regression @api', async ({ request }) => {
        const id = Number(process.env.CART_ID ?? 1);
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(id));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const schema = DataProvider.readJson(path.resolve(process.cwd(), 'api/schemas/cart_api_schema.json'));
        const validate = ajv.compile(schema);
        expect(validate(body), JSON.stringify(validate.errors)).toBeTruthy();
    });
});
