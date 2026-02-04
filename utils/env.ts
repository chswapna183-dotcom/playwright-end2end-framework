import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

export function loadEnvFile(): void {
  const envFile = process.env.ENV_FILE ?? '.env';
  const resolved = path.isAbsolute(envFile) ? envFile : path.resolve(process.cwd(), envFile);
  if (!fs.existsSync(resolved)) return;
  dotenv.config({ path: resolved });
}

