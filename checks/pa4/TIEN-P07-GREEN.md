# Tiến P07 — Interview setup and slot verification

- RED checkpoint: `685bcdc` (`feat: Start P07 test-first work`). Implementation verification was run against the working tree on `feat/tien-pa4` with Node 24.21.0 and local disposable PostgreSQL 17.12.
- `npm.cmd test` from `server/`: **32/32 passed**, including all seven original P07 tests from the checkpoint; 0 skipped, 0 todo, about 10 seconds. The tracked test, contract and mock diffs relative to the checkpoint were empty.
- Live `node contract-check.mjs --repo . --only 03-interview-setup.md --strict-values --base http://127.0.0.1:<ephemeral-port>` against Express after a fresh seed on a separate disposable database: **14/14 passed**, exit 0. The static checker also passed (9 files, 27 endpoints, 118 pairs).

## Integration handoff

- The production router is already mounted by `server/src/app.mjs`. `readCampaignSlots(dbClient, { schemaName, campaignId })` in `server/src/features/interview-setup/repository.mjs` reads campaign slot IDs and bounds in time order. The caller is responsible for authorization and, where required, supplying its transaction. `lockCampaign(tx, { schemaName, campaignId, userId })` in `server/src/db/campaign-lock.mjs` takes the shared row lock in the caller’s transaction.
- Setup saves preserve unchanged slots and room availability; new slots get the documented defaults. Slot changes that would invalidate application or schedule references are refused before writes. Setup invalidates draft placements that no longer satisfy its room or interviewer selections without moving other rows. My’s schedule implementation still needs to use the shared lock and recompute canonical diagnostics from persisted rows.
- The draft-schedule and confirmed-state cases use DB fixtures. Live confirmation, a concurrency check spanning real P07/P11 requests and the built-client C4 walk require teammates’ endpoints. The existing setup screen reads the server’s `readOnly` flag, refreshes slots from the save response and displays server errors; this was inspected in source, not verified in a browser.
