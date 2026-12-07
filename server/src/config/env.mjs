import path from 'node:path';
import { fileURLToPath } from 'node:url';

const serverRoot = fileURLToPath(new URL('../../', import.meta.url));
const sourceRoot = path.join(serverRoot, 'src');

export class ConfigurationError extends Error {
  constructor(message) {
    super('Configuration error: ' + message);
    this.name = 'ConfigurationError';
  }
}

function required(env, name) {
  const value = env[name];
  if (typeof value !== 'string' || !value.trim()) {
    throw new ConfigurationError(name + ' is required.');
  }
  return value;
}

// This is the only module that reads environment variables.
// Explicit input lets tests validate configuration without changing process.env.
export function loadConfig(env = process.env) {
  const jwtSecret = required(env, 'JWT_SECRET');
  const databaseUrl = required(env, 'DATABASE_URL');
  let database;
  try {
    database = new URL(databaseUrl);
  } catch {
    throw new ConfigurationError('DATABASE_URL must be a PostgreSQL connection URL.');
  }
  if (
    !['postgres:', 'postgresql:'].includes(database.protocol) ||
    !database.hostname ||
    database.pathname.length < 2
  ) {
    throw new ConfigurationError('DATABASE_URL must identify a PostgreSQL database.');
  }

  const rawPort = env.PORT ?? '3001';
  if (
    typeof rawPort !== 'string' ||
    !/^\d+$/.test(rawPort) ||
    Number(rawPort) < 1 ||
    Number(rawPort) > 65535
  ) {
    throw new ConfigurationError('PORT must be an integer between 1 and 65535.');
  }

  const appToday = required(env, 'APP_TODAY');
  if (
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(appToday) ||
    !Number.isFinite(Date.parse(appToday))
  ) {
    throw new ConfigurationError('APP_TODAY must be an ISO timestamp with an explicit offset.');
  }

  const uploadDir = path.resolve(serverRoot, required(env, 'UPLOAD_DIR'));
  const relativeToSource = path.relative(sourceRoot, uploadDir);
  if (
    relativeToSource === '' ||
    (!path.isAbsolute(relativeToSource) &&
      relativeToSource !== '..' &&
      !relativeToSource.startsWith('..' + path.sep))
  ) {
    throw new ConfigurationError('UPLOAD_DIR must be outside server/src.');
  }

  return Object.freeze({
    port: Number(rawPort),
    databaseUrl,
    jwtSecret,
    appToday,
    uploadDir,
  });
}
