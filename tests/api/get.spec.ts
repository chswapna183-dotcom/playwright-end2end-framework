import { test, expect } from '../../fixtures/api.fixtures';
import { getProduct } from '../../api/dummyJsonApi';
import { apiTestData } from '../../test-data/apiTestData';

test.describe('API - GET example', () => {
  test('GET /products/:id returns product details', async ({ request }) => {
    const response = await getProduct(request, apiTestData.productId);
    expect(response.ok()).toBeTruthy();

    const json = (await response.json()) as { id: number; title: string };
    expect(json.id).toBe(apiTestData.productId);
    expect(typeof json.title).toBe('string');
  });
});

