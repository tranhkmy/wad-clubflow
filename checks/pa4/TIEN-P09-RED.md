# Tiến P09 — Screening and CV reads: RED checkpoint

December 6, 2026 · `feat/tien-pa4` · baseline `b351b7866092620c9eb8f5a6e541ac5e22d8053d`

- Verified the P07 implementation commit and confirmed `git diff --exit-code 685bcdc HEAD -- server/test` was empty. `npm.cmd test` from `server/` passed **32/32** on Node 24.21.0 and local disposable PostgreSQL 17.12 using process-local configuration.
- After adding `server/test/review-cv.test.mjs`, the same command returned **32 passed, 7 failed, 0 skipped, 0 todo** (39 total). Each new test authenticated successfully and failed on a required positive control: a P09 request returned the catch-all `404 NOT_FOUND` instead of `200`. The refusal, persistence and privacy assertions are not counted as passes at RED.
- Coverage: Executive list and detail visibility, private-note handling, A01/A02 review independence, rejection of invalid fields/roles, draft-placement reconciliation, confirmed screening lock, exact PDF bytes and `nosniff`, role/owner/assignment checks, and the indistinguishable missing-file response.
- Draft and confirmed schedules use isolated fixture data. My’s live schedule reconciliation/confirmation checks and Thuý’s real upload and Applicant endpoints are still pending; this checkpoint does not claim end-to-end P08/P11 or full S4/S5 coverage.
