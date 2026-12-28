
import { test, expect } from '@playwright/test';

test.describe('Posts API', () => {

    // 1. Get the first post
    test('GET /posts/1 returns the first post', async ({ request }) => {
        const response = await request.get('/posts/1');

        expect(response.status()).toBe(200);

        const post = await response.json();
        expect(post).toMatchObject({ id: 1, userId: 1 });
        expect(post.title).toBeTruthy();
    });

    // 2. List all posts
    test('GET /posts returns 100 posts', async ({ request }) => {
        const response = await request.get('/posts');

        expect(response.status()).toBe(200);

        const posts = await response.json();

        expect(posts).toHaveLength(100);
    });

    // 3. Filter posts by userId
    test('GET /posts filters by userId', async ({ request }) => {
        const response = await request.get('/posts', {
            params: { userId: 1 }
        });

        expect(response.status()).toBe(200);

        const posts = await response.json();

        expect(posts).toHaveLength(10);
        expect(posts.every((post: { userId: number }) => post.userId === 1)).toBe(true);
    });

    // 4. Create a post
    test('POST /posts creates a post', async ({ request }) => {
        const response = await request.post('/posts', {
            data: {
                title: 'Learning Playwright API',
                body: 'Practicing API testing',
                userId: 1
            }
        });

        expect(response.status()).toBe(201);

        const post = await response.json();

        expect(post.title).toBe('Learning Playwright API');
        expect(post).toHaveProperty('id');
    });

    // 5. Not found
    test('GET /posts/9999 returns 404', async ({ request }) => {
        const response = await request.get('/posts/9999');

        expect(response.status()).toBe(404);
    });

    // 6. Check response headers
    test('GET /posts returns JSON content type', async ({ request }) => {
        const response = await request.get('/posts');

        expect(response.headers()['content-type']).toContain('application/json');
    });

});
