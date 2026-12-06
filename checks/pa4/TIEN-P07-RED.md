# Tiến P07 — Baseline and test-first checkpoint

December 6, 2026 · `feat/tien-pa4` · `01448a6e316f78410f800dd966b065868c55776f`

## Phase 0 baseline

- `git diff 5b47257ffc2eca01852fc2c550ba721b395db65a..HEAD --shortstat`: 127 files changed, 8,192 insertions, 1,673 deletions.
- `git status --short`: the three tracked changes were `client/dist/assets/index-B95yXmlJ.css`, `client/dist/assets/index-C5TjvAZI.js` and `client/dist/index.html`. Untracked: `.opencode/`, the local session/brief/rubric PDFs, `docs/planning/PA4-CONTRACT-STATE-MATRIX.md` and `plan.md`.
- Before the P07 edits, the targeted diff of `server/test`, `docs/api` and `mock` was empty. The static checker (`node checks/pa4/static-contract-check.mjs --repo .`) passed: 9 files, 27 endpoints and 118 executable request/answer pairs.
- The first `npm.cmd test` had no local configuration and stopped on `JWT_SECRET is required`; that run is not P07 RED. Retried with process-local settings against the existing disposable PostgreSQL 17.12 instance. On Node 24.21.0 the unchanged baseline passed **25/25**, no skips or todos. No local configuration file was added to the repo.

## P07 RED

`npm.cmd test` from `server/` with the same disposable PostgreSQL setup: **25 passed, 7 failed, 0 skipped, 0 todo** (32 total, about 7.4 s). The seven additions in `server/test/interview-setup.test.mjs` reach their authorized setup/slot request after a successful login and get the catch-all `404 NOT_FOUND` where they expect `200`. This is a missing-feature RED, not evidence that any role check, lock or persistence assertion has already passed. Confirmed and draft schedule prerequisites are fixture rows until P11 is available.

The tests cover Executive GET/PUT, Applicant slots and visibility, unconfigured setup and generated slots, invalid-field and reference refusals without mutation, referenced-slot conflicts and the persisted confirmation lock. `docs/api/03-interview-setup.md` records the planned T2 room-availability default in `## Changes`; its executable examples were not modified. The subsequent static checker again passed at 118 pairs. Live contract checking and GREEN are pending the P07 implementation. No implementation or checkpoint commit exists yet.
