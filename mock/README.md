# ClubFlow mock workspace

Run `node mock/server.mjs` using Node. The server uses port 3001 by default, reads fixtures from `data/` and resets in-memory schedule changes on restart.

`MOCK_MODE` supports normal, slow, error and empty. Sign-in remains available in error mode. Use `MOCK_NOW` with an ISO timestamp to reproduce a specific fixture date. Without it, the server uses the current clock.

The current fixture contains a published campaign, a saved C4 setup and two shortlisted C7 records. The mock exposes login, current campaign, interview-setup read and the five scheduling operations. Current campaign and setup reads reflect the confirmation lock. The fixture assumes earlier steps have already run. The campaign and application handlers, setup writes, role-specific confirmed projections, results and notifications remain team integration work.

## Changes

- 2026-11-29 — Established the PA3 mock directory during scaffolding.
- 2026-11-29 — Added stable demo sign-in, the scheduling fixture and mock handlers. Added an optional test clock to cover the open and closed confirmation paths using separate runs.

- 2026-11-29 — Connected the merged Thuý screens to fixture-backed Applicant reads: own applications, own detail, interview slots and empty notifications. Only the owner receives their confirmed interview projection. Write handlers and CV/result publication integration remain pending.

- 2026-11-30 — Added Executive interview setup save, application list/detail/review and shared scheduling state. The default demo clock begins at the fixture's open timestamp, advances to closing time on Generate and reaches the end of the interview window on Confirm. An explicit MOCK_NOW freezes the demo clock. No new endpoint controls the clock.

## Changes

- 2026-11-30: Added mock/tiene.mjs (Tiến endpoints: CV GET, GET /api/interviews/mine and /:id, PUT assessment, GET results, PATCH result, POST results/publish, GET notifications/mine), mock/data/tiene.json (screened-out application A03), and one dispatch hook plus raw-response support in server.mjs. The applicant own-read now takes interview and result from the new module and lists A03 only after publication. Why: step 4 mock for Tiến's contract (03, 04, 06, 07, 08). Contract files were not changed by this step.

- 2026-11-30 — Added multipart application submission and duplicate/closed behavior, Executive campaign reads and date validation, and aligned schedule response projections with the API contract.
