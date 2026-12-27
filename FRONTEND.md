# ClubFlow front end

**Status:** The current React client uses the real Express/PostgreSQL backend. The retained PA3 mock is a historical frontend reference. Current source organization is documented in [docs/api-architecture.md](docs/api-architecture.md); dated PA3/PA4 verification below keeps its original scope.

## 1. Team

| Full name | Student ID | PA3 work allocation |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Auth (C2), scheduling and confirmation (C8/C9), integration |
| Nguyễn Trần Phương Thuý | 24127248 | Visitor/campaign (C1/C3), applicant submission and own views (C5/C6), applicant results (C11) |
| Nguyễn Hoàng Tiến | 24127308 | Interview setup (C4), review (C7), assessments (C10), Executive results (C11) |

See [team work allocation and handoffs](archive/pa3/docs/planning/TEAM-WORK.md) for the original split.

## 2. Run and preview

Use Node 22.12+ and PostgreSQL 17. Install locked dependencies with `npm ci --ignore-scripts` at root and in client/ and server/. Configure the five private server environment variables as described in [BACKEND.md](BACKEND.md#2-how-to-run) and [HARNESS.md](HARNESS.md#3-how-to-run-them).

Start the configured Express API from root:

```sh
npm --prefix server start
```

In another terminal:

```sh
npm run dev
```

The root `dev` script forwards to the existing client Vite command. Start Express separately with the server command above.

Open `http://localhost:5173`. For the production preview:

```sh
npm run build
npm --prefix client run preview
```

Preview normally serves client/dist/ at `http://localhost:4173`. Both Vite modes proxy relative `/api` to `http://localhost:3001`. Seed explicitly only on your own disposable demo database; ordinary startup preserves data.

For historical PA3-only rehearsal, stop Express and run `node mock/server.mjs` instead. The following mock mode notes describe that old baseline, not the final backend.

The mock needs no dependency install. Set `MOCK_MODE` before starting it: `normal` (~150 ms), `slow` (~2 s), `error` (API 500 except sign-in), or `empty` (lists in successful 200 JSON responses become empty). Restart the process to change modes; in-memory workflow changes reset, but demo tokens remain valid. With `MOCK_NOW` unset, the fixture starts open, generation advances the clock to closing, and confirmation advances it to the end of the interview window. Setting `MOCK_NOW` to an ISO timestamp freezes that clock.

## 3. Demo accounts

The current Express seed supports all five accounts below. The historical PA3 mock supports the same table except studentB. These are fictional course fixtures; stored Express passwords are salted hashes.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| exec | Executive | exec@clubflow.test | exec-demo |
| studentA | Applicant | studenta@clubflow.test | studenta-demo |
| studentB | Applicant | studentb@clubflow.test | studentb-demo |
| int-content | Interviewer (Content) | int-content@clubflow.test | int-content-demo |
| int-comms | Interviewer (Communications) | int-comms@clubflow.test | int-comms-demo |

The client keeps the user and token in shared auth context backed by `sessionStorage`. Signing out clears both. Signed-out visits to protected paths go to sign-in and can return to the requested path if the signed-in role permits it.

## 4. Routes, roles, steps and endpoints

The current PA4 seed starts with `CF-2026-01`, studentA’s A01/A02 and studentB’s A03. Campaign-scoped Executive screens resolve the campaign ID through `GET /api/campaigns/current`. In the endpoint column, `C` stands for `/api/campaigns/:campaignId` and `A` for `/api/applications/:applicationId`.

| Browser path | Access | Steps | API calls and prerequisites |
|---|---|---|---|
| `/` | Public Home | Presentation and current recruitment | `GET /api/campaigns/current` |
| `/recruitment` | Public | C1 / F1 | `GET /api/campaigns/current`; published campaign only |
| `/about` | Public About Us | Presentation and published departments | `GET /api/campaigns/current` |
| `/login`, `/sign-in` (compatibility) | Public | C2 | `POST /api/auth/login` |
| `/exec` | Executive Overview | C2 and operational summary | Current campaign plus campaign applications, schedule and results reads |
| `/exec/campaigns/current` | Executive | C3 | `GET`/`PUT /api/campaigns/current`, `POST /api/campaigns/:campaignId/publish`; published/unconfirmed campaigns remain editable |
| `/exec/campaigns/current/interview-setup` | Executive | C4 | `GET`/`PUT C/interview-setup` |
| `/exec/campaigns/current/applications` | Executive | C7 | `GET C/applications`, `GET A`, `PATCH A/review`, `GET A/cv` |
| `/exec/campaigns/current/schedule` | Executive | C8/C9 | `GET C/interview-setup`, `GET`/`PUT C/schedule`, `POST C/schedule/generate`, `/validate`, and `/confirm` under `C/schedule` |
| `/exec/campaigns/current/results` | Executive | C11 | `GET C/results`, `PATCH A/result`, `POST C/results/publish`; publication needs confirmation, assessments, and decisions |
| `/apply/design-member` | Applicant | C5 | Example of `/apply/:positionId`; `GET /api/campaigns/current`, `GET /api/applications/mine`, `GET C/interview-slots`, `POST C/applications` |
| `/applications` | Applicant | C6 | `GET /api/applications/mine`; own applications only |
| `/applications/A01` | Applicant | C6/C11 | Example of `/applications/:applicationId`; `GET /api/applications/mine/:applicationId`; interview after C9, result after C11 |
| `/notifications` | Applicant | C11 | `GET /api/notifications/mine`; starts empty, populated after publication |
| `/interviewer` | Interviewer Overview | C2 / C10 summary | `GET /api/interviews/mine`; assigned confirmed interviews only |
| `/interviews` | Interviewer | C10 | `GET /api/interviews/mine`; assignments appear after C9 |
| `/interviews/I01`, `/interviews/I02` | Assigned Interviewer | C10 | Examples of `/interviews/:interviewId`; `GET /api/interviews/:interviewId`, `GET A/cv`, `PUT /api/interviews/:interviewId/assessment`; detail unavailable before C9 |
| Unknown path | Public | — | Not-found page; no API call |

## 5. Product-owner decisions and team technical choices

No product-owner post is cited for the open wording and behavior questions. Rejection/under-review wording, notification copy, and the completion clarification remain pending (D8). The mock’s closure-on-generation and after-confirmation clock, duplicate precedence, slot-change checks, scheduling tie order, assessment retry, and result-publication rules are team technical choices documented in the [integration record](docs/planning/CONTRACT-INTEGRATION.md), not product-owner answers.

## 6. Libraries

| Package / approach | Version | Purpose |
|---|---|---|
| React and React DOM | 19.3.1 | UI and browser rendering |
| React Router DOM | 7.18.7 | BrowserRouter, role guards, and navigation |
| Vite | 8.4.0 | Development server, build, preview, and API proxy |
| HeroUI React and styles | 3.2.9 | Form and action buttons, dashboard cards, status chips and progress bars |
| Tailwind CSS and Vite plugin | 4.3.5 | Compile selected HeroUI styles alongside local CSS |
| Preline UI | 5.1.0 | Base table and form styles beneath the workspace theme. |
| Lucide React | 1.96.0 | Dashboard and interview icons |

The signed-in workspace uses the supplied ClubFlow-Redesign.html reference. client/src/styles/redesign.css scopes its palette, horizontal navigation and responsive layouts to the workspace. The workspace and public pages share the bundled DM Sans font. Workspace actions use HeroUI Button and navigation actions use its buttonVariants with React Router links. The reference is not a runtime dependency. The Executive overview, application queue and room calendar use authorized API responses. The calendar shows saved room availability, while the assignment editor and confirmation rules remain authoritative.

## 7. Historical PA3 verification and known limits

- The [PA3 full-check report](archive/pa3/checks/FULL-CHECK.md) records a passing production build and preview, a normal-mode audit at 360, 768, and 1280 px, and smoke checks in `normal`, `slow`, `error`, and `empty`. A new Design PDF submission opened A03 in that run.
- The default checker passed 88/88 examples across 27 endpoints against the **historical PA3 contract**. Strict value matching, full screen coverage in all four modes, and formal W3C validation of rendered HTML were not verified.
- The mock’s published fixture does not support creating, saving, or publishing a campaign draft. Executive results display application IDs, and the separate PA3 screened-out fixture is not part of the Executive review list. CV reads serve demo data rather than durable uploads.
- The current [API contract](docs/api/README.md) targets PA4. The preserved mock and client do not establish live coverage for the revised draft workflow, studentB and A04 seed, duplicate `409`, or PA4 session expiry handling.

## Changes

- 2026-11-30: Recorded the resolved D2–D7 technical choices and D8 pending in section 5, and updated the lifecycle not-done line. Why: keep FRONTEND's decisions and not-done items truthful after the contract finalization. Cross-file owner edits and live checks remain pending.

- 2026-11-30: Added section 5 rows for decisions B, C and D as team assumptions with no product-owner post cited (step 1). Why: keep the decisions cited and labelled. No route, endpoint or not-done item changed.

- 2026-11-30: Step 5. Added route components InterviewSetupRoute, ApplicationReviewRoute, ResultsRoute, InterviewListRoute and InterviewDetailRoute in client/src/app/FeatureRoutes.jsx, and screen shells for C4, C7, C10 and C11 under client/src/features/. The routes are NOT registered in App.jsx yet (needs My's agreement), so /exec/campaigns/current/interview-setup, /applications, /exec/campaigns/current/results, /interviews and /interviews/:interviewId still show the placeholder panel. Why: step 5 plumbing; screen content is steps 6 to 9.

- 2026-12-06: Replaced outdated setup and integration status with the actual PA3 run instructions, routes, verification evidence, and known limits. Kept the current contract target separate from the PA3 mock baseline.

## PA4 — scheduling and expired sessions (2026-12-07)

The Express scheduling endpoints persist drafts and confirmed interviews. Shared authenticated requests, including protected CV reads, invalidate a rejected session and navigate to sign-in with a message; re-sign-in safely restores the requested allowed route. The rebuilt preview was tested with a real Express restart and a different JWT signing secret. The current-campaign endpoint from P06 is still required for the full schedule screen walkthrough. See [verification](checks/pa4/MY-P10-P11-GREEN.md).

## December 7 PA4 integration verification

The retained routes now run against the integrated Express backend: campaign draft/publication, real multipart submission and own applications/CVs, setup/review, scheduling/confirmation, assessments, results and notifications. Existing auth/session/API/router work from My is preserved. Rebuilt client/dist is included; the built-preview C1-C11 and restart/session walkthrough passed 30/30 harness checks with external browser traffic blocked. [Acceptance and exact limits](checks/pa4/THUY-MERGED-ACCEPTANCE.md), [handoff](docs/handoffs/pa4/INTEGRATION-HANDOFF.md). This supersedes older backend-integration-pending statements for these verified flows; it does not claim every visual/error permutation or OS-level isolation.

December 7 remediation: application validation now checks actual PDF header bytes before POST and permits real PDF content independently of filename/MIME. Rebuilt dist and the final real-browser regression passed 41/41, including HTML refusal, a real PDF named index.js, all explicit schedule refusal displays and restart/session checks. See checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md.

## PA6 organization update - December 15, 2026

The current Express-backed client is organized under pages/, components/, context/, api/, styles/ and utils/. The old top-level PA3 status describes the historical baseline only. BrowserRouter, shared auth/session handling, relative /api and all route paths are retained. See docs/api-architecture.md for the current map.


## PA6 public website - December 15, 2026

Home (`/`), Recruitment (`/recruitment`), About Us (`/about`) and sign-in (`/login`) share the public design system. `/sign-in` remains a compatibility route. Authenticated workspaces retain their existing layouts and role guards. Design measurements, font licensing/substitution, tokens and original illustration sources are in [DESIGN.md](DESIGN.md).

Public pages use `PublicCampaignContext` and anonymous `GET /api/campaigns/current` requests, including when an Executive is signed in. Only a published response is rendered; there is no local campaign fixture or public draft preview. Recruitment uses the API’s `acceptingApplications`, not a client date calculation. Dates remain advertised dates in Asia/Saigon under the existing D2 convention. Apply links carry the encoded position through `/login?next=…`; `allowedDestination` retains its role and same-origin checks. Existing backend 401 handling now uses `/login`. No registration or account-recovery feature was introduced.

`components/public/Ui.jsx` supplies shared buttons, fields, disclosure, layout, status, card and native modal primitives; `PublicLayout.jsx` supplies navigation/footer. `pages/public/PublicPages.jsx` contains presentation pages. The CSS is scoped to `.cf-public` to preserve workspace styles. DM Sans is bundled for offline use, without a new package dependency.

Local verification and remaining limits are recorded in [the public website review](checks/pa6/public-website/review.md). These are uncommitted working-tree checks, not release, exact-tag or submission evidence.

## PA6 functional pages and handlers - December 15, 2026

The project brief's three core screens are the Executive's Campaign → Application Review → Interview Scheduling. Public Home/Recruitment/About are additional entry/presentation pages. See [the page/handler/API map](docs/planning/PA6-SCREEN-MODULES.md) for the exact F1–F11 mapping and source paths.

Each route now imports its own page; the former central `app/FeatureRoutes.jsx` and grouped public/applicant/campaign/interviewer page files were split. Data loading and actions live in each module's `use*.js` handlers, reusable views in named components, and pure helpers in `utils/`. Authentication still uses one shared AuthContext and role guard. Public navigation remains three links; signed-in workspaces have their own role-specific navigation.

Executive home now exposes the real workflow. Campaign publication provides Applications/setup/public-view links. Review counts distinct applicants separately, preserves filters and restores focus after closing details, and disables notes/screening writes after confirmed scheduling. Scheduling disables confirmation while the API reports blockers and asks for an explicit final confirmation after showing the lock/visibility consequences. The API remains the authority for availability/conflicts/locks; no endpoint, payload, rule or seed was changed.

Checks and synthetic fixture boundaries for this change are recorded separately in [page module verification](checks/pa6/page-modules/review.md). Earlier cleanup/public-website evidence remains historical to its own source snapshot.

## PA6 API clients by module - December 15, 2026

FitLife-style API boundaries are now explicit under `client/src/api/`: auth, campaigns, applications/review, interview setup, interviews/assessment, scheduling and results. They own the current endpoint/method/payload construction; the page hooks own state and orchestration, and the shared HTTP client still handles JSON/multipart errors and 401 invalidation. Anonymous public campaign reads remain anonymous. Generic resource reads continue to use shared paths and the abortable resource hook; private CV object-URL handling remains specialized in `api/cv.js`.

No role-picker authentication, global cross-account data cache, new UI dependency or backend endpoint was adopted from the reference. That revision used React/BrowserRouter/Vite/plain CSS. See [adaptation review](checks/pa6/fitlife-adaptation/review.md) for the exact checks.

## Profile menu and seeded demo - December 15, 2026

The public and workspace headers now share the Profile icon. Its popup offers the current account, My workspace, Sign out and provided-account suggestions for Applicant/Executive/Interviewer. Choosing a suggestion opens the real sign-in form and prefills only a fictional email; the password remains empty. Switching clears the old session, preserves a next destination only if allowed for that role, and cancels any pending old sign-in. No registration or client-side role grant is added. Other provided accounts can be entered in the editable email field using the existing five-account table above.

A new isolated local demo database was created and seeded instead of reading/backing up/resetting the previously configured database. Private server/.env now selects that demo database and its own upload directory. Exact sanitized setup/verification is in [profile/seed review](checks/pa6/profile-seed/review.md). Root commands are `npm run db:migrate` and `npm run db:seed`; seed is an explicit reset for your verified disposable target. No extra migration is needed for a profile UI or these existing fixture records.

### December 15, 2026 - Simplify the Profile popup

The Profile popup now has only Sign in for visitors, or account details, My workspace and Sign out for signed-in users. The Switch account/Sign in as section and role-choice buttons were removed at the user's request. The Profile icon uses the ClubFlow orange brand token with a dark glyph. Provided accounts and real password sign-in remain available through the normal login form.


## Role Overview landing pages - December 15, 2026

Executive now lands on Overview at `/exec`; Interviewer lands on Overview at `/interviewer`, with `/interviews` retained as the full assigned list. For these two authenticated roles, `/` redirects to their Overview and public navigation shows Overview in place of Home. Guests and Applicants retain public Home. Profile's My workspace and the workspace wordmark follow the role's landing page. Existing sign-in next destinations remain role-validated.

`pages/executive/ExecutiveOverviewPage.jsx` and `useExecutiveOverview.js` read the current campaign and its existing authorized applications/schedule/results endpoints. Counters distinguish applications from unique applicants, pending CV review, shortlisted records, valid draft placements, confirmed interviews, unassigned/conflict rows, submitted assessments and saved versus published decisions.

`pages/interviewer/InterviewerOverviewPage.jsx` and `useInterviewerOverview.js` use only `GET /api/interviews/mine` for overview data. They show own assignment/applicant/assessment counts and a pending-assessment queue linking to existing details. No global Executive list or screening notes are requested. No browser-clock-based attendance/completion counts are inferred.

`components/overview/OverviewStats.jsx` is reused by both roles; `utils/overview.js` owns pure derivation. Each resource has loading/error/retry handling; a failed read is not shown as a successful zero. Refresh reloads current statistics. No new backend endpoint, seed, migration, persistent analytics or chart module was added. Verification and limitations: checks/pa6/overview/review.md.
