export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'silent';

const levelOrder: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
  silent: 50,
};

function resolveLogLevel(): LogLevel {
  const raw = (process.env.LOG_LEVEL ?? 'info').toLowerCase().trim();
  if (raw === 'debug' || raw === 'info' || raw === 'warn' || raw === 'error' || raw === 'silent') return raw;
  return 'info';
}

function shouldLog(level: LogLevel): boolean {
  return levelOrder[level] >= levelOrder[resolveLogLevel()];
}

function stamp(): string {
  return new Date().toISOString();
}

function log(level: Exclude<LogLevel, 'silent'>, message: string, meta?: Record<string, unknown>): void {
  if (!shouldLog(level)) return;
  const prefix = `[${stamp()}] [${level.toUpperCase()}]`;
  if (meta && Object.keys(meta).length > 0) {
    // eslint-disable-next-line no-console
    console.log(prefix, message, meta);
    return;
  }
  // eslint-disable-next-line no-console
  console.log(prefix, message);
}

export const logger = {
  debug: (message: string, meta?: Record<string, unknown>) => log('debug', message, meta),
  info: (message: string, meta?: Record<string, unknown>) => log('info', message, meta),
  warn: (message: string, meta?: Record<string, unknown>) => log('warn', message, meta),
  error: (message: string, meta?: Record<string, unknown>) => log('error', message, meta),
};

