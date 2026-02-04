import type { EnvironmentConfig } from './types';

export const prodConfig: EnvironmentConfig = {
  env: 'prod',
  ui: {
    baseUrl: 'https://www.saucedemo.com',
    credentials: {
      username: 'standard_user',
      password: 'secret_sauce',
    },
  },
  api: {
    baseUrl: 'https://dummyjson.com',
    auth: {
      username: 'kminchelle',
      password: '0lelplR',
    },
  },
};

