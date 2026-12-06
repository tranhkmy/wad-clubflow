# Tiến P12 — Interviews and results: RED checkpoint

Baseline: `2f16c2e` on `feat/tien-pa4`. Ran `npm.cmd test` from `server/` on Node 24.21.0 using the local disposable PostgreSQL 17.12 instance and process-local configuration. **39 passed, 4 failed, 0 skipped, 0 todo.** The new real HTTP tests authenticated and reached the current catch-all `404 NOT_FOUND`: three expected a successful read, and the assessment test expected the contract's `409 INTERVIEW_NOT_COMPLETED` for its assigned interview. No P12 assertions are counted as GREEN at this checkpoint.

The tests use isolated PostgreSQL rows compatible with P11's expected persisted output, including deliberately non-derived interview IDs and a controlled workflow clock. They cover assignment-scoped reads, completion at the exact interview end, assessment retries, independent draft decisions, publication readiness, rollback on a forced notification write failure, and concurrent publication retries. They inspect notification rows directly; My's real confirmation endpoint and Thuý's Applicant-facing result and notification reads are outside this fixture-backed run.

Static contract check: **PASS** (27 endpoints, 118 executable pairs). Contracts and mock are unchanged.
