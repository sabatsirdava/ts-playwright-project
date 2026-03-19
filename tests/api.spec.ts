import { test, expect } from '../src/fixtures';
import { env } from '../config/env';
import { ApiResponse, ReqresUser, ReqresUserPayload } from '../src/types'; 

const USERS_URL = `${env.apiUrl}/users`;

test.describe('API — Users (reqres.in)', () => {
  
  test('GET /users/2 returns a valid user', async ({ userApi }) => {
    const response: ApiResponse<{ data: ReqresUser }> = await userApi.get(`${USERS_URL}/2`);

    expect(response.status).toBe(200);

    const { data: userData } = response.data;

    expect(userData.id).toBe(2);
    expect(userData.email).toContain('@');
    expect(userData.first_name).toBeTruthy();
    expect(userData.last_name).toBeTruthy();
  });

  test('GET /users/9999 returns 404 for non-existent user', async ({ userApi }) => {
    const response = await userApi.get(`${USERS_URL}/9999`);

    expect(response.status).toBe(404);
  });

  test('POST /users creates a new user and returns 201', async ({ payloadApi }) => {
    const newUserData: ReqresUserPayload = {
      name: 'Jane Doe',
      job: 'QA Engineer',
    };

    const response: ApiResponse<ReqresUserPayload> = await payloadApi.post(USERS_URL, newUserData);

    expect(response.status).toBe(201);

    expect(response.data.name).toBe('Jane Doe');
    expect(response.data.job).toBe('QA Engineer');
  });

  test('PUT /users/2 updates user and returns 200', async ({ payloadApi }) => {
    const updateUserData: ReqresUserPayload = {
      name: 'Jane Doe',
      job: 'Senior QA Engineer',
    };

    const response: ApiResponse<ReqresUserPayload> = await payloadApi.put(`${USERS_URL}/2`, updateUserData);

    expect(response.status).toBe(200);

    expect(response.data.name).toBe('Jane Doe');
    expect(response.data.job).toBe('Senior QA Engineer');
  });

  test('DELETE /users/2 returns 204', async ({ userApi }) => {
    const status = await userApi.delete(`${USERS_URL}/2`);
    expect(status).toBe(204);
  });
});