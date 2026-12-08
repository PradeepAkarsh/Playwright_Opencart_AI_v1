import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
const USER_ID = Number(process.env.USER_ID ?? 1);
const LIMIT = Number(process.env.LIMIT ?? 3);

 test.describe('FakeStore Users API Tests', () => {
    test('GET - All users @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body.length).toBeGreaterThan(0);
    });

    test('GET - User by ID @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const user = await response.json();
        expect(user.id).toBe(USER_ID);
        expect(typeof user.username).toBe('string');
        expect(typeof user.email).toBe('string');
    });

    test('GET - Users with limit @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(Array.isArray(body)).toBeTruthy();
        expect(body).toHaveLength(LIMIT);
    });

    test('GET - Users sorted ascending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((user: { id: number }) => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('GET - Users sorted descending @master @sanity @api', async ({ request }) => {
        const route = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        const ids = body.map((user: { id: number }) => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('POST - Create user @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status()).toBe(201);
        const user = await response.json();
        expect(user.id).toBeTruthy();
    });

    test.describe.serial('Remaining user CRUD tests', () => {
        test('PUT - Update user @master @regression @api', async ({ request }) => {
            const payload = RandomDataUtil.generateUserUpdatePayload();
            const route = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
            const response = await request.put(`${BASE_URL}${route}`, { data: payload });
            expect(response.status()).toBe(200);
            const user = await response.json();
            expect(user.username).toBe(payload.username);
        });

        test('DELETE - User @master @regression @api', async ({ request }) => {
            const route = Routes.DELETE_USER.replace('{id}', String(USER_ID));
            const response = await request.delete(`${BASE_URL}${route}`);
            expect(response.status()).toBe(200);
            const body = await response.json();
            expect(body).toBeTruthy();
        });
    });
});
