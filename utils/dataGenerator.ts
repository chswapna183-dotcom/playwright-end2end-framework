import crypto from 'node:crypto';

export function randomString(length = 10): string {
  const bytes = crypto.randomBytes(Math.ceil(length / 2));
  return bytes.toString('hex').slice(0, length);
}

export function randomEmail(domain = 'example.com'): string {
  return `user_${randomString(8)}@${domain}`;
}

export function randomInt(minInclusive: number, maxInclusive: number): number {
  const min = Math.ceil(minInclusive);
  const max = Math.floor(maxInclusive);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

