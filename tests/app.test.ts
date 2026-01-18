import request from 'supertest';
import app from '../src/app';

describe('App & Auth Integration Tests', () => {
    it('GET / should return welcome message', async () => {
        const res = await request(app).get('/');
        expect(res.status).toBe(200);
        expect(res.text).toContain('NGO Core');
    });

    it('POST /api/auth/register should create a user', async () => {
        const email = `test.jest.${Date.now()}@example.com`;
        const res = await request(app).post('/api/auth/register').send({
            email,
            password: 'password123',
            firstName: 'Jest',
            lastName: 'Tester',
            role: 'USER'
        });

        // Check status
        expect(res.status).toBe(201);
        // Check structure
        expect(res.body).toHaveProperty('id');
        expect(res.body.email).toBe(email);
        expect(res.body.profile).toBeDefined();
        expect(res.body.profile.firstName).toBe('Jest');
    });
});
