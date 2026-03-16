import { APIRequestContext, APIResponse } from '@playwright/test';
import { ApiResponse } from '../types';

export class ApiHelper<T> {
  private readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  private async parseJsonResponse(response: APIResponse, url: string): Promise<T> {
    const contentType = response.headers()['content-type'] ?? '';
    const text = await response.text();

    if (text.trim().length === 0) {
      return {} as T;
    }

    if (!contentType.includes('application/json')) {
      throw new Error(`Expected JSON response from ${url} but got '${contentType}': ${text}`);
    }

    try {
      return JSON.parse(text) as T;
    } catch (error) {
      throw new Error(`Invalid JSON from ${url}: ${error instanceof Error ? error.message : String(error)}\n${text}`);
    }
  }

  async get(url: string): Promise<ApiResponse<T>> {
    const response = await this.request.get(url);
    const data = await this.parseJsonResponse(response, url);
    return { data, status: response.status() };
  }

  async post(url: string, payload: Partial<T>): Promise<ApiResponse<T>> {
    const response = await this.request.post(url, { data: payload });
    const data = await this.parseJsonResponse(response, url);
    return { data, status: response.status() };
  }

  async put(url: string, payload: Partial<T>): Promise<ApiResponse<T>> {
    const response = await this.request.put(url, { data: payload });
    const data = await this.parseJsonResponse(response, url);
    return { data, status: response.status() };
  }

  async delete(url: string): Promise<number> {
    const response = await this.request.delete(url);
    return response.status();
  }
}
