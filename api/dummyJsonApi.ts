import type { APIRequestContext } from '@playwright/test';

export type DummyJsonLoginResponse = {
  token: string;
};

export async function getProduct(request: APIRequestContext, productId: number) {
  return request.get(`/products/${productId}`);
}

export async function addProduct(
  request: APIRequestContext,
  payload: { title: string; description?: string; price?: number },
) {
  return request.post('/products/add', { data: payload });
}

export async function login(request: APIRequestContext, creds: { username: string; password: string }) {
  return request.post('/auth/login', { data: creds });
}

export async function getCurrentUser(request: APIRequestContext, token: string) {
  return request.get('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

