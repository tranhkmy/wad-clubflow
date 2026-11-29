# ClubFlow API contract — partial review draft

**Status:** Thuý's C1/C3/C5/C6/applicant-C11 draft, not the complete PA3 contract. No mock or integrated checker run exists. Do not connect client callers. User accepted proposed accounts/error envelope for this draft's team review, not as claimed My/Tiến/product-owner approval.

## Base path and authentication

Base path `/api`; client uses relative paths only. Authenticated requests send `Authorization: Bearer <token>`. Proposed auth role strings: executive/applicant/interviewer. My owns the login contract; it is not yet present. Mock tokens must survive mode restarts and bind to actual demo users, never client-selected roles.

JSON requests/responses use application/json; uploads multipart/form-data. ISO timestamps include timezone offsets. IDs/counters/availability come from API data. No production security, durable persistence or external delivery claimed.

## Shared error proposal accepted for review

Exactly `{error:{code:string,message:string,fields:object}}`. fields always exists, {} for non-field errors. Validation has one string per field path, including indexed nested rows. Shared integration review remains pending.

```json
{"error":{"code":"VALIDATION_ERROR","message":"Correct the highlighted fields.","fields":{"motivation":"Use at most 300 words."}}}
```

| Status | Code | Usage |
|---|---|---|
| 400 | VALIDATION_ERROR | Invalid input, matching field messages |
| 401 | UNAUTHORIZED | Missing/invalid/unknown token |
| 401 | INVALID_CREDENTIALS | Login failure; My defines login |
| 403 | FORBIDDEN | Wrong role |
| 404 | NOT_FOUND | Missing/invisible resource; no owner disclosure |
| 409 | CAMPAIGN_CLOSED | New submission outside accepting window |
| 409 | CAMPAIGN_LOCKED | Mutations after C9 lock |
| 409 | CONFLICT | Other state conflict, owner resource to finalize |
| 500 | INTERNAL_ERROR | Mock error mode, except sign-in |

### Default non-field error answers

All use the envelope above, with fields:{}. The following message/code pairs define the draft defaults; endpoint-specific NOT_FOUND wording below may describe its resource but must keep the same shape. Validation messages vary by offending field, as the resource tables specify.

| Status | Code | message |
|---|---|---|
| 401 | UNAUTHORIZED | Sign in to continue. |
| 403 | FORBIDDEN | This action is not available for your role. |
| 404 | NOT_FOUND | Resource not found. |
| 409 | CAMPAIGN_CLOSED | This campaign is closed for applications. |
| 409 | CAMPAIGN_LOCKED | This campaign is read-only after schedule confirmation. |
| 500 | INTERNAL_ERROR | The request could not be completed. Try again. |

Application own-detail 404 uses `Application not found.` whether the record is absent or belongs to another user; campaign-read 404 uses `Campaign not found.`. Do not include private existence/owner details. Error-mode 500 does not invalidate a stable token.

Same-position duplicate submission returns 200 created:false, not an error, so the UI opens the existing record. Errors never clear entered form values. Finalize handling of unsupported query/body keys consistently with the shared server before freezing.

## Endpoint index — Thuý draft coverage

| Method | Path | Permitted roles | Resource file |
|---|---|---|---|
| GET | /api/campaigns/current | Visitor and authenticated roles; visibility applies | [02-campaigns.md](02-campaigns.md) |
| GET | /api/campaigns/:campaignId | Executive | [02-campaigns.md](02-campaigns.md) |
| PUT | /api/campaigns/current | Executive | [02-campaigns.md](02-campaigns.md) |
| POST | /api/campaigns/:campaignId/publish | Executive | [02-campaigns.md](02-campaigns.md) |
| GET | /api/applications/mine | Applicant | [04-applications.md](04-applications.md) |
| GET | /api/applications/mine/:applicationId | Applicant (owner only) | [04-applications.md](04-applications.md) |
| POST | /api/campaigns/:campaignId/applications | Applicant | [04-applications.md](04-applications.md) |
| GET | /api/notifications/mine | Applicant | [08-notifications.md](08-notifications.md) |

Auth/schedule, setup/review/CV/assessment and Executive publication are not falsely listed as completed. Final index must include these resources and every actual app request after their owners define them.

## Mock modes

normal about 150 ms; slow about 2 s; error 500 shared envelope except sign-in; empty makes every list, including nested arrays, [], while single objects answer. In-memory changes reset on restart; stable tokens remain valid. No mock exists yet.

## Executable example gate

See [THUY-EXAMPLE-LEDGER.md](../handoffs/thuy/EXAMPLE-LEDGER.md). Blocks have explicit scenario preconditions. The checker sends README first, then alphabetical resources, top to bottom, without resetting. This draft does NOT claim one valid integrated sequence: published startup records A01/A02 conflict with draft-creation/save scenarios without an agreed lifecycle. Login, slot/CV/publication resources, mock time/closure and duplicate precedence remain dependencies.

Do not invent a reset/test endpoint or weaken C9 to hide ordering issues. Review the static draft, resolve lifecycle/examples/accounts, explicitly commit reviewed endpoint contracts, then implement mock and run `node contract-check.mjs --repo .` on a fresh instance. Static syntax/coverage is not official checker PASS.

## Changes

- 2026-11-29: Created planning skeleton during setup.
- 2026-11-29: Added eight Thuý draft endpoints, user-accepted-for-review error/account conventions, privacy/mode rules and explicit integration gates. No mock/client code changed; contract completeness/live sequence remain pending.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.
