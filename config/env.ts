export interface EnvConfig {
  readonly baseUrl: string;
  readonly apiUrl: string;
  readonly timeout: number;
  readonly reqresApiKey: string;
}

const defaultApiKey = process.env.REQRES_API_KEY ?? 'reqres_299b85667f5747f19e7369b93347d8cb';

export const env: EnvConfig = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  apiUrl: process.env.API_URL ?? 'https://reqres.in/api',
  timeout: Number(process.env.TIMEOUT_MS ?? 30_000),
  reqresApiKey: defaultApiKey,
};
