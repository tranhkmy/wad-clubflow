# ClubFlow API contract

**Status:** The [PA3 React client](../../FRONTEND.md) runs against the in-memory mock. The mock serves the published campaign and supports demo sign-in, applications, review, scheduling, assessments, results, and notifications. The examples below target PA4; live verification is deferred. See [the integration record](../planning/CONTRACT-INTEGRATION.md) for historical decisions.

## Base path and identity

Base `/api`; front end calls relative paths only. Authenticated requests send `Authorization: Bearer <token>`. Role strings: executive/applicant/interviewer; never infer role/identity from URLs or client-submitted user IDs. Resolve `{{token:<name>}}` by signing in with the corresponding account from [FRONTEND.md](../../FRONTEND.md) and using the returned token. PA4 uses JWTs; literal `token-*` values in examples are illustrative mock values.

JSON uses application/json except multipart application upload. CV bytes use application/pdf. ISO timestamps include explicit offsets; date/time windows use Asia/Saigon. Counts derive from API records; no client sample entities or role identity. No production security, durable persistence or external delivery claimed.

## Shared error shape

Always `{error:{code:string,message:string,fields:object}}`. fields is {} for non-field failures; validation has one string per input path (including indexed rows). Unrecognized body keys/types are 400 rather than silently changing read-only fields. Supported query parameters must be documented; these drafts generally use no query and client-side list filtering. No request body is required for explicitly bodyless POST actions.

```json
{"error":{"code":"VALIDATION_ERROR","message":"Correct the highlighted fields.","fields":{"motivation":"Use at most 300 words."}}}
```

| Status | Code | Default message / field details |
|---|---|---|
| 400 | VALIDATION_ERROR | Correct the highlighted fields.; one message per invalid input key |
| 401 | UNAUTHORIZED | Sign in to continue.; fields:{} |
| 401 | INVALID_CREDENTIALS | Email or password is incorrect.; fields:{} |
| 403 | FORBIDDEN | This action is not available for your role.; fields:{} |
| 404 | NOT_FOUND | Resource not found.; resource-specific generic wording documented below |
| 409 | CAMPAIGN_CLOSED | This campaign is closed for applications.; fields:{} |
| 409 | CAMPAIGN_LOCKED | This campaign is read-only after schedule confirmation.; fields:{} |
| 409 | APPLICATION_EXISTS | You already have an application for this position.; `error.applicationId` and `fields.positionId` |
| 409 | CONFLICT | Resolve the conflicting resource references.; relevant fields named |
| 409 | SCHEDULE_NOT_READY | The schedule cannot be confirmed yet.; campaign/assignments/application IDs in fields |
| 409 | INTERVIEW_NOT_COMPLETED | The interview has not completed yet.; fields:{} |
| 409 | ASSESSMENT_EXISTS | This interview already has an assessment.; fields:{} |
| 409 | RESULTS_NOT_READY | Results cannot be published yet.; applications.<id> field reasons |
| 409 | RESULTS_PUBLISHED | Published results cannot be edited.; fields:{} |
| 500 | INTERNAL_ERROR | The request could not be completed. Try again.; fields:{} |

404 messages: Application not found. / Campaign not found. / Interview not found. / CV not found. as appropriate. Unknown and inaccessible records use the same resource message; no other owner's existence/identity is disclosed. All resource error statuses inherit this envelope unless an exact more specific field/message example is shown. Mock error mode 500 does not revoke tokens.

R3: submitting again for the same open position returns `409 APPLICATION_EXISTS` with the caller's existing application ID (`A01` in the example) and `fields.positionId`. Closed/locked checks precede duplicate lookup. The client can use the ID to open the existing own application. Submitting for another position is allowed.

## PA4 fresh seed, lifecycle and action policies

- The fresh seed starts at `APP_TODAY=2026-11-29T09:00:00+07:00` with a published, open campaign and complete interview setup. StudentA owns submitted A01 (Content) and A02 (Communications); studentB owns rejected A03 (Design). Only file 04 creates A04 for studentA's separate Design submission. A01's seeded screening note is Executive-only. No schedule, assessment, final decision or notification is seeded.
- The Executive can save a published, unconfirmed campaign back to draft and publish a complete draft. An incomplete publish returns 400 without changing the draft. `PUT /api/campaigns/current` can create a draft if none exists; the workspace uses POST /api/campaigns for explicit creation. Confirmation locks campaign configuration.
- D2: generation closes applications at `2026-11-30T18:00:00+07:00`. Confirmation records that instant and advances the example clock to `2026-12-01T10:00:00+07:00`. Results publication occurs at `2026-12-01T10:05:00+07:00`. No test-clock or reset endpoint.
- D4: slot/date/window/duration changes that would invalidate existing application or schedule references return 409 CONFLICT; no silent migration.
- D5: generation tie order is submittedAt then id; slots chronological; interviewer id; room id.
- D6: interview completion is server time >= endsAt; notes 1–1000 characters after trimming; identical retry 200, different second assessment 409 ASSESSMENT_EXISTS.
- D7: screened-out A03 requires a decision but no interview/assessment; identical republish returns 200; post-publication edits return 409 RESULTS_PUBLISHED; unpublished edits are allowed.
- D8: product-owner wording is still pending; no citation or link is invented.

These scenario conventions do not claim product-owner approval.

## Endpoint index — all resource drafts

| Method | Path | Permitted roles | Resource file |
|---|---|---|---|
| POST | /api/auth/login | Public | [01-auth.md](01-auth.md) |
| GET | /api/campaigns | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns/:campaignId/close | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns/:campaignId/archive | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns/:campaignId/cancel | Executive | [02-campaigns.md](02-campaigns.md) |
| GET | /api/campaigns/current | Visitor and authenticated roles; visibility applies | [02-campaigns.md](02-campaigns.md) |
| GET | /api/campaigns/:campaignId | Executive | [02-campaigns.md](02-campaigns.md) |
| PUT | /api/campaigns/current | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns/:campaignId/publish | Executive | [02-campaigns.md](02-campaigns.md) |
| GET | /api/campaigns/:campaignId/interview-setup | Executive | [03-interview-setup.md](03-interview-setup.md) |
| PUT | /api/campaigns/:campaignId/interview-setup | Executive | [03-interview-setup.md](03-interview-setup.md) |
| GET | /api/campaigns/:campaignId/interview-slots | Applicant | [03-interview-setup.md](03-interview-setup.md) |
| GET | /api/applications/mine | Applicant (owner only) | [04-applications.md](04-applications.md) |
| GET | /api/applications/mine/:applicationId | Applicant (owner only) | [04-applications.md](04-applications.md) |
| POST | /api/campaigns/:campaignId/applications | Applicant | [04-applications.md](04-applications.md) |
| GET | /api/campaigns/:campaignId/applications | Executive | [04-applications.md](04-applications.md) |
| GET | /api/applications/:applicationId | Executive | [04-applications.md](04-applications.md) |
| PATCH | /api/applications/:applicationId/review | Executive | [04-applications.md](04-applications.md) |
| GET | /api/applications/:applicationId/cv | Executive; owning Applicant; confirmed assigned Interviewer | [04-applications.md](04-applications.md) |
| GET | /api/campaigns/:campaignId/schedule | Executive | [05-schedule.md](05-schedule.md) |
| POST | /api/campaigns/:campaignId/schedule/generate | Executive | [05-schedule.md](05-schedule.md) |
| POST | /api/campaigns/:campaignId/schedule/validate | Executive | [05-schedule.md](05-schedule.md) |
| PUT | /api/campaigns/:campaignId/schedule | Executive | [05-schedule.md](05-schedule.md) |
| POST | /api/campaigns/:campaignId/schedule/confirm | Executive | [05-schedule.md](05-schedule.md) |
| GET | /api/interviews/history | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/interviews/history/:campaignId | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/interviews/mine | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/interviews/:interviewId | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| PUT | /api/interviews/:interviewId/assessment | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/campaigns/:campaignId/results | Executive | [07-results.md](07-results.md) |
| PATCH | /api/applications/:applicationId/result | Executive | [07-results.md](07-results.md) |
| POST | /api/campaigns/:campaignId/results/publish | Executive | [07-results.md](07-results.md) |
| GET | /api/notifications/mine | Applicant (owner only) | [08-notifications.md](08-notifications.md) |

## Single source and mode rules

C4 owns the one date/duration/slot catalogue used in C5/C8. C7 review notes appear only in Executive projections. C9 locks configuration/submissions/screening/schedule but permits subsequent assessment/outcome workflow writes. C11 publication exposes only each user's own result/notification; no unpublished decisions leak.

The PA3 mock supports `normal`, `slow`, `error`, and `empty`, resets fixture state on restart, and issues stable demo tokens. It does not save or publish campaign drafts, does not provide the `studentB` account, and answers an open same-position duplicate with `200` and `created: false`. PA4 persistence across ordinary restarts is a requirement, not implemented behavior.

## Execution order and current limits

The [88/88 live PA3 baseline](../../archive/pa3/checks/FULL-CHECK.md) used the PA3 contract revision. The [current static check](../../checks/pa4/STEP-2-CONTRACTS.md) covers 118 pairs across 27 endpoints and sends no live requests. Do not use the revised examples as a live acceptance check for the preserved PA3 mock.

For PA4, stop the API, reseed and restart before **each** resource file. Run `node contract-check.mjs --repo . --only <file.md>` against that fresh instance. Each file executes its examples top to bottom and supplies its own prerequisite requests where needed. Do not run the stateful files as one sequence: for example, A04 from 04 must not carry into 05–08. Labelled non-executable shapes are illustrative and are not HTTP pairs.

## Changes

- 2026-11-29: Created planning skeleton during setup.
- 2026-11-29: Added eight Thuý draft endpoints, user-accepted-for-review error/account conventions, privacy/mode rules and explicit integration gates. No mock/client code changed; contract completeness/live sequence remain pending.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: User requested contracts for My/Tiến too. Expanded index to 27 endpoint drafts; added auth/setup/review/CV/schedule/interview/result definitions and shared error codes. Updated own-result examples and privacy/shared interfaces; unresolved lifecycle/policies remain explicit. No mock/client implementation or teammate approval fabricated.

- 2026-11-30: Recorded the team decisions D2–D7 and D8 pending; resolved the duplicate closed/locked precedence as closed/locked 409 before duplicate lookup with GET-to-open-existing; documented the scripted clock and noted that the cross-file 02/05 edits and the 04 APP-CLOSED move still need My/Thuý review. Why: unblock the mock/client phase without inventing product-owner answers. No mock/client changes.

- 2026-11-30: Fixed the POST /api/campaigns/:campaignId/applications role from Executive to Applicant, matching 04-applications.md and C5 (applicants submit; Executive reviews). Why: the mock and client would otherwise follow a wrong role. No other endpoint row changed.

- 2026-12-04: Documented per-file execution from a fresh seed, the campaign lifecycle and clock progression, studentB's seeded A03 and studentA's new A04. Added the R3 `409 APPLICATION_EXISTS` response and its precedence rules, and distinguished the PA3 mock from the PA4 API target and JWT handling.

- 2026-12-06: Described the implemented PA3 client/mock and clarified which behaviors and checks belong to that baseline. No endpoints, schemas, examples, or fresh-seed prerequisites changed.

- 2026-12-06: Updated the historical PA3 evidence link after the user-requested archive move. Endpoint definitions, examples and fresh-seed prerequisites are unchanged.

- 2026-12-28: Recorded class-demo routing in the [deployment runbook](../../checks/deploy/review.md). The planned Vercel rewrite preserves `/api` and leaves all Express paths, response shapes and access rules unchanged. The local smoke script now checks both SPA deep links and API routing; the hosted rewrite and live results are pending.

- 2026-12-28: Configured the Vercel rewrite in `client/vercel.json` for the verified demo tunnel. It preserves `/api` ahead of the SPA fallback. Vercel redeployment and live smoke verification are pending; no endpoint or test assertion changed.

- 2026-12-29: Index season management, cancellation and assigned history.
