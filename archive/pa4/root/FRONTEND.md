# ClubFlow — PA3 Front-End

**Status:** The React client has API-backed routes for all three roles and runs against the PA3 in-memory mock. The mock starts with a published campaign; the campaign editor can read and preview that campaign, but the mock does not support the draft-save and publication flow.

## 1. Team

| Full name | Student ID | PA3 work allocation |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Auth (C2), scheduling and confirmation (C8/C9), integration |
| Nguyễn Trần Phương Thuý | 24127248 | Visitor/campaign (C1/C3), applicant submission and own views (C5/C6), applicant results (C11) |
| Nguyễn Hoàng Tiến | 24127308 | Interview setup (C4), review (C7), assessments (C10), Executive results (C11) |

See [team work allocation and handoffs](archive/pa3/docs/planning/TEAM-WORK.md) for the original split.

## 2. Run and preview

Use Node `^20.19.0 || >=22.12.0`. From the repository root:

```sh
node mock/server.mjs
```

In another terminal:

```sh
cd client
npm ci
npm run dev
```

Open the Vite URL, normally `http://127.0.0.1:5173`. For a production preview, run from `client/`:

```sh
npm run build
npx vite preview --host 127.0.0.1
```

Preview normally opens at `http://127.0.0.1:4173` and serves `client/dist/`. Both Vite modes proxy `/api` to `http://localhost:3001`.

The mock needs no dependency install. Set `MOCK_MODE` before starting it: `normal` (~150 ms), `slow` (~2 s), `error` (API 500 except sign-in), or `empty` (lists in successful 200 JSON responses become empty). Restart the process to change modes; in-memory workflow changes reset, but demo tokens remain valid. With `MOCK_NOW` unset, the fixture starts open, generation advances the clock to closing, and confirmation advances it to the end of the interview window. Setting `MOCK_NOW` to an ISO timestamp freezes that clock.

## 3. Demo accounts

The PA3 mock supports `exec`, `studentA`, `int-content`, and `int-comms`. The `studentB` row is retained for the PA4 contract checker; that account cannot sign in to the PA3 mock.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| exec | Executive | exec@clubflow.test | exec-demo |
| studentA | Applicant | studenta@clubflow.test | studenta-demo |
| studentB | Applicant | studentb@clubflow.test | studentb-demo |
| int-content | Interviewer (Content) | int-content@clubflow.test | int-content-demo |
| int-comms | Interviewer (Communications) | int-comms@clubflow.test | int-comms-demo |

The client keeps the user and token in shared auth context backed by `sessionStorage`. Signing out clears both. Signed-out visits to protected paths go to sign-in and can return to the requested path if the signed-in role permits it.

## 4. Routes, roles, steps and endpoints

The mock starts with `CF-2026-01` and studentA’s A01 and A02. Campaign-scoped Executive screens resolve the campaign ID through `GET /api/campaigns/current`. In the endpoint column, `C` stands for `/api/campaigns/:campaignId` and `A` for `/api/applications/:applicationId`.

| Browser path | Access | Steps | API calls and prerequisites |
|---|---|---|---|
| `/` | Public | C1 | `GET /api/campaigns/current`; shows the published campaign |
| `/sign-in` | Public | C2 | `POST /api/auth/login` |
| `/exec` | Executive | C2 | Workspace navigation; no API call |
| `/exec/campaigns/current` | Executive | C3 | `GET /api/campaigns/current`; editor has save and publish adapters, but the published mock fixture is read-only |
| `/exec/campaigns/current/interview-setup` | Executive | C4 | `GET`/`PUT C/interview-setup` |
| `/exec/campaigns/current/applications` | Executive | C7 | `GET C/applications`, `GET A`, `PATCH A/review`, `GET A/cv` |
| `/exec/campaigns/current/schedule` | Executive | C8/C9 | `GET C/interview-setup`, `GET`/`PUT C/schedule`, `POST C/schedule/generate`, `/validate`, and `/confirm` under `C/schedule` |
| `/exec/campaigns/current/results` | Executive | C11 | `GET C/results`, `PATCH A/result`, `POST C/results/publish`; publication needs confirmation, assessments, and decisions |
| `/apply/design-member` | Applicant | C5 | Example of `/apply/:positionId`; `GET /api/campaigns/current`, `GET /api/applications/mine`, `GET C/interview-slots`, `POST C/applications` |
| `/applications` | Applicant | C6 | `GET /api/applications/mine`; own applications only |
| `/applications/A01` | Applicant | C6/C11 | Example of `/applications/:applicationId`; `GET /api/applications/mine/:applicationId`; interview after C9, result after C11 |
| `/notifications` | Applicant | C11 | `GET /api/notifications/mine`; starts empty, populated after publication |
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
| Plain CSS and React form state | — | Bundled styles and forms without a CSS or form library |

## 7. Verification and known limits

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
