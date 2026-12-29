import { readFile } from 'node:fs/promises';
import { schemaIdentifier } from '../src/db/namespace.mjs';

// Keep published SQL/version names stable. Startup does not call this module.
const migrations = [
  ['001-foundation', new URL('./migrations/001-foundation.sql', import.meta.url)],
  ['002-campaign-order', new URL('./migrations/002-campaign-order.sql', import.meta.url)],
  ['003-campaign-history', new URL('./migrations/003-campaign-history.sql', import.meta.url)],
  [
    '004-campaign-cancellation',
    new URL('./migrations/004-campaign-cancellation.sql', import.meta.url),
  ],
];

// The caller owns the transaction. Seed keeps migrations and fixture writes atomic.
export async function applyMigrations(tx, schemaName = 'clubflow') {
  const schema = schemaIdentifier(schemaName);
  // Share the original seed lock so explicit migrate and seed cannot interleave.
  await tx.query('SELECT pg_advisory_xact_lock(hashtext($1))', ['clubflow-seed:' + schemaName]);
  await tx.query('CREATE SCHEMA IF NOT EXISTS ' + schema);
  await tx.query('SET LOCAL search_path TO ' + schema);
  await tx.query(
    'CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())',
  );
  const applied = [];
  for (const [version, file] of migrations) {
    const existing = await tx.query('SELECT version FROM schema_migrations WHERE version=$1', [
      version,
    ]);
    if (existing.rows.length) continue;
    await tx.query(await readFile(file, 'utf8'));
    await tx.query('INSERT INTO schema_migrations (version) VALUES ($1)', [version]);
    applied.push(version);
  }
  return { schemaName, applied };
}
