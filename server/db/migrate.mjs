import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createDatabase } from '../src/db/database.mjs';
import { schemaIdentifier } from '../src/db/namespace.mjs';
import { ConfigurationError, loadConfig } from '../src/config/env.mjs';
import { applyMigrations } from './migrations.mjs';

export async function migrateDatabase(config, { schemaName = 'clubflow' } = {}) {
  // Reject invalid namespaces before opening a database connection.
  schemaIdentifier(schemaName);
  const database = createDatabase(config);
  try {
    return await database.transaction((tx) => applyMigrations(tx, schemaName));
  } finally {
    await database.close();
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  try {
    const result = await migrateDatabase(loadConfig());
    console.log(
      result.applied.length
        ? `Applied migrations: ${result.applied.join(', ')}.`
        : 'Database migrations are already up to date.',
    );
  } catch (error) {
    console.error(
      error instanceof ConfigurationError
        ? error.message
        : 'Migration failed. No seed/reset was run; connection details are not printed.',
    );
    process.exitCode = 1;
  }
}
