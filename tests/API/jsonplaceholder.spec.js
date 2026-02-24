import { test, expect } from '@playwright/test';

test.describe('API tests (Playwright request)', () => {
  test('GET /posts/1 returns expected shape', async ({ request }) => {
    const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(res.ok()).toBeTruthy();

    const body = await res.json();
    expect(body).toEqual(
      expect.objectContaining({
        id: 1,
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      })
    );
  });

  test('POST /posts creates resource (mock API)', async ({ request }) => {
    const payload = { title: 'foo', body: 'bar', userId: 1 };

    const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: payload,
    });
    expect(res.ok()).toBeTruthy();

    const body = await res.json();
    expect(body).toEqual(expect.objectContaining(payload));
  });
});