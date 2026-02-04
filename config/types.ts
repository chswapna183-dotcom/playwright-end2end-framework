export type EnvironmentName = 'dev' | 'qa' | 'prod';

export type Credentials = {
  username: string;
  password: string;
};

export type UiConfig = {
  baseUrl: string;
  credentials: Credentials;
};

export type ApiAuthConfig = {
  username: string;
  password: string;
};

export type ApiConfig = {
  baseUrl: string;
  auth: ApiAuthConfig;
};

export type EnvironmentConfig = {
  env: EnvironmentName;
  ui: UiConfig;
  api: ApiConfig;
};

