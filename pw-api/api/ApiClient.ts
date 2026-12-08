import { APIRequestContext, expect } from '@playwright/test';
import type { Product, ProductPage } from './types';

// #region client
export class ApiClient {
  private token?: string;

  constructor(private request: APIRequestContext) {}

  private get auth(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  async login(email: string, password: string): Promise<void> {
    const response = await this.request.post('/api/auth/login', { data: { email, password } });
    await expect(response, `login as ${email}`).toBeOK();
    this.token = (await response.json()).token;
  }

  async listProducts(params: Record<string, string | number> = {}): Promise<ProductPage> {
    const response = await this.request.get('/api/products', { params });
    await expect(response).toBeOK();
    return response.json();
  }

  async createProduct(data: Partial<Product>): Promise<Product> {
    const response = await this.request.post('/api/products', { headers: this.auth, data });
    expect(response.status(), 'create product').toBe(201);
    return response.json();
  }

  async deleteProduct(id: number): Promise<void> {
    const response = await this.request.delete(`/api/products/${id}`, { headers: this.auth });
    expect([204, 404]).toContain(response.status());        // already gone is fine for clean-up
  }

  async emptyCart(): Promise<void> {
    await this.request.delete('/api/cart', { headers: this.auth });
  }

  async addToCart(productId: number, qty = 1) {
    const response = await this.request.post('/api/cart/items', { headers: this.auth, data: { productId, qty } });
    expect(response.status(), `add product ${productId} to cart`).toBe(201);
    return response.json();
  }

  async placeOrder(payment: 'cod' | 'upi' | 'card' = 'cod') {
    const response = await this.request.post('/api/orders', {
      headers: this.auth,
      data: {
        payment,
        address: { fullName: 'Test Customer', line1: 'Park Lane 7', city: 'Hyderabad', pincode: '500001', phone: '9000000003' },
      },
    });
    expect(response.status(), 'place order').toBe(201);
    return response.json();
  }
}
// #endregion
