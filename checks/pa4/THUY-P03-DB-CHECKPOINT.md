# P03 database helper — test checkpoint

Date: December 6, 2026 (Asia/Saigon).

The user requested completion of the remaining shared foundation. The invoked foundation prompt still requires an explicit test commit before implementing each coherent unit. No additional commit or push was authorized by the completion request.

## Prepared unit

Test-only file for the next commit: **server/test/database.test.mjs**.

Proposed production interface, not implemented:
- createDatabase(config, {max}) in server/src/db/database.mjs.
- query(text, values), transaction(async transaction => value), and close().
- Transaction callbacks receive query(text, values) on the same client. Success commits; failure rolls back; either path releases the client.
- DATABASE_URL is the sole locator. The injected max=1 lets the test demonstrate that a failed transaction releases the only pool connection.

Tests first verify real PostgreSQL 17 access independently through pg. Then they require the proposed helper and create a random, allowlisted, harness-owned schema. They do not reset either local database or touch unrelated tables. The finalizer drops only that generated schema and closes HTTP/pool resources.

Three original assertions:
1. S1 DB helper preserves bound HTTP input including injection strings without changing tables
2. S1 transaction helper commits successful writes and rolls back failed writes
3. S1 SQL refusal rolls back and releases the sole connection for a subsequent permitted HTTP request

The injected HTTP echo route is test-only and includes permitted successful requests alongside hostile strings. This does not claim that the future login or domain queries are secured.

## Actual result

Command from server/:

```sh
node --env-file=.env.test --test test/database.test.mjs
```

Exit 1: three hook failures because src/db/database.mjs does not exist. The preceding live PostgreSQL version/connection probe succeeded. No test schema or data was created because the missing import stopped setup before schema creation. Evidence: [raw setup output](thuy-p03-db-test-setup.txt).

This is a bootstrap failure, **not meaningful S1 security RED**. No vulnerability was introduced or invented.

The already-approved pg dependency was installed at exact version 8.23.1 with --ignore-scripts after checking npm registry version/engine metadata. Package/lockfile changes belong to the later implementation group, not this test-only commit. Express remains pinned at 5.3.0.

## Stop and next action

Obtain authorization to commit only server/test/database.test.mjs. After that real checkpoint, implement the reviewed DB interface against these unchanged tests, run the HTTP regression plus the new DB tests and show GREEN evidence. Schema/seed and authentication will have their own subsequent checkpoints. The earlier HTTP implementation is still uncommitted. No login, schema, seed or future domain endpoint has been added.

The user excluded this exchange from brief.md/AI-LOG.md, so neither document is changed here.
