import { test, expect } from '../../fixtures/api.fixtures';
import { getCurrentUser } from '../../api/dummyJsonApi';

test.describe('API - Authenticated request example', () => {
  test('GET /auth/me returns the current user', async ({ request, authToken }) => {
    const response = await getCurrentUser(request, authToken);
    expect(response.ok()).toBeTruthy();

    const json = (await response.json()) as { id: number; username?: string };
    expect(typeof json.id).toBe('number');
  });
});

