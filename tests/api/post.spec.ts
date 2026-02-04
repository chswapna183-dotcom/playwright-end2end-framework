import { test, expect } from '../../fixtures/api.fixtures';
import { addProduct } from '../../api/dummyJsonApi';
import { apiTestData } from '../../test-data/apiTestData';

test.describe('API - POST example', () => {
  test('POST /products/add creates a product', async ({ request }) => {
    const response = await addProduct(request, apiTestData.newProduct);
    expect(response.ok()).toBeTruthy();

    const json = (await response.json()) as { id: number; title: string };
    expect(typeof json.id).toBe('number');
    expect(json.title).toBe(apiTestData.newProduct.title);
  });
});

