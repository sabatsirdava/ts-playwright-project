import { test, expect } from '../src/fixtures';
import { env } from '../config/env';

const USERS_URL = `${env.apiUrl}/users`;

test.describe('API — Users (reqres.in)', () => {
  test('GET /users/2 returns a valid user', async ({ userApi }) => {
    const { data, status } = await userApi.get(`${USERS_URL}/2`);

    expect(status).toBe(200);

    const user = data.data;

    expect(user.id).toBe(2);
    expect(user.email).toContain('@');
    expect(user.first_name).toBeTruthy();
    expect(user.last_name).toBeTruthy();
  });

  test('GET /users/9999 returns 404 for non-existent user', async ({ userApi }) => {
    const { status } = await userApi.get(`${USERS_URL}/9999`);

    expect(status).toBe(404);
  });

  test('POST /users creates a new user and returns 201', async ({ payloadApi }) => {
    const { data, status } = await payloadApi.post(USERS_URL, {
      name: 'Jane Doe',
      job: 'QA Engineer',
    });

    expect(status).toBe(201);

    const { name, job } = data as { name: string; job: string };
    expect(name).toBe('Jane Doe');
    expect(job).toBe('QA Engineer');
  });

  test('PUT /users/2 updates user and returns 200', async ({ payloadApi }) => {
    const { data, status } = await payloadApi.put(`${USERS_URL}/2`, {
      name: 'Jane Doe',
      job: 'Senior QA Engineer',
    });

    expect(status).toBe(200);

    const { name, job } = data as { name: string; job: string };
    expect(name).toBe('Jane Doe');
    expect(job).toBe('Senior QA Engineer');
  });

  test('DELETE /users/2 returns 204', async ({ userApi }) => {
    const status = await userApi.delete(`${USERS_URL}/2`);

    expect(status).toBe(204);
  });
});
