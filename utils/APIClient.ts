import { APIRequestContext, expect } from '@playwright/test';

// Defines the JSON fields required when creating an order record.
export interface OrderRecordInput {
  title: string;
  body: string;
  userId: number;
}

// Provides reusable API helpers for order-record test requests.
export class ApiClient {
  private readonly request: APIRequestContext;
  private readonly baseUrl: string;

  // Uses Playwright's request context and allows tests to override the API host.
  constructor(request: APIRequestContext, baseUrl = 'https://jsonplaceholder.typicode.com') {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  // Creates a post-shaped order record and verifies the required success response.
  async createOrderRecord(payload: OrderRecordInput): Promise<OrderRecordInput & { id: number }> {
    const response = await this.request.post(`${this.baseUrl}/posts`, {
      data: payload,
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
    });
    // Creating a record on JSONPlaceholder is expected to return HTTP 201.
    expect(response.status()).toBe(201);
    const body = await response.json();
    // The generated record ID is required to confirm that creation succeeded.
    expect(body).toHaveProperty('id');
    return body as OrderRecordInput & { id: number };
  }

  // Retrieves a record by ID and returns the raw Playwright API response.
  async getOrderRecord(id: number) {
    return this.request.get(`${this.baseUrl}/posts/${id}`);
  }
}