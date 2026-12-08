import { APIRequestContext, expect } from '@playwright/test';
import type { Product, ProductPage } from './types';

// #region client
export class ApiClient {
  private token?: string;

  constructor(private readonly request: APIRequestContext) {}

  private get auth(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  async login(email: string, password: string): Promise<this> {
    const response = await this.request.post('/api/auth/login', { data: { email, password } });
    await expect(response, `log in as ${email}`).toBeOK();
    this.token = (await response.json()).token;
    return this;
  }

  async products(params: Record<string, string | number> = {}): Promise<ProductPage> {
    const response = await this.request.get('/api/products', { params });
    await expect(response).toBeOK();
    return response.json();
  }

  async productByName(name: string): Promise<Product> {
    const page = await this.products({ search: name, limit: 50 });
    const product = page.items.find((p) => p.name === name);
    if (!product) throw new Error(`No product called "${name}"`);
    return product;
  }

  async createProduct(data: Partial<Product>): Promise<Product> {
    const response = await this.request.post('/api/products', { headers: this.auth, data });
    expect(response.status(), 'create product').toBe(201);
    return response.json();
  }

  async deleteProduct(id: number): Promise<void> {
    const response = await this.request.delete(`/api/products/${id}`, { headers: this.auth });
    expect([204, 404]).toContain(response.status());
  }

  async emptyCart(): Promise<void> {
    const response = await this.request.delete('/api/cart', { headers: this.auth });
    await expect(response, 'empty the cart').toBeOK();
  }

  async addToCart(productId: number, qty = 1) {
    const response = await this.request.post('/api/cart/items', { headers: this.auth, data: { productId, qty } });
    expect(response.status(), `add product ${productId} to the cart`).toBe(201);
    return response.json();
  }

  async order(id: number) {
    const response = await this.request.get(`/api/orders/${id}`, { headers: this.auth });
    await expect(response, `read order ${id}`).toBeOK();
    return response.json();
  }
}
// #endregion
