# Foundation progress — DB GREEN and seed test checkpoint

Date: December 6, 2026 (Asia/Saigon).

## Completed DB unit

The user answered "oki" to the request to commit server/test/database.test.mjs. Commit **597d2cd** contains that file only. Existing HTTP test commit ee2709e remains unchanged. No implementation or unrelated documentation was committed or pushed.

Implemented server/src/db/database.mjs: createDatabase(config, {max=4}) returns query(text, values), transaction(callback) and close(). Database location is passed through the validated DATABASE_URL configuration. Transactions use one checked-out client, commit on success, roll back on failure and release the client in either case; a client is discarded if rollback itself fails. The bounded pool has connection, idle and statement timeouts, and prints no connection/query details on an idle error.

[Workspace evidence](thuy-p03-db-green.txt): all **7 existing tests PASS**, no skips or changes to their assertions. [Clean-copy evidence](thuy-p03-db-clean-copy.txt): npm ci --offline --ignore-scripts and those same seven tests pass without copying .env files. Credentials were supplied only through the child process environment. Tests use their own generated schemas and clean them up; no production domain route exists.

Implementation remains uncommitted: server/package.json, package-lock.json, .env.example and server/src/. Documentation and evidence remain a separate review group. No claim of a meaningful rule-specific RED is made from the earlier missing-helper setup failure.

## Next reviewable test unit

Exact next test-only commit candidate: **server/test/seed.test.mjs**.

The six tests cover:
1. Five accounts with correct independent scrypt hashes; exact A01/A02/A03, private note, setup/catalogue counts, no later workflow state and next application counter 4.
2. Private seed CV metadata and 1,024-byte synthetic PDFs with valid object offsets/xref/trailer structure.
3. Repeated seed restores logical fixture state, removes A04/stale app-owned files, restores missing seed PDFs and preserves unrelated files.
4. Normal listener stop/start preserves a controlled persisted record, workflow clock and PDF bytes.
5. Unique and same-campaign application constraints, incomplete draft storage, and representable conflicting draft assignments.
6. Calendar fixtures derived from a shifted APP_TODAY.

The proposed seed interface is seedDatabase(config, {schemaName='clubflow'}) in server/db/seed.mjs. Tests inject a random allowlisted schema name and a harness-generated OS-temp upload directory. Cleanup is limited to those exact generated targets; no teammate database reset is required. Production remains the clubflow schema and an app-owned clubflow directory under UPLOAD_DIR.

Proposed internal names/fields reviewed by these tests include users.password_hash; applications applicant_id/position_id/status/reviewer_notes; cvs application_id/file_name/mime_type/size_bytes/storage_key; workflow_state campaign_id/current_at; and id_counters name/next_value. The password storage format proposed is scrypt$16384$8$1$hexSalt$hexHash$v1, with a unique salt per account and a 64-byte derived hash. These are implementation interfaces for review, not API amendments or product-owner decisions.

## Actual seed setup result and boundary

Command from server/:

```sh
node --env-file=.env.test --test test/seed.test.mjs
```

Exit 1: all six tests are blocked at their setup import because server/db/seed.mjs does not exist. [Actual output](thuy-p04-seed-test-setup.txt). No seed module, migration, seed CV, application schema or domain endpoint was implemented. This is setup failure, not R1/R3/R7/S5 enforcement proof. PDF tests are structural checks; later verification must also open/render the generated PDFs using an available independent PDF tool, and protected HTTP CV access remains deferred.

Adding these next-step tests means the full discovered npm test suite currently includes six pending setup failures. The preceding 7/7 GREEN applies to the already-implemented HTTP/DB tests, not to the entire newly expanded suite. Do not label the full suite green before seed implementation.

## Required next action

Obtain explicit authorization to commit only server/test/seed.test.mjs, then implement P04 schema/seed against its unchanged assertions. Preserve both original test files; do not adjust requirements or seed to hide failures. P05 login/JWT needs a later reviewed test checkpoint. No implementation commit/push is authorized by the test approvals, and the foundation is not yet ready for teammates to pull.

No brief.md or AI-LOG.md entry was added, following the user's exclusion of this exchange.
