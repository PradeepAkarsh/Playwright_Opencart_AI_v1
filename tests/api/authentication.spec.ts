import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

 test.describe('FakeStore Authentication API Tests', () => {
    test('Successful login @master @sanity @regression @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: 'mor_2314',
                password: '83r5^_',
            },
        });

        expect(response.status(), 'Successful login should return 201').toBe(201);
        const body = await response.json();
        expect(typeof body.token).toBe('string');
        expect(body.token.length).toBeGreaterThan(0);
    });

    test('Invalid login @master @sanity @regression @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: 'invalid-user',
                password: 'invalid-password',
            },
        });

        expect(response.status(), 'Invalid login should return 401').toBe(401);
        const body = await response.text();
        expect(body).toContain('username or password is incorrect');
    });
});
