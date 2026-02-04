import { test as base, expect } from '@playwright/test';
import { config, type EnvironmentConfig } from '../config';
import { login, type DummyJsonLoginResponse } from '../api/dummyJsonApi';

type ApiFixtures = {
  env: EnvironmentConfig;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  env: async ({}, use) => {
    await use(config);
  },
  authToken: async ({ request, env }, use) => {
    const response = await login(request, env.api.auth);
    expect(response.ok()).toBeTruthy();

    const json = (await response.json()) as DummyJsonLoginResponse;
    expect(typeof json.token).toBe('string');
    expect(json.token.length).toBeGreaterThan(0);

    await use(json.token);
  },
});

export { expect };

