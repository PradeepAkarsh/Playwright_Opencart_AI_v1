import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const CART_ID = Number(process.env.CART_ID ?? 1);
const USER_ID = Number(process.env.USER_ID ?? 1);
const LIMIT = Number(process.env.LIMIT ?? 3);
const START_DATE = process.env.START_DATE || '2019-12-10';
const END_DATE = process.env.END_DATE || '2020-10-10';

 test.describe('FakeStore Carts API Tests', () => {
    test('GET - All carts @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const cart = await response.json();
        expect(cart.id).toBe(CART_ID);
    });

    test('GET - Carts by date range @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        for (const cart of body) {
            expect(new Date(cart.date).getTime()).toBeGreaterThanOrEqual(new Date(START_DATE).getTime());
            expect(new Date(cart.date).getTime()).toBeLessThanOrEqual(new Date(`${END_DATE}T23:59:59Z`).getTime());
        }
    });

    test('GET - User cart @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        for (const cart of body) {
            expect(cart.userId).toBe(USER_ID);
        }
    });

    test('GET - Carts with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body).toHaveLength(LIMIT);
    });

    test('GET - Carts sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((cart: { id: number }) => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Carts sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((cart: { id: number }) => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('POST - Create cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status()).toBe(201);
        const cart = await response.json();
        expect(cart.id).toBeTruthy();
        expect(cart.userId).toBe(payload.userId);
        expect(cart.products).toBeTruthy();
    });

    test('PUT - Update cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        payload.products[0].quantity = 7;
        const route = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${route}`, { data: payload });
        expect(response.status()).toBe(200);
        const cart = await response.json();
        expect(cart.id).toBe(CART_ID);
        expect(cart.userId).toBe(payload.userId);
        expect(cart.products[0].quantity).toBe(7);
    });

    test('DELETE - Cart @master @regression @api', async ({ request }) => {
        const route = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        expect(await response.json()).toBeTruthy();
    });
});
