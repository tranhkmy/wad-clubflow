# PA4 integrated handoff

December 7, 2026. My/Tien source is integrated through origin/main 3026872 by merge dc26771. Thuy's remaining campaign/applicant work is implemented; local implementation commit 9921838 contains the final integration. No new remote push or main-branch update is claimed.

## Run and verify

Use Node22+ / PostgreSQL17. From server/: npm ci --ignore-scripts; preserve/configure local .env; npm run seed on your disposable database; npm start. Configure a separate test DB in ignored .env.test and npm test. Startup does not reset data. Explicit seed applies migrations 001/002 and restores demo state; migration 002 means an older disposable checkout must be seeded before this source runs. Never seed a teammate's working database.

From client/: npm ci --ignore-scripts; npm run dev or npm run build followed by npm run preview. API calls stay relative /api; existing dev/preview proxy targets localhost:3001. Rebuilt dist is included in Git.

[BACKEND](../../../BACKEND.md) lists variables, all five demo accounts, 13 enforcement/test/request rows, private note text, storage and token rationale. [Acceptance](../../../checks/pa4/THUY-MERGED-ACCEPTANCE.md) records actual commands, original-test review, failures and environmental limits. Reusable local checker/browser harnesses are under checks/pa4; they reset only the explicitly selected disposable demo database.

## Interfaces now integrated

All 27 contract routes are present. Existing createApp/config/database/JWT/principal/errors/seed/helpers remain shared. My owns scheduling/confirmation, Tien owns review/CV/assessments/results writer, Thuy owns campaigns/submission/own views/notifications reader. All writers coordinate using the campaign row lock. No second auth system, publisher or public upload mount.

Submission uses approved busboy 1.6.0; generated keys clubflow/cv/<UUID>.pdf are relative to UPLOAD_DIR. Legacy seed/... keys remain relative to its clubflow child. Tien's existing reader supports both after authorization. DB/file cleanup, uniqueness, concurrent duplicates and disconnected upload are covered by original P08 tests. The own DTO reveals only confirmed interview and published decision; notes, private paths and unpublished decisions stay internal.

## Verification state

Final clean Node22 suite 78/78, ~141 seconds; offline npm ci --ignore-scripts succeeds. Default independently seeded checker 118/118; strict checks pass on the six non-auth/non-binary resources. Strict 04's PDF-body-only mismatch is retained, not hidden. Built-client Chromium C1-C11/restart/session walk 30/30 checks with external browser traffic blocked and no runtime exceptions. Environmental caps/Linux and final submission scoring/packaging remain outside this verified result.

Root brief/AI log record the newly authorized domain and integration work only; earlier excluded setup conversation remains excluded. Original teammate evidence and commit attribution are retained. See actual Git history for the final documentation commit and branch status. Push, PR, packaging/P16 and PA5 need their corresponding request.

## Assessment remediation follow-up

The approved contract/test checkpoint is 7539e47, followed by malformed-resource-ID test checkpoint bb9e09b. Server JSON NUL validation, authenticated invalid-ID handling and actual-byte PDF acceptance now pass the final source-matched clean 84-case suite. Client validation checks PDF bytes rather than extension/MIME; real PDF filenames are display metadata only. BACKEND now maps the official S2 secret/startup and S3 CORS requirements with exact test names and repeatable commands. See checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md for final browser/checker results, actual implementation commit and residual limits. This does not supply missing historical prompts or pre-task commits.
