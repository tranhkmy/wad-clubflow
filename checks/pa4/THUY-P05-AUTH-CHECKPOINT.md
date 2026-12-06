# P04 schema/seed GREEN; P05 authentication test checkpoint

Date: December 6, 2026 (Asia/Saigon).

## Reviewed P04 history

User approval authorized the test-only commit **be3f170**, containing server/test/seed.test.mjs alone. Existing ee2709e and 597d2cd test assertions remain unchanged. No implementation, credentials, upload, archive or documentation was included. No push was performed.

P04 implementation files remain uncommitted:
- server/db/migrations/001-foundation.sql
- server/db/seed.mjs
- server/db/synthetic-pdf.mjs
- server/src/shared/passwords.mjs
- server/package.json seed command (package/lockfile also contain earlier approved dependencies)

Migration creates the campaign-linked model, composite foreign keys, unique application and assessment/publication constraints, one-current-campaign index, workflow clock and ID counters. Draft fields may be incomplete and draft assignments may overlap. Schema enforcement is supporting evidence, not a replacement for later R1–R8 route/role checks.

seedDatabase(config, {schemaName='clubflow'}) applies migration 001 inside a transaction, serializes reseeds by schema with an advisory transaction lock, resets only the explicitly named application tables, and reproduces the canonical five accounts/A01–A03. Test schema overrides accept only generated cf_seed_/cf_auth_ names. Normal startup never imports/runs seed.

Passwords use salted Node scrypt, N=16384/r=8/p=1, 64 bytes, independent random 16-byte salts. Storage format: scrypt$16384$8$1$hexSalt$hexHash$v1. Only hashing is implemented here; password verification awaits P05.

Each CV is a generated 1,024-byte single-page synthetic PDF with a correct xref/trailer and text identifying its fixture ID. Storage keys seed/A01.pdf through seed/A03.pdf are generated from server-owned fixture IDs, under UPLOAD_DIR/clubflow; display names are metadata only.

Reseed stages its own directory, replaces only the app-owned clubflow directory and restores its previous directory if DB work/commit fails. Cleanup verifies exact child paths under the selected upload root and rejects a symlink/non-directory at the owned root. Unrelated UPLOAD_DIR files are preserved. No cross-schema TRUNCATE CASCADE is used. Crash-atomic commit across PostgreSQL and the filesystem is not claimed.

## Authentic verification

- [First run](thuy-p04-first-run.txt): 11/13 passed. The schema initially prohibited NULL reviewer_notes, while a legitimate absent-note fixture used NULL. The next persistence test also failed because the prior test stopped before restoring a removed fixture.
- Fixed implementation by allowing an absent note to be NULL; did not alter any test assertion or contract. Executive projection must normalize an absent note to its documented string shape later.
- [GREEN](thuy-p04-green.txt): 13/13 original HTTP/DB/seed tests pass, zero skip/todo.
- [Clean copy](thuy-p04-clean-copy.txt): npm ci --offline --ignore-scripts and 13/13 tests pass; no .env/private/upload files copied.
- [Demo seed/PDF checks](thuy-p04-demo-seed-pdf.txt): verified the intended disposable demo database had no ClubFlow tables before initial seed; npm run seed succeeds twice. All three PDFs have 1,024-byte metadata and are independently opened by pdftotext with the expected synthetic text.
- Tests use random namespaces/temp files and remove only their own targets. The demo now has the intended canonical seed; no teammate DB was reset.
- Host Node 24.17.0/npm 11.13.0/PostgreSQL 17.12. Node 22 slim resource-limited execution, external network blocking, protected CV HTTP access and C1–C11 remain unverified/deferred.

Missing-module failures recorded before implementation were setup failures, not meaningful security RED. The real absent-note implementation failure and fix are preserved in the first-run/GREEN outputs.

## P05 test-only files ready for approval

Exact next commit candidate:
1. server/test/auth.test.mjs
2. server/test/security.test.mjs
3. server/test-support/fixture.mjs

jsonwebtoken 9.0.3 was checked against npm registry metadata and installed with --ignore-scripts, under the user's earlier library approval. This package/lockfile change belongs to implementation/dependency review, not the test-only commit.

The 12 proposed tests cover five demo sign-ins and exact response fields; JWT signature/algorithm/expiry/actual time; unknown-account/wrong-password equivalence; SQL-injection strings/operator objects; body/query/role validation; malformed JSON; CORS on real login; absent/invalid/tampered/unsigned/expired/wrong-key/wrong-algorithm/overlong/future-issued token refusal; role and owner helpers with allowed controls; and no harness routes without injection.

Proposed shared middleware interface: authenticate(config), requireRole(...roles), assertOwner(principal, ownerId, notFoundMessage). A verified principal is req.auth={userId,role}; domain handlers must still enforce record-level access and private projections. Test-only synthetic ownership does not prove per-resource S4/CV/note privacy.

The app factory will accept injected database and schemaName for isolated auth tests; the normal listener uses the clubflow namespace. No public test/role-switch/reset route is proposed. The test helper uses a random per-fixture signing key, random test schema and an OS-temp upload folder with bounded cleanup.

Actual pre-implementation command:

```sh
node --env-file=.env.test --test test/auth.test.mjs test/security.test.mjs
```

[Output](thuy-p05-before-implementation.txt): 12 failures. Login positive controls receive 404 because the endpoint is absent; middleware tests are blocked by the missing module. These are absent-feature/setup failures, **not demonstrated S1/S4 vulnerabilities**. No assertion is weakened to manufacture a security history.

The newly expanded full suite contains these 12 pending tests; 13/13 GREEN refers to the completed P03/P04 slice before adding them. The full suite is not GREEN yet.

## Remaining gate and push readiness

Obtain explicit approval to commit the three P05 test-only files before implementing login/JWT/middleware. After GREEN, run live 01-auth through the unmodified checker, startup and clean-copy verification, the safe all-history secret audit, and finalize BACKEND plus FOUNDATION-HANDOFF. Then review and obtain separate authorization for implementation/other necessary commits and push. Current test commits alone are not a usable shared backend for teammates.

No AI-LOG.md/brief.md changes were made in this exchange, as requested.
