# Campaign history extension, 2026-12-29

Local checkpoint on c6d9ff3 with uncommitted preview and documentation edits. No test commit or release.
Scope adds executive history and a single transactional rollover after publication. Preserve the existing current campaign API, confirmed records, role gates and original PA4 fixtures.
Before implementation, node --env-file=server/.env.test --test server/test/campaign-history.test.mjs failed both new HTTP tests. The absent history route returned 404 instead of 401 and archive before results returned 404 instead of 409. These failures establish missing functionality only. The same tests must also exercise authorized success, role denials, concurrent attempts, a new publication and old records.

A second local RED extended the R8 case to submit a new application in a season opening at the previous publication. The fresh draft reset the workflow clock to APP_TODAY and acceptingApplications was false instead of true. Keep workflow time at least as late as publication when rolling over.

Local GREEN on the same working tree. Both new cases passed with isolated fixtures, including a real PDF submission by a previous applicant after rollover. The complete npm test run passed 90 tests with no skips. Lint, formatting, docs:api:check and Vite build to a temporary directory passed. A local Chrome run exercised empty history, result publication, archive cancellation and confirmation, saving and reloading a second draft, viewing the former campaign and opening a private CV. Desktop and narrow viewport checks used synthetic records only. No release, submission or remote deployment was performed.

## Separate close and create actions, 2026-12-29

Local RED before implementation. The new R8 HTTP test expected 401 on an unauthenticated close and got 404. Both prior history tests passed. This adds explicit endpoints and leaves the existing archive transaction and assertions intact. No commit.

Local GREEN after adding separate actions. All 91 tests passed with no skips, as did lint, format, temporary Vite build and API docs drift checks. Chrome on disposable data verified cancellation, closure with no draft after reload, explicit draft creation, subsequent publication, Active and Archived labels together, historical CV access and department action alignment at 390 and 1440 pixels.

## Campaign visibility, 2026-12-29

Local pre-change checkpoint at c6d9ff3 with uncommitted season changes. User requested active-only Student and Interviewer screens and read-only history for assigned interviewers. This supersedes the previous extension allowing applicants to read old results. Prior local campaign-history.test.mjs SHA-256 62cb40aac627842bf2b7e87bdc0c90184f0b83657278ab77ca01e79d35bcef0b. Retain the positive applicant assertions during the active season, replace the mixed-season expectation with exact IDs for the active season, and verify historical data is retained for the Executive. The original tracked tests, mock and fixtures are unchanged. No commit authorized.

Local RED before implementation: two of the three season tests failed. Own applications still returned previous records and the new interviewer history endpoint had no campaigns array.

User clarification on 2026-12-29 supersedes the active-only applicant interpretation above. Restore the pre-change historical own-result and mixed-season checks. Verify access by application ownership before and after closing, including denial for unrelated records. Recruitment remains current-only. Interviewer history remains scoped to confirmed assignments.

Local RED after clarification. The closed-season test returned an empty list instead of A01 and A02.

Local GREEN, 2026-12-29. The first full run identified a 404 on the R5 published, unconfigured slot fixture. Exclude archived campaigns from published slot reads and keep the current campaign check on submission. No tracked test changes. All 91 tests passed on rerun with zero skipped. Lint, format, temporary Vite build and API drift checks passed. Local Chrome with disposable test records verified owner results after closure, two-season filtering, interviewer active list isolation, archived assignment detail, CV viewing and read-only assessment on desktop, and the mobile assignment list. No production data or release changes.

## Early campaign cancellation, 2026-12-29

Local checkpoint at c936a08 with pending UI controls. The user approved a separate confirmed cancellation before final publication. Keep normal archive prerequisites and all existing tests. Retain cancelled draft and recruitment records as read-only history. Test role enforcement, stale calls, write locks, the next draft and publication conflicts before implementing.

Local RED before implementation. POST cancel returned 404 instead of 401, 200 and 409 in the access, confirmed and published scenarios.

Local GREEN on the working tree. 93 tests passed with zero skipped. Lint, format, temporary Vite build and docs drift checks passed. Chrome on isolated records checked keeping a campaign, confirming cancellation, opening previous applications, cancelling a blank draft, applicant visibility and normal archive after publication. Checked the management controls at 390 and 1440 pixels. Migration 004 applied to local development only.
