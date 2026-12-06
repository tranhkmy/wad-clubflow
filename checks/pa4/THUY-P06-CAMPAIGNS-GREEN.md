# P06 campaigns ? local implementation checkpoint

December 7, 2026. The user approved the two-file test commit with ?ok?; e40ab40 contains only server/test/campaigns.test.mjs and server/test/fixtures/campaign-contract.json. No implementation commit or push is authorized or created.

## Scope and files

Four routes in server/src/features/campaigns/{router,repository,validation}.mjs, registered in server/src/app.mjs. Reuses the app factory, DB transactions, verified JWT principal, role checks and error envelope. Public readers see published campaigns; Executive readers can inspect drafts. Typed nested validation refuses unknown keys, duplicate/foreign IDs, invalid calendar timestamps and quotas. Drafts may retain blanks/nulls; publication validates persisted data and returns field errors without changing it. All SQL request values are bound. Server-generated IDs and persisted ordering remain stable. Removed positions with application/setup references are refused atomically.

Migration 002-campaign-order.sql adds order columns and backfills existing rows; released migration 001 remains unchanged. seed.mjs applies 002 and explicitly assigns the established fixture order. No application/user/CV/schedule fixture or constraint is weakened. Upgrading this disposable checkout requires explicit reseed; startup never resets data. There is no separate non-reset migration CLI yet.

Mutations serialize through an advisory transaction lock and campaign row lock. Confirmation writers must coordinate on that campaign row in their own transactions; My's confirmation API does not exist here. Prepared closed/confirmed fixtures prove only this resource's guards, not generation/confirmation workflows. Persisted workflow time and closure remain authoritative; advertised closesAt does not reopen/close applications by itself.

## Commands and results

From server/, Node 22.23.5 on Windows with PostgreSQL 17.12:

- node --env-file-if-exists=.env --env-file-if-exists=.env.test --test test/campaigns.test.mjs: 14/14 PASS, exit 0; [first implementation run](thuy-p06-implementation-first.txt).
- node --env-file-if-exists=.env --env-file-if-exists=.env.test --test: 39/39 PASS, exit 0; [workspace](thuy-p06-green.txt).
- Isolated source/package/test copy, npm ci --offline --ignore-scripts: exit 0; [install](thuy-p06-clean-install.txt). Node22 test with original env-file paths: 39/39 PASS, exit 0; [clean tests](thuy-p06-clean-tests.txt). No env/upload/node_modules copied into the clean source.
- Fresh seed, production startServer, node contract-check.mjs --base <loopback> --repo . --only 02-campaigns.md --strict-values --json <output>: 9/9 PASS, exit 0, no value notes; [text](thuy-p06-live-campaigns.txt), [JSON](thuy-p06-live-campaigns.json). Server stopped after the selected file. No other resource/full milestone pass claimed.

The first checker launcher used a nonexistent tools/ path; [error](thuy-p06-checker-launch-error.txt) is retained. Corrected launcher reseeded before rerunning. The first non-strict successful run revealed the closesAt error wording differed; implementation was aligned to the existing contract, then strict-values passed. No contract/checker/test change was made.

Pre-implementation 14 failures are missing-feature failures and remain labelled as such; no meaningful semantic security RED is claimed retrospectively. Final negative cases now run after working allowed controls. No temporary insecure implementation was introduced for evidence.

## Original-test and boundary review

All committed test assertions and frozen oracle are unchanged from e40ab40. git diff -- server/test and git diff -- docs/api mock client are empty. Shared test helper, dependencies/lockfile and released migration 001 are unchanged. No private static upload route, debug route, frontend work, multipart installation or other member's domain was added. Documentation records actual outcomes; earlier excluded foundation chat remains excluded.

## Remaining dependencies and exact next action

P06 is locally green, with implementation uncommitted. P08 can use the stable seeded setup while Ti?n's P07 endpoint is pending. Busboy is approved; next review current 04 submission/own-read contracts, define the private write/read/delete interface for Ti?n and prepare real HTTP tests. Obtain explicit authorization for the P08 test commit before implementing it or installing its dependency. Full P09/confirmation/results/client integration remain with their named owners. Stop before P16/PA5.
