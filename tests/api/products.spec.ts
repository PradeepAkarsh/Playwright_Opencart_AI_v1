import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const PRODUCT_ID = Number(process.env.PRODUCT_ID ?? 1);
const LIMIT = Number(process.env.LIMIT ?? 3);

 test.describe('FakeStore Products API Tests', () => {
    test('GET - All products @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
        for (const product of body) {
            expect(typeof product.id).toBe('number');
            expect(typeof product.title).toBe('string');
            expect(typeof product.price).toBe('number');
            expect(typeof product.category).toBe('string');
            expect(typeof product.image).toBe('string');
        }
    });

    test('GET - Product by ID @master @sanity @regression @api', async ({ request }) => {
        const route = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const product = await response.json();
        expect(product.id).toBe(PRODUCT_ID);
        expect(typeof product.title).toBe('string');
        expect(typeof product.price).toBe('number');
        expect(typeof product.category).toBe('string');
        expect(typeof product.image).toBe('string');
    });

    test('GET - Products with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body).toHaveLength(LIMIT);
    });

    test('GET - Products sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((product: { id: number }) => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Products sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((product: { id: number }) => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('GET - All product categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    });

    test('GET - Products by category @master @sanity @api', async ({ request }) => {
        const category = 'electronics';
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
        for (const product of body) {
            expect(product.category).toBe(category);
        }
    });

    test.describe.serial('Product CRUD Workflow', () => {
        test('POST - Create product @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateProductPayload();
            const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
            expect(response.status()).toBe(201);
            const product = await response.json();
            expect(product.id).toBeTruthy();
            expect(product.title).toBe(payload.title);
            expect(product.price).toBe(payload.price);
        });

        test('PUT - Update product @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUpdatedProductPayload();
            const route = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
            const response = await request.put(`${BASE_URL}${route}`, { data: payload });
            expect(response.status()).toBe(200);
            const product = await response.json();
            expect(product.id).toBe(PRODUCT_ID);
            expect(product.title).toBe(payload.title);
            expect(product.price).toBe(payload.price);
        });

        test('DELETE - Product @master @regression @api', async ({ request }) => {
            const route = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
            const response = await request.delete(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);
            const body = await response.json();
            expect(body).toBeTruthy();
        });
    });
});
