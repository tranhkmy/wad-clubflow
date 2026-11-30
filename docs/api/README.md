# ClubFlow API contract — full resource review draft

**Status:** Resource drafts cover all three members' C1–C11 interfaces. The 2026-11-30 team decisions for Tiến's C4/C7/C10 resources are recorded; cross-file edits in 02/05 and the shared lifecycle still need My/Thuý review. This is not final group/product-owner approval or a live-verified executable contract. No mock/server.mjs or feature caller exists. See [CONTRACT-INTEGRATION.md](../planning/CONTRACT-INTEGRATION.md).

## Base path and identity

Base `/api`; front end calls relative paths only. Authenticated requests send `Authorization: Bearer <token>`. Role strings: executive/applicant/interviewer; never infer role/identity from URLs or client-submitted user IDs. [01-auth.md](01-auth.md) defines login and stable mock token bindings. FRONTEND.md contains the proposed demo-account table accepted by the user for group review. Stable tokens survive restarts across four mock modes.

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
| 409 | CONFLICT | Resolve the conflicting resource references.; relevant fields named |
| 409 | SCHEDULE_NOT_READY | The schedule cannot be confirmed yet.; campaign/assignments/application IDs in fields |
| 409 | INTERVIEW_NOT_COMPLETED | The interview has not completed yet.; fields:{} |
| 409 | ASSESSMENT_EXISTS | This interview already has an assessment.; fields:{} |
| 409 | RESULTS_NOT_READY | Results cannot be published yet.; applications.<id> field reasons |
| 409 | RESULTS_PUBLISHED | Published results cannot be edited.; fields:{} |
| 500 | INTERNAL_ERROR | The request could not be completed. Try again.; fields:{} |

404 messages: Application not found. / Campaign not found. / Interview not found. / CV not found. as appropriate. Unknown and inaccessible records use the same resource message; no other owner's existence/identity is disclosed. All resource error statuses inherit this envelope unless an exact more specific field/message example is shown. Mock error mode 500 does not revoke tokens.

Same-position open-campaign duplicate submission returns 200 created:false instead of creating a second record. Resolved 2026-11-30 (D3): closed/locked checks return 409 before duplicate lookup; the UI opens an existing application through GET. The submission section in 04 still carries the older review wording and needs Thuý's edit; see the integration record.

## Resolved mock time progression and action policies (2026-11-30)

- D2: the mock starts open, advances to closed on `POST /api/campaigns/:campaignId/schedule/generate`, and to after-interviews on `POST /api/campaigns/:campaignId/schedule/confirm`; explicit `MOCK_NOW` disables this progression. No test-clock or reset endpoint.
- D4: slot/date/window/duration changes that would invalidate existing application or schedule references return 409 CONFLICT; no silent migration.
- D5: generation tie order is submittedAt then id; slots chronological; interviewer id; room id.
- D6: interview completion is server time >= endsAt; notes 1–1000 characters after trimming; identical retry 200, different second assessment 409 ASSESSMENT_EXISTS.
- D7: screened-out A03 requires a decision but no interview/assessment; identical republish returns 200; post-publication edits return 409 RESULTS_PUBLISHED; unpublished edits are allowed.
- D8: product-owner wording is still pending; no citation or link is invented.

These are team technical decisions, not product-owner answers. The 02 draft-vs-published lifecycle, the 05 CONFIRM-OPEN/VALIDATE-CONFLICT blockers and the 04 APP-CLOSED placement still need My/Thuý edits, listed in the integration record.

## Endpoint index — all resource drafts

| Method | Path | Permitted roles | Resource file |
|---|---|---|---|
| POST | /api/auth/login | Public | [01-auth.md](01-auth.md) |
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
| GET | /api/interviews/mine | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/interviews/:interviewId | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| PUT | /api/interviews/:interviewId/assessment | Interviewer (assigned only) | [06-interviews.md](06-interviews.md) |
| GET | /api/campaigns/:campaignId/results | Executive | [07-results.md](07-results.md) |
| PATCH | /api/applications/:applicationId/result | Executive | [07-results.md](07-results.md) |
| POST | /api/campaigns/:campaignId/results/publish | Executive | [07-results.md](07-results.md) |
| GET | /api/notifications/mine | Applicant (owner only) | [08-notifications.md](08-notifications.md) |

## Single source and mode rules

C4 owns the one date/duration/slot catalogue used in C5/C8. C7 review notes appear only in Executive projections. C9 locks configuration/submissions/screening/schedule but permits subsequent assessment/outcome workflow writes. C11 publication exposes only each user's own result/notification; no unpublished decisions leak.

normal ~150 ms; slow ~2 s; error 500 except login; empty makes every list (including nested arrays) [] while single objects answer. Changes reset on restart. Missing assignments in normal mode block confirmation; empty-mode behavior must not be confused with a successful real confirmation. Existing reference IDs/metadata never invent another club/account/room.

## Execution order and current limits

Official checker sends README examples first, then resource files alphabetically, each top to bottom, to one freshly started API. It compares status/field names; read value-difference notes. --strict-values is optional additional checking, not a replacement for UI flow tests. Every indexed method/path has a parsed scenario example; this is not evidence that all scenarios already run on one mutable mock.

The shared initial campaign/draft/publication history, the scripted open-to-closed/after-interview progression (D2) and after-interview completion (D6) are recorded in the integration record and ledger. These drafts do not introduce a reset/test-clock API, silently reopen a published campaign or weaken C9 to fake that progression. Review and commit the cross-file 02/05 edits with My/Thuý, then implement mock, restart and run `node contract-check.mjs --repo .` before client callers. No live PASS claimed here.

## Changes

- 2026-11-29: Created planning skeleton during setup.
- 2026-11-29: Added eight Thuý draft endpoints, user-accepted-for-review error/account conventions, privacy/mode rules and explicit integration gates. No mock/client code changed; contract completeness/live sequence remain pending.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: User requested contracts for My/Tiến too. Expanded index to 27 endpoint drafts; added auth/setup/review/CV/schedule/interview/result definitions and shared error codes. Updated own-result examples and privacy/shared interfaces; unresolved lifecycle/policies remain explicit. No mock/client implementation or teammate approval fabricated.

- 2026-11-30: Recorded the team decisions D2–D7 and D8 pending; resolved the duplicate closed/locked precedence as closed/locked 409 before duplicate lookup with GET-to-open-existing; documented the scripted clock and noted that the cross-file 02/05 edits and the 04 APP-CLOSED move still need My/Thuý review. Why: unblock the mock/client phase without inventing product-owner answers. No mock/client changes.

- 2026-11-30: Fixed the POST /api/campaigns/:campaignId/applications role from Executive to Applicant, matching 04-applications.md and C5 (applicants submit; Executive reviews). Why: the mock and client would otherwise follow a wrong role. No other endpoint row changed.
