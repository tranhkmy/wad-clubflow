import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);
const options = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 };

export async function hashPassword(password) {
  const salt = randomBytes(16);
  const derived = await scrypt(password, salt, 64, options);
  return ['scrypt', '16384', '8', '1', salt.toString('hex'), derived.toString('hex'), 'v1'].join(
    '$',
  );
}

export async function verifyPassword(password, stored) {
  if (typeof password !== 'string' || typeof stored !== 'string') return false;
  const parts = stored.split('$');
  if (
    parts.length !== 7 ||
    parts.slice(0, 4).join('$') !== 'scrypt$16384$8$1' ||
    parts[6] !== 'v1' ||
    !/^[a-f0-9]{32}$/.test(parts[4]) ||
    !/^[a-f0-9]{128}$/.test(parts[5])
  )
    return false;
  const actual = await scrypt(password, Buffer.from(parts[4], 'hex'), 64, options);
  return timingSafeEqual(actual, Buffer.from(parts[5], 'hex'));
}
