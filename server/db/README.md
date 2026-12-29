# ClubFlow database changes and development seed

December 15, 2026. PostgreSQL 17 remains the database. Separate commands handle schema changes and sample data while preserving existing paths, SQL and fixture files.

```text
server/db/
├── migrations/
│   ├── 001-foundation.sql
│   ├── 002-campaign-order.sql
│   ├── 003-campaign-history.sql
│   └── 004-campaign-cancellation.sql
├── migrations.mjs      # Ordered registry and version-aware application in a caller-owned transaction
├── migrate.mjs         # Explicit schema-only command
├── seed.mjs            # Explicit destructive development reset with synthetic records/files
└── synthetic-pdf.mjs
```

## Campaign history migration

Run `npm --prefix server run migrate` before serving the new endpoints. Migration 003 adds nullable archival time and a snapshot of the club name on campaigns. It preserves current data. After publishing results, the Executive closes the campaign and can start the next draft separately. Migration 004 adds a cancellation flag and permits closed drafts in history. Existing campaigns default to not cancelled. No seed or reset is needed.

## Upgrade schema without resetting application data

Configure the existing five variables in your private `server/.env`, following BACKEND/HARNESS. The shared config loader is still the only environment reader. Create/select your intended PostgreSQL database first; migrations create the ClubFlow schema, not the database or its owner.

From the repository root:

```sh
npm run db:migrate
```

Equivalent server command: `npm --prefix server run migrate`.

The command applies missing registered SQL versions to the `clubflow` schema and records each in `clubflow.schema_migrations`. It does not seed users/campaigns/applications, generate PDFs, touch upload directories, or truncate tables. An empty migrated schema has no login accounts until explicitly seeded or populated through a separately authorized setup. Normal server startup performs neither migration nor seed.

Application data is preserved by the current two migrations. Always review a future migration's SQL: schema migration is not a guarantee that every future author-written SQL operation is non-destructive.

## Development seed/reset

On a verified disposable database only:

```sh
npm run db:seed
```

Equivalent server command: `npm --prefix server run seed`.

This retains the existing reset behavior: five synthetic accounts, three separate A01–A03 applications, complete setup and three synthetic CVs. It applies pending migrations, then resets only the existing allowlisted application tables and owned file directory. Password hashing, byte-valid PDFs, staging/backup restoration and database transaction boundaries remain in JavaScript; a raw SQL seed would not replace these responsibilities.

Both commands use the same version registry and original advisory lock, preventing migration/seed work from interleaving in the same namespace. Seed still applies migration and fixture writes within its original transaction. The standalone migration command commits schema work only and rolls back on failure.

## Adding the next migration

1. Decide the schema/data transformation; coordinate it with the schema owner. If an API contract must change, follow the existing contract/checkpoint rules first.
2. Add the next numbered SQL file under `migrations/` and append its stable version/file entry in `migrations.mjs`.
3. Keep already-applied SQL files and version names intact. Change table/column constraints, indexes, views or database functions/procedures through a new migration when needed. No new SQL migration is required for the December 15 organization changes.
4. Test a fresh schema, an existing schema with data, a repeated run and failure rollback on disposable namespaces. Update the seed only if fixtures actually need a change.

The runner is transactional; do not add `BEGIN`/`COMMIT` or commands that PostgreSQL forbids inside a transaction without first designing a separate supported execution strategy. Existing SQL remains byte-preserved. There is no ORM, SQL Server dependency, automatic startup reset or new environment variable.

## Verification

`migration-review.test.mjs` checks fresh/upgrade/idempotence/preservation/rollback/concurrency/namespace validation against randomized `cf_seed_<uuid>` schemas. It does not migrate the ordinary `clubflow` schema. The original server tests remain unchanged; current outputs and limitations are in the [PA6 checks](../../checks/pa6/).
