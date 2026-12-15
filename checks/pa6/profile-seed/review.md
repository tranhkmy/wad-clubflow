# Profile and synthetic demo seed — December 15, 2026

Source: uncommitted working tree on HEAD `01324b62b5b9612060eea6bd90290f10133b531f`, retaining prior changes. Runtime: Node v24.17.0, PostgreSQL, headless Microsoft Edge/Playwright. This is local assistant-run evidence, not a new release, tag, CI run or human acceptance.

## Request and scope decision

The user first requested registration and seeded accounts/screen data, then asked whether registration is out of scope and chose a Profile icon with role/account selection if so. The brief excludes self-service registration and requires provided accounts and real role-based sign-in. The final implementation therefore adds a provided-account selector with password sign-in, not registration or a client-side role override. No API contract, endpoint, schema migration or original test changes were needed.

## Profile behavior

`components/ProfileMenu.jsx` is shared by public and workspace headers. It exposes current account, My workspace, Sign out and Applicant/Executive/Interviewer suggestions. The public navigation still has exactly Home, Recruitment and About Us. A suggestion prefills only an existing fictional email; no password is embedded in the client account selector. The email remains editable for the second Applicant/Interviewer account. Role/identity are obtained from the real login response/JWT, and the request contains email/password only.

Switching signs out the old account, preserves a next destination only if allowed for the suggested role, clears form errors/passwords and aborts pending old login requests. AuthContext's existing abort check prevents stale responses from restoring a privileged session. Menu close/outside click/Escape/focus and mobile bounds are handled. The provided-account email map is in `utils/demoAccounts.js`; the login state/action remains in `pages/auth/useSignIn.js`.

## Actual database setup

The configured target initially was local `clubflow_thuy_foundation`. Automatic approval review rejected an attempted broad table/CV backup because that database/upload directory had not been proven free of teammate/student data. The rejected command was not executed; it was not retried through another route. No full table read, CV backup, reset or seed was applied to that old target.

The safer alternative created a brand-new PostgreSQL database `clubflow_demo_20261215_e9a1bfa4` from template0 and a new private upload directory. It migrated the existing versions, then applied the unchanged synthetic development seed. Private `server/.env` was updated to the new target/storage; it remains untracked/ignored and no secret value is in these artifacts. The old database and upload store remain intact. No approval is left pending for the now-unneeded backup action.

The new seed contains 5 accounts, 1 club/campaign, 3 departments/positions, 3 applications and byte-valid synthetic PDFs, 2 rooms and 3 slots. The campaign is published/open. Schedules, interviews, assessments, results and notifications start empty so the workflow creates them. All five accounts authenticated through the real API and an owner-authorized synthetic PDF read passed. The API was started with the new private configuration and all five logins/public campaign were rechecked after root seed execution. Sanitized metadata is in `demo-database.json`; raw table data or CV backups are not included.

Root `npm run db:migrate` and new alias `npm run db:seed` both ran successfully against the exact newly created target after verifying its name (`migrate.txt`, `seed.txt`). Seed is an explicit reset for your verified disposable target; it is not automatic startup behavior. No new SQL migration is needed for account suggestions or existing fixture rows.

## Checks

- Original suite: 84/84 pass, 0 failed/skipped/todo, 134.20 seconds (`tests.txt`).
- Profile: 15 checks pass (`profile-review.json`, `.txt`): menu/bounds/Escape/outside click, no automatic session, wrong-password refusal, real three-role sign-in, old-session removal, role-screen isolation, sign out, selected-position next, unknown suggestions, pending-request cancellation and credentials-only payloads.
- Full workflow: 31 checks pass (`workflow-review.json`, `.txt`).
- Public/auth: 20 checks pass (`public-review.json`, `.txt`). Its old header-action expectation was updated in this task's separate copy to reflect the newly requested Profile control; historical evidence/scripts were not rewritten.
- Accessibility: 4 profile-open scans plus 16 public/auth scans report zero WCAG 2 A/AA and 2.1 AA violations. This is automated coverage of these routes, not a full screen-reader certification.
- No captured browser JavaScript exceptions.
- Formatter, lint, build and API-doc drift checks pass (`format.txt`, `lint.txt`, `build.txt`, `docs.txt`). Existing React Router bundler warnings remain visible.
- All 377 protected files are byte-identical to task start (`preservation.json`): original server tests, canonical API contracts, mock, archives, checker, PA4 evidence and existing SQL migrations.
- `git diff --check` passes with existing line-ending advisories.

One early profile check tried to click a heading covered by the open mobile popup. Its outside-click target was corrected to an actual point outside the popup; the outside-close assertion and all permission assertions remained. A scratch target-inspection import path was also corrected before the successful metadata-only inspection. No historical product incident/checkpoint or failed check was relabeled as a pass.

The preview helper was stopped after testing; no Vite dev process on 5173 was started by this task. API 3001 was started for the new demo configuration. No commit/amend/push/PR/tag/ZIP/submission or new dependency was performed.
