import type { EnvironmentConfig, EnvironmentName } from './types';
import { devConfig } from './dev.config';
import { qaConfig } from './qa.config';
import { prodConfig } from './prod.config';
import { loadEnvFile } from '../utils/env';

export function resolveEnvName(value: string | undefined): EnvironmentName {
  const env = (value ?? 'dev').toLowerCase().trim();
  if (env === 'prod' || env === 'production') return 'prod';
  if (env === 'qa' || env === 'stage' || env === 'staging') return 'qa';
  return 'dev';
}

export function getConfig(): EnvironmentConfig {
  loadEnvFile();
  const envName = resolveEnvName(process.env.TEST_ENV ?? process.env.ENV ?? process.env.NODE_ENV);

  switch (envName) {
    case 'qa':
      return qaConfig;
    case 'prod':
      return prodConfig;
    case 'dev':
    default:
      return devConfig;
  }
}

export const config = getConfig();

export type { EnvironmentConfig, EnvironmentName } from './types';
