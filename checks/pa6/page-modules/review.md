# Functional page/module review — December 15, 2026

Source: local uncommitted working tree based on HEAD `01324b62b5b9612060eea6bd90290f10133b531f`, including the pre-existing source reorganization/public site. Runtime: Node v24.17.0 and Microsoft Edge/Playwright. This is not a final-tag, remote CI, release, submission or human acceptance record.

## Brief reconciliation

Read the original `ClubFlow-final-project-brief.pdf` directly with pypdf, especially sections 3–5, and the PA4/PA6 requirements/current API contracts. The brief's three prototype screens mean Executive campaign creation, application review and interview scheduling. The earlier public Home/Recruitment/About pages are separate user-requested additions; calling them the brief's three screens was an incorrect interpretation. The current implementation now makes this distinction explicit.

`before.json` records the pre-change absence of persistent workflow navigation using a synthetic local session without API writes. It is a local UI probe, not a historical backend incident or checkpoint commit.

## Changes and boundaries

Each route has its own page. Grouped `PublicPages`, `CampaignPages`, `ApplicationPages`, `InterviewerScreens` and central `FeatureRoutes` were split. Module hooks own resource loading, form state and mutation callbacks. Shared views, the drawer, forms and status/illustrations remain named components. See [the page/handler map](../../../docs/planning/PA6-SCREEN-MODULES.md).

Added a real Executive workflow entry, persistent three-step navigation, Campaign's post-publication Applications/setup/public links, distinct applicant counts, review drawer focus return, confirmed review mutation locks, API-derived confirmation disablement and an explicit final confirmation dialog. Applicant has a public recruitment entry. Resource cache identity includes the session token and aborted responses are ignored. Existing API guards remain authoritative.

No server source, API contract, seed, original assertion, mock or checker was changed. Campaign creation when no campaign/host-club resource is returned remains the documented API-only case; the UI shows its missing host-club prerequisite rather than inventing an ID or new endpoint. Existing D2 advertised-date/closure behavior remains unchanged.

## Actual checks

- `npm run format:check`: exit 0 (`format.txt`).
- `npm run lint`: exit 0 (`lint.txt`).
- `npm test`: 84 tests, 84 pass, 0 fail/skip/todo, exit 0 (`tests.txt`), 86.98 seconds. Executed after workflow/source extraction, before the last auth/list/detail hook-only extraction; server/test source remained unchanged.
- `npm run build`: exit 0 (`build.txt`), retained dist rebuilt. Existing React Router `use client` bundler warnings remain visible.
- `npm run docs:api:check`: exit 0 (`docs.txt`), architecture introduction generated from its script; all canonical resource contracts retained.
- `git diff --check`: exit 0, with existing documentation line-ending advisories.
- Final built-client workflow: **31 checks pass**, no captured JavaScript exception (`workflow-review.json`, `workflow-review.txt`).
- Final public regression: **20 checks pass**, **16 axe scans with zero reported WCAG 2 A/AA and 2.1 AA violations**, no captured JavaScript exception (`public-review.json`, `public-review.txt`). These scans cover the four public/auth routes, not every internal workspace control.
- **375 protected files byte-identical to task start** (`preservation.json`): original server tests, per-resource contracts, mock, archives, supplied checker and PA4 evidence.

## Real workflow coverage

The production client at port 4173 forwards browser API requests to the real Express app created by the existing `createFixture` helper. Each run gets a randomized schema and temporary synthetic PDF directory; disposal runs in `finally`. The normal database schema/campaign and the user's Vite process are untouched. No real student data is used.

The final run signs in as Executive; validates a missing campaign name; saves a real draft, previews and publishes; follows Applicant Apply through authentication; creates two distinct Student B applications through the PDF form; checks duplicate redirection; reviews A01/A02 independently, saves a private note, rejects the other two submissions, and exports the list. It checks drawer filters/focus and desktop/mobile layout. Interview setup saves through its own page; generation schedules only shortlisted A01/A02. A real UI edit overlaps the same applicant, then Resolve/check/save removes the conflict and persists across reload. The confirmation dialog cancels without a state change, then explicitly confirms. Confirmed campaign, schedule and review controls become read-only. Two assigned Interviewer windows submit their own assessments; Executive records decisions and publishes; Applicant receives own notifications and is redirected away from Executive routes. Own API projections exclude the internal note.

Workspace screenshots are retained for campaign, review with drawer, and scheduling at 1440px and 390px. The headless PDF frame can appear blank; authorized PDF endpoint behavior is covered by the original server tests, and the UI also offers an Open CV link. No physical-device/Safari/Firefox or screen-reader review is claimed.

## Reproduction and detected setup/extraction issues

Run `npm --prefix client run preview` against the retained build. With the same disposable database configuration as HARNESS and a local Playwright module (set `CLUBFLOW_PLAYWRIGHT` if needed), run from root:

```sh
node --env-file=server/.env --env-file-if-exists=server/.env.test checks/pa6/page-modules/workflow-review.cjs
```

The script uses the installed Edge `msedge` channel, fixture helper and syntheticPdf; it never seeds the ordinary application schema. Playwright is verification tooling, not a new project dependency. Public regression reused the existing review logic with separate output paths; axe 4.10.3 is loaded from local ignored scratch storage.

Extraction initially produced unused imports/bindings detected by lint and incorrectly left a success-state JSX return inside an application handler `.js` file, detected by Vite build. The JSX was moved back to its view while the hook returns state/actions; final lint/build pass. The first browser attempt supplied a synthetic PDF ID outside the helper's `A<digits>` contract; corrected to A99 before successful runs. No assertion was weakened and no historical RED/commit was invented. These intermediate failures are described here, not presented as passing results.

No commit/amend/push/PR/tag/ZIP/submission was performed. Earlier task evidence and actual member ownership are retained.
