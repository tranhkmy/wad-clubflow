# ClubFlow — PA3 Front-End

**Status:** Buildable scaffold plus implemented standalone Thuý campaign/applicant components, November 29, 2026 (Asia/Saigon). The user explicitly left auth/mock/router integration to My; routed/API-backed C1–C11 is not implemented.

## 1. Team

| Full name | Student ID | Proposed PA3 responsibility |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Shared foundation/auth (C2), scheduling/confirmation (C8/C9), integration and final build |
| Nguyễn Trần Phương Thuý | 24127248 | Visitor/campaign (C1/C3), application/own views (C5/C6), applicant results/notification (C11) |
| Nguyễn Hoàng Tiến | 24127308 | Interview setup (C4), review (C7), interviewer assessments (C10), Executive results (C11) |

Detailed ownership, contract/fixture work and handoff checks: [docs/planning/TEAM-WORK.md](docs/planning/TEAM-WORK.md). This allocation follows the existing plan; individual member confirmation is pending.

## 2. Run and preview instructions

The client requires Node `^20.19.0 || >=22.12.0`; checked locally with Node 24.17.0 and npm 11.13.0. From the repository root:

```sh
cd client
npm ci
npm run dev
```

Open the local address Vite prints (normally http://127.0.0.1:5173). It currently shows the setup page only.

```sh
# from client/
npm run build
npx vite preview --host 127.0.0.1
```

Preview normally runs at http://127.0.0.1:4173. `client/dist/` contains the build. Both development and preview forward `/api` to `http://localhost:3001`.

The mock is not implemented. After the reviewed contract and mock are ready, use a separate terminal from the repository root:

```sh
node mock/server.mjs
```

That future command is not runnable yet. The original checker is available now:

```sh
node contract-check.mjs --help
# After the complete contract and a freshly started mock exist:
node contract-check.mjs --repo .
```

Use MOCK_MODE normal/slow/error/empty when the mock is implemented and restart it before each full checker run. See contract-check-README.md for syntax and comparison limits.

The historical PA2 prototype is now in archive/pa2/; see its PROTOTYPE.md.

## 3. Demo accounts

No PA3 account is implemented. The user accepted these proposed credentials for Thuý's contract draft/team review on November 29; My's login resource now has a review draft; shared acceptance and the actual mock remain pending. This table does not claim working sign-in.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| exec | Executive | exec@clubflow.test | exec-demo |
| studentA | Applicant | studenta@clubflow.test | studenta-demo |
| int-content | Interviewer (Content) | int-content@clubflow.test | int-content-demo |
| int-comms | Interviewer (Communications) | int-comms@clubflow.test | int-comms-demo |

No simulated identity appears in components. See docs/handoffs/thuy/README.md for dependencies before examples can run.

## 4. Routes, roles, steps and endpoints

| Browser path | Access | C1–C11 steps | Endpoints | Current behavior |
|---|---|---|---|---|
| `/` | Public | None yet | None | Development setup page; C1 not implemented |
| Unknown paths | Public | None | None | React not-found component |

The transport check confirms direct paths receive the Vite HTML fallback. Rendered-browser routing/Back and all three viewport checks have not been run. The proposed business-route inventory remains in docs/planning/PA3-IMPLEMENTATION-PLAN.md D0.7; add routes here only as implemented, with startup IDs and any after-C9/C11 prerequisite.

## 5. Product-owner decisions and team technical choices

| Decision | Status | Evidence |
|---|---|---|
| Prepare PA3 workspace and work allocation | Requested | Actual prompt in brief.md: `rồi set up đi r xem cả 3 thành viên phải làm gì` |
| BrowserRouter + plain CSS | Selected by the user on November 29 | Actual response in brief.md: `BrowserRouter + CSS thuần (đề xuất)` |
| Optional libraries | None added | Package manifest contains only React/React DOM/React Router and Vite |
| Accounts/shared error envelope | Accepted for Thuý draft review; shared integration pending | User selection in brief.md |
| Business routes/lifecycle | Startup published/open and scripted progression decided (D2); 02/05 owner edits pending | docs/planning/CONTRACT-INTEGRATION.md; docs/handoffs/thuy/EXAMPLE-LEDGER.md |
| Duplicate/submission precedence | Team technical decision (D3), November 30 | closed/locked 409 before duplicate lookup; UI opens existing via GET; 04 wording edit pending Thuý |
| Slot-change handling | Team technical decision (D4), November 30 | 409 CONFLICT; no silent migration |
| Schedule tie order | Team technical decision (D5), November 30 | submittedAt then id; slots chronological; interviewer id; room id |
| Completed interview and assessment rules | Team technical decision (D6), November 30; product-owner completion clarification pending (D8) | now >= endsAt; notes 1–1000 characters trimmed; identical retry 200; different second assessment 409 |
| Result publication and post-publication edits | Team technical decision (D7), November 30 | screened-out A03 gets a decision without interview/assessment; identical republish 200; post-publication edits 409; unpublished edits allowed |
| Applicant rejection/under-review text and notification details | Pending product-owner post (D8) | No owner answer supplied |
| Closure on schedule generation (B) | Team assumption, no product-owner post cited | docs/api/02-campaigns.md closure note; closesAt is the advertised deadline |
| Publish validation example is a non-executable shape (C) | Team decision, November 30; the executable impossible-date 400 still has to move onto the published PUT | docs/api/02-campaigns.md |
| Confirmation advances to after-interviews (D) | Team assumption, no product-owner post cited | docs/api/05-schedule.md mock progression note |
| Cross-file 02/05/04/08 edits | Pending My/Thuý review | docs/planning/CONTRACT-INTEGRATION.md |

For open product behavior, cite real post links and answers from the course product owners (final brief section 6). Technical stack selection does not approve product behavior. Confirmed-schedule access restrictions already come from the brief. The D2–D7 rows are team technical decisions for the mock/client, not product-owner answers; D8 remains pending.

## 6. Libraries

| Package / approach | Installed version | Purpose |
|---|---|---|
| react | 19.3.1 | Required React UI |
| react-dom | 19.3.1 | Render React into the browser |
| react-router-dom | 7.18.7 | Required router; selected BrowserRouter |
| vite | 8.4.0 | Required dev server, production build and preview |
| Plain CSS | Not a package | User-selected styling; bundled locally |

Versions were checked against npm metadata and locked in client/package-lock.json. No form/UI/icon/testing library was added. Vite handles the JSX used here without a separate React plugin. Build completes with dependency warnings about React Router's `use client` directives; warnings are retained and documented in checks/pa3/PA3-SCAFFOLD.md.

## 7. Not done and verification

- All-member resource drafts now define 27 endpoints across 8 files, with request/answer examples. The 2026-11-30 team decisions resolved Tiến's C4/C7/C10 rules; cross-file 02/05/04/08 edits, mock and live verification remain pending; see docs/planning/CONTRACT-INTEGRATION.md.
- Thuý components now implement campaign viewing/editing, applicant submission/list/detail/notifications and local form/data-state behavior via props/callbacks. See [component integration](docs/handoffs/thuy/COMPONENT-INTEGRATION.md). The user chose component-only scope; no route, auth/API/mock integration or live C1–C11 completion is claimed.
- Model checks (7) and browser component checks (61) passed; build of both new feature entries and existing scaffold passed. Harness screenshots/results are in checks/pa3/THUY-COMPONENTS.md and adjacent files. The production dist still shows the setup page because router changes were expressly left to My.
- mock/server.mjs, fixtures, auth context/guards and real API state handling remain unimplemented. Rendered component checks do not establish the final app's role/route/flow behavior.
- Build/npm ci, dev/preview HTTP fallback, asset serving and proxy transport checks passed. Proxy used a temporary probe service, not a ClubFlow mock. See checks/pa3/PA3-SCAFFOLD.md and checks/pa3/pa3-scaffold-checks.json.
- Browser role/navigation/form/responsive checks, main-flow contract execution and W3C rendered HTML remain untested. No PA3 feature score or archive readiness claimed.
- Official PDFs are in docs/assignment; supplied checker and README are at root. Deadline: November 30, 2026, 22:00 Asia/Saigon.
- Existing PA2 checks/screenshots are preserved under archive/pa2/ and remain historical evidence only. No real persistence, production security or external notifications are claimed.

## My integration update — after PR #8

Start the fixture mock with `MOCK_NOW=2026-11-29T09:00:00+07:00 node mock/server.mjs` to demo an open campaign, or use `MOCK_NOW=2026-11-30T18:05:00+07:00` for schedule confirmation. Start Vite in a separate terminal. See [My's verification](checks/pa3/MY-C2-C8-C9.md).

| Path | Role | Current behavior |
|---|---|---|
| / | Public | Published campaign from mock |
| /sign-in | Public | Demo auth and protected return |
| /exec/campaigns/current | Executive | Thuý editor connected to API adapter, fixture is published and read-only |
| /apply/:positionId | Applicant | Campaign, own applications and slot reads, existing application redirect |
| /applications and /applications/:applicationId | Applicant | Scoped own views and confirmed schedule projection |
| /notifications | Applicant | Empty notification state from the mock |
| /exec/campaigns/current/schedule | Executive | Generate, validate, edit, save, export and confirm fixture schedule |

Campaign writes, new application submission, CV retrieval, live C4/C7 data, interviewer screens, and result publication remain integration work. The original setup notes above describe the earlier checkpoint.

## Changes

- 2026-11-30: Recorded the resolved D2–D7 technical choices and D8 pending in section 5, and updated the lifecycle not-done line. Why: keep FRONTEND's decisions and not-done items truthful after the contract finalization. Cross-file owner edits and live checks remain pending.

- 2026-11-30: Added section 5 rows for decisions B, C and D as team assumptions with no product-owner post cited (step 1). Why: keep the decisions cited and labelled. No route, endpoint or not-done item changed.

## 2026-11-30 — Scheduling integration update

The mock accepts Executive interview setup and review updates. Schedule generation uses the saved setup and current shortlist. Confirmation locks both updates.

The C4/C7 React screens still need to be connected and verified in the browser. See [integration checks](checks/pa3/MY-C4-C7-INTEGRATION.md).

- 2026-11-30: Step 5. Added route components InterviewSetupRoute, ApplicationReviewRoute, ResultsRoute, InterviewListRoute and InterviewDetailRoute in client/src/app/FeatureRoutes.jsx, and screen shells for C4, C7, C10 and C11 under client/src/features/. The routes are NOT registered in App.jsx yet (needs My's agreement), so /exec/campaigns/current/interview-setup, /applications, /exec/campaigns/current/results, /interviews and /interviews/:interviewId still show the placeholder panel. Why: step 5 plumbing; screen content is steps 6 to 9.

## 8. Tiến screens, steps 6-9 (2026-11-30)

| Browser path | Access | Steps | Endpoints | Status |
|---|---|---|---|---|
| /exec/campaigns/current/interview-setup | Executive | C4 | GET/PUT /api/campaigns/:id/interview-setup; GET /api/campaigns/current | Built; browser checks not run |
| /exec/campaigns/current/applications | Executive | C7 | GET /api/campaigns/:id/applications; GET /api/applications/:id; PATCH /api/applications/:id/review; GET /api/applications/:id/cv | Built; A03 missing from the mock review list |
| /exec/campaigns/current/results | Executive | C11 | GET /api/campaigns/:id/results; PATCH /api/applications/:id/result; POST /api/campaigns/:id/results/publish | Built; results show application IDs only |
| /interviews | Interviewer | C10 | GET /api/interviews/mine | Built |
| /interviews/:interviewId | Interviewer | C10 | GET /api/interviews/:id; GET /api/applications/:id/cv; PUT /api/interviews/:id/assessment | Built |

Not done: browser route checks (direct open, reload, Back, 360/768/1280 px), the four MOCK_MODE runs through the UI, W3C validation, and the mock gap for A03 in the review list. The UI cannot reach a fresh mock on port 3001 while PID 38440 holds it.

## Final verification update (2026-11-30)

This update supersedes earlier status notes for the tested configuration: main at `5bf5e44` with the full-check patch applied.

- The production build and Vite preview passed. All four demo accounts signed in, and the normal-mode route audit checked 360, 768 and 1280 px with external browser requests blocked. Assigned interview details opened after schedule confirmation.
- Preview smoke checks passed in normal, slow, error and empty modes. In normal mode, submitting a new Design application with a PDF opened A03.
- The official default checker passed 88/88 examples on a freshly started mock, with examples for all 27 indexed endpoints. See [FULL-CHECK.md](checks/pa3/FULL-CHECK.md).
- The mock starts with a published campaign. Creating, saving and publishing a new draft remain incomplete. The publication example checks the unknown-campaign response. Strict value matching, full screen coverage in every mode and formal rendered HTML validation were not verified.
