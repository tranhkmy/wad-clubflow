# ClubFlow — architecture and API contract

This is the single reading entry for the current architecture and the complete resource contracts. Generate it with `npm run docs:api`; verify it with `npm run docs:api:check`. The canonical per-resource files remain in [api/](api/README.md), as required by PA3/PA4 and the original checker. Edit those sources for contract changes; never hand-edit this generated file.

## 1. Architecture

One React SPA calls one Express application. PostgreSQL stores workflow state; PDFs live under a private upload root. Domain modules share the same application, database and authentication boundary.

```mermaid
flowchart TD
    UI[React pages and BrowserRouter] --> HTTP[Shared API client: relative /api]
    HTTP --> ROUTES[Express routes: JWT and role middleware]
    ROUTES --> CONTROLLERS[Controllers: validation and HTTP responses]
    CONTROLLERS --> REPO[Repositories: ownership, workflow transactions and SQL]
    CONTROLLERS --> FILES[Services: bounded PDF parsing and private CV reads]
    REPO --> MODEL[Service: scheduling and conflict model]
    REPO --> DB[(PostgreSQL 17)]
    FILES --> PRIVATE[Private UPLOAD_DIR]
```

| Layer | Location | Responsibility |
| --- | --- | --- |
| Screens | client/src/pages/ | Public Home/Recruitment/About, campaign, applicant, review, scheduling, interviews and results |
| Router | client/src/app/ | Browser paths and role guards; each route imports its own page |
| Page handlers | client/src/pages/*/use*.js | Module-specific loading, form state and actions; shared abortable resource reads in utils/ |
| Shared UI/session | client/src/components/, context/ | Form/state UI and one sessionStorage-backed auth context |
| API clients/form helpers | client/src/api/, utils/ | Per-module endpoints/methods/payloads; shared bearer/401 handling, protected CV requests and pure form models |
| Routes | server/src/routes/ | Paths, middleware and controller wiring |
| Controllers | server/src/controllers/ | Request validation, repository/service calls and HTTP results |
| Repositories | server/src/repositories/ | Bound SQL, authorization projections and transactional business rules |
| Services | server/src/services/ | Pure scheduling model, multipart parsing and private file resolution |
| Validators/shared | server/src/validators/, shared/ | Campaign/setup inputs, shared validation/errors/password hashing |
| Database | server/src/db/, server/db/ | Pool, campaign locks, namespace handling, migrations and explicit seed |
| Configuration | server/src/config/env.mjs | Sole runtime environment reader |

Repositories currently keep SQL and transactional workflow rules together. There is no artificial pass-through service layer. Upload transaction callbacks remain in the submission controller so rollback cleanup and aborted-write behavior keep their existing order.

### Runtime and security boundaries

- React/Vite/BrowserRouter/plain CSS; Express; PostgreSQL 17 through pg. Node 22.12+ is the project minimum. No new framework, ORM, runtime download or dependency is introduced by source organization.
- Client dev/preview proxy relative /api to localhost:3001. API PORT is configurable and listens on all interfaces. Only config/env.mjs reads DATABASE_URL, JWT_SECRET, PORT, APP_TODAY and UPLOAD_DIR.
- Login uses salted scrypt hashes and signs HS256 JWTs. Middleware checks signature, algorithm and expiry; role and record ownership are enforced on the server. A missing signing secret prevents startup. The shared client session handles a backend 401.
- JSON uses the shared error envelope. PDF uploads are checked by actual bytes and the 5 MB bound, given generated keys, and removed after rejected writes. CV reads are authorized before file access; no static public upload route exists.
- Parameterized SQL, campaign row locks and database constraints preserve independent applications, scheduling conflicts, confirmation locks and atomic result publication. Internal notes never appear in Applicant/Interviewer projections.
- Startup never migrates or seeds. Explicit `npm run db:migrate` applies pending registered SQL without fixture resets; the explicit development seed shares the migration helper and retains its transactional synthetic-file reset. See [database guide](../server/db/README.md). Tests use disposable randomized schemas; explicit demo seed is destructive and must target an owned disposable database. Keep the PA4 fixture and fresh-seed-per-resource convention.

### Public website

Home (/, with authenticated Executive/Interviewer redirected to their role Overview) and About Us (/about) are presentation pages; Recruitment (/recruitment) is the published campaign view. They share scoped plain-CSS components and bundled licensed typography; see [DESIGN.md](../DESIGN.md). Public campaign requests are anonymous and render published responses only. Sign-in (/login, with /sign-in compatibility) uses the existing authentication context, role guards and validated return destination. The shared Profile menu opens sign-in for visitors and shows account, workspace and sign-out actions for authenticated users. Applying preserves the selected position; campaign availability remains server-derived. No new backend endpoint or business module is introduced.

### Functional screen modules

The brief's three prototype screens are Executive campaign creation, application review and interview scheduling. They share persistent workflow navigation; Home/Recruitment/About remain public additions. Each route has its own page and module handlers instead of a central FeatureRoutes adapter collection. The complete F1–F11 page/handler/API mapping is in [PA6 screen modules](planning/PA6-SCREEN-MODULES.md). Backend endpoints, payloads, authorization and transactional rules remain unchanged.

### Role Overview

Executive (/exec) summarizes current campaign applications, scheduling and results through the existing authorized reads. Interviewer (/interviewer) summarizes only /api/interviews/mine; /interviews remains its full assigned list. Staff Home entry leads to Overview, and guest/Applicant public Home remains available. Counts distinguish applications/applicants, draft/confirmed assignments and assessments/decisions; no new endpoint, database change, attendance inference or advanced analytics is introduced.

### Domain map

| Domain | Routes/controller | Repository | Helper |
| --- | --- | --- | --- |
| Login | auth | auth | shared passwords/validation |
| Campaign | campaigns | campaigns | validators/campaigns.mjs |
| Submission/own reads/notifications | applications | applications | services/submission.mjs |
| Screening/private CV | application-review | application-review | services/private-cv.mjs |
| Interview setup | interview-setup | interview-setup | validators/interview-setup.mjs |
| Scheduling/confirmation | scheduling | scheduling | services/scheduling.mjs |
| Assessments/results | interview-results | interview-results | controller input checks |

## 2. Contract conventions

The endpoints belong to eight modules below. Each module starts with a method/path/role table; expand its full contract for DTOs, limits, success/error examples and scenario prerequisites.

Use [the short team task table](planning/PA6-TASKS.md) for ownership and [the screen map](planning/PA6-SCREEN-MODULES.md) for page/handler paths. Historical milestone status lines are omitted from this generated reading view; the canonical sources retain their original wording/history. Current implementation verification and unresolved limits are recorded in [the December 15 audit](../checks/pa6/api-docs/review.md).

Base `/api`; front end calls relative paths only. Authenticated requests send `Authorization: Bearer <token>`. Role strings: executive/applicant/interviewer; never infer role/identity from URLs or client-submitted user IDs. Resolve `{{token:<name>}}` by signing in with the corresponding account from [FRONTEND.md](../FRONTEND.md) and using the returned token. PA4 uses JWTs; literal `token-*` values in examples are illustrative mock values.

JSON uses application/json except multipart application upload. CV bytes use application/pdf. ISO timestamps include explicit offsets; date/time windows use Asia/Saigon. Counts derive from API records; no client sample entities or role identity. The Express/PostgreSQL implementation persists workflow state; no production deployment or external delivery is claimed.

### Shared error shape

Always `{error:{code:string,message:string,fields:object}}`. fields is {} for non-field failures; validation has one string per input path (including indexed rows). Unrecognized body keys/types are 400 rather than silently changing read-only fields. Supported query parameters must be documented; these contracts generally use no query and client-side list filtering. No request body is required for explicitly bodyless POST actions.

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

## Module index

- [3. Authentication](#3-authentication)
- [4. Campaigns](#4-campaigns)
- [5. Interview setup](#5-interview-setup)
- [6. Applications and screening](#6-applications-and-screening)
- [7. Scheduling](#7-scheduling)
- [8. Interviews and assessments](#8-interviews-and-assessments)
- [9. Results](#9-results)
- [10. Notifications](#10-notifications)

## 3. Authentication

| Method | Endpoint | Access |
| --- | --- | --- |
| POST | /api/auth/login | Public |

Source: [api/01-auth.md](api/01-auth.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[Shared conventions/errors](api/README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

### POST /api/auth/login

Public. No path/query parameters. JSON request: email (required valid email string), password (required nonempty string). Accounts are provided in advance; no registration/recovery/university verification endpoint. Account table in FRONTEND.md is the credential source.

Success 200: `{token:string,user:{id:string,name:string,role:executive|applicant|interviewer,email:string}}`. For PA4, `token` is a signed JWT expiring within 24 hours. Values like `token-studentB` are illustrative static mock tokens, not required JWT values. Resolve `{{token:studentB}}` and other account placeholders using the token returned at login. The client uses the returned user and sends the bearer token without inferring role from the token string or route.

Validation/error answers: 400 VALIDATION_ERROR (email/password keys); 401 INVALID_CREDENTIALS with message `Email or password is incorrect.` and fields:{} for unknown credentials. No 403/404/409 on public sign-in. Do not reveal whether an email exists. error mode exempts sign-in from its forced 500; valid credentials continue to answer normally. Normal unexpected server errors use the shared 500 envelope.

#### AUTH-LOGIN

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studenta@clubflow.test",
  "password": "studenta-demo"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "token-studentA",
  "user": {
    "id": "studentA",
    "name": "Student A",
    "role": "applicant",
    "email": "studenta@clubflow.test"
  }
}
```

#### AUTH-LOGIN-STUDENTB — second applicant account

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studentb@clubflow.test",
  "password": "studentb-demo"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "token": "token-studentB",
  "user": {
    "id": "studentB",
    "name": "Student B",
    "role": "applicant",
    "email": "studentb@clubflow.test"
  }
}
```

#### AUTH-INVALID — no mutation

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "studenta@clubflow.test",
  "password": "wrong-password"
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "INVALID_CREDENTIALS",
    "message": "Email or password is incorrect.",
    "fields": {}
  }
}
```

### Client session and sign-out

No server logout endpoint is required for the mock's static-token model. Sign-out clears the single shared auth context/session and returns to public navigation; it does not claim token revocation. All authenticated API requests send Authorization. Protected-route return destinations are validated local paths, and a role opening another role's route is denied. Session reload handling belongs to My's client implementation and must be verified honestly.

</details>

## 4. Campaigns

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/campaigns | Executive |
| POST | /api/campaigns | Executive |
| POST | /api/campaigns/:campaignId/close | Executive |
| POST | /api/campaigns/:campaignId/archive | Executive |
| POST | /api/campaigns/:campaignId/cancel | Executive |
| GET | /api/campaigns/current | Visitor and authenticated roles; visibility applies |
| GET | /api/campaigns/:campaignId | Executive |
| PUT | /api/campaigns/current | Executive |
| POST | /api/campaigns/:campaignId/publish | Executive |

Source: [api/02-campaigns.md](api/02-campaigns.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[API conventions](api/README.md). Run this file on its own from the published/open seed.

### Fields

Sample application dates: November 20–30, 2026 (+07:00); interview setup uses December 1. These are proposed PA3 data, not edits to historical PA2 dates.

| Field | Type | Requirement / limit |
|---|---|---|
| id | string, server-owned | Stable campaign ID |
| name, description, instructions | string | Nonblank for publish; may be blank in draft |
| hostClub | {id:string,name:string} | One existing club, API-returned; no club creation |
| opensAt, closesAt | ISO string or null in draft | Explicit offset; both required for publish, opensAt < closesAt |
| status | draft or published | Publication state, separate from date-based closure |
| acceptingApplications | boolean, server-derived | Published AND opensAt <= serverTime AND no schedule generated yet (closure on generate, D2 team assumption); false from schedule/generate onward, and after confirmation |
| scheduleConfirmed | boolean, server-owned | C9 lock; no config editing after confirmation |
| departments | Department[] | [] allowed in draft; nonempty for publish |
| Department.id | string or null for new request row | Existing ID preserved; server assigns new stable ID |
| Department.name | string | Nonblank for publish |
| Department.positions | Position[] | Editable rows; at least one valid position for publish |
| Position.id | string or null for new request row | Existing ID preserved; server assigns new stable ID |
| Position.title, description, requirements | string | Nonblank for publish |
| Position.quota | positive integer or null in draft | Required positive integer for publish |
| serverTime | ISO string in success envelope | Server/mock reference time; not a hard-coded client clock |

IDs are unique within their collection and belong to this campaign. Draft input is typed even when incomplete. Saving a published, unconfirmed campaign explicitly changes it to draft; it never silently deletes existing applications or setup references.

**Closure and advertised dates (D2, team assumption; not a product-owner decision; no post cited).** Applications close when the Executive generates the interview schedule (`POST /api/campaigns/:campaignId/schedule/generate`), not when serverTime reaches `closesAt`. `closesAt` stays the advertised closing date. From generation onward `acceptingApplications` is `false` even when serverTime is before `closesAt`, and the client shows a "Closed for applications" state rather than presenting `closesAt` as an open deadline.

### GET /api/campaigns/current

Roles: Visitor, Applicant, Interviewer, Executive. No parameters/body. Optional Authorization must be valid if supplied. Executive can see the current draft; other callers see only a published campaign.

Success 200: `{campaign:Campaign,serverTime:ISO-string}`; no applicant/private-note data. Error 401 invalid supplied token; 404 no visible campaign; 500 mock error mode. No 400/403/409 on this valid parameterless read. Empty mode empties nested lists while the single campaign still answers.

#### CAM-READ-PUBLIC — published/open scenario

```http
GET /api/campaigns/current
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
    "name": "ClubFlow Recruitment 2026",
    "hostClub": {
      "id": "club-tech-media",
      "name": "Tech & Media Club"
    },
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00",
    "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "published",
    "acceptingApplications": true,
    "scheduleConfirmed": false,
    "departments": [
      {
        "id": "dept-content",
        "name": "Content",
        "positions": [
          {
            "id": "content-member",
            "title": "Content Member",
            "quota": 3,
            "description": "Contribute to club content activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-communications",
        "name": "Communications",
        "positions": [
          {
            "id": "communications-member",
            "title": "Communications Member",
            "quota": 3,
            "description": "Contribute to club communications activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-design",
        "name": "Design",
        "positions": [
          {
            "id": "design-member",
            "title": "Design Member",
            "quota": 2,
            "description": "Contribute to club design activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      }
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

### GET /api/campaigns/:campaignId

Executive only. Required campaignId string; no query/body. Used to load saved draft/preview from API without publishing.

Success 200 uses the same envelope. Errors: 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 500 error mode.

#### CAM-READ-DRAFT — Executive read of the published, open startup campaign

```http
GET /api/campaigns/CF-2026-01
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
    "name": "ClubFlow Recruitment 2026",
    "hostClub": {
      "id": "club-tech-media",
      "name": "Tech & Media Club"
    },
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00",
    "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "published",
    "acceptingApplications": true,
    "scheduleConfirmed": false,
    "departments": [
      {
        "id": "dept-content",
        "name": "Content",
        "positions": [
          {
            "id": "content-member",
            "title": "Content Member",
            "quota": 3,
            "description": "Contribute to club content activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-communications",
        "name": "Communications",
        "positions": [
          {
            "id": "communications-member",
            "title": "Communications Member",
            "quota": 3,
            "description": "Contribute to club communications activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-design",
        "name": "Design",
        "positions": [
          {
            "id": "design-member",
            "title": "Design Member",
            "quota": 2,
            "description": "Contribute to club design activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      }
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

### PUT /api/campaigns/current

Executive only; no path/query parameters. JSON body replaces editable fields. Creates the single draft if no current campaign exists (API-only; requires a separate no-campaign fixture), otherwise saves the current unconfirmed campaign as a draft. Does not create a second active campaign or mutate applications/interview setup. Success 201 on create, 200 on save, complete saved resource/IDs in the envelope.

| Request field | Type | Requirement / limit |
|---|---|---|
| hostClubId | string | Required existing single-club ID |
| hostClubName | string | Optional. A nonblank name is trimmed and saved on the existing club in the same transaction. Omit to preserve its name. The response uses hostClub.name. |
| name, description, instructions | string | Required keys; blank allowed for draft |
| opensAt, closesAt | ISO string or null | Required keys; parse supplied timestamps and order supplied dates |
| departments | Department[] | Required; editable full collection; follows types above |

Unknown/read-only fields or invalid types/IDs/dates return 400. Field paths include `departments.0.positions.0.quota`. Save permits incomplete drafts; publish separately enforces completeness.

Errors: 400 VALIDATION_ERROR with fields; 401 missing/invalid token; 403 wrong role; 409 CAMPAIGN_LOCKED after C9; 500 error mode. No 404 for absence, because this method creates a draft. Saving a published campaign before C9 is allowed and makes it a draft; saving after C9 is refused with 409 CAMPAIGN_LOCKED. A save while already a draft remains a draft.

#### CAM-SAVE-INCOMPLETE — published, unconfirmed campaign saved with incomplete fields

```http
PUT /api/campaigns/current
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "name": "",
  "description": "Recruiting members for Content, Communications and Design.",
  "opensAt": "2026-11-20T00:00:00+07:00",
  "closesAt": "2026-11-30T18:00:00+07:00",
  "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
  "departments": [
    {
      "id": "dept-content",
      "name": "Content",
      "positions": [
        {
          "id": "content-member",
          "title": "Content Member",
          "quota": null,
          "description": "Contribute to club content activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-communications",
      "name": "Communications",
      "positions": [
        {
          "id": "communications-member",
          "title": "Communications Member",
          "quota": 3,
          "description": "Contribute to club communications activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-design",
      "name": "Design",
      "positions": [
        {
          "id": "design-member",
          "title": "Design Member",
          "quota": 2,
          "description": "Contribute to club design activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    }
  ],
  "hostClubId": "club-tech-media"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
    "name": "",
    "hostClub": {
      "id": "club-tech-media",
      "name": "Tech & Media Club"
    },
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00",
    "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "draft",
    "acceptingApplications": false,
    "scheduleConfirmed": false,
    "departments": [
      {
        "id": "dept-content",
        "name": "Content",
        "positions": [
          {
            "id": "content-member",
            "title": "Content Member",
            "quota": null,
            "description": "Contribute to club content activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-communications",
        "name": "Communications",
        "positions": [
          {
            "id": "communications-member",
            "title": "Communications Member",
            "quota": 3,
            "description": "Contribute to club communications activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-design",
        "name": "Design",
        "positions": [
          {
            "id": "design-member",
            "title": "Design Member",
            "quota": 2,
            "description": "Contribute to club design activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      }
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

#### CAM-PUBLISH-INCOMPLETE — incomplete draft refuses publication and stays a draft

```http
POST /api/campaigns/CF-2026-01/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "name": "Enter a campaign name.",
      "departments.0.positions.0.quota": "Enter a positive quota."
    }
  }
}
```

#### CAM-READ-INCOMPLETE — failed publication leaves the draft unchanged

```http
GET /api/campaigns/CF-2026-01
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01", "name": "", "hostClub": {"id":"club-tech-media","name":"Tech & Media Club"},
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00", "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "draft", "acceptingApplications": false, "scheduleConfirmed": false,
    "departments": [
      {"id":"dept-content","name":"Content","positions":[{"id":"content-member","title":"Content Member","quota":null,"description":"Contribute to club content activities.","requirements":"Describe your relevant experience."}]},
      {"id":"dept-communications","name":"Communications","positions":[{"id":"communications-member","title":"Communications Member","quota":3,"description":"Contribute to club communications activities.","requirements":"Describe your relevant experience."}]},
      {"id":"dept-design","name":"Design","positions":[{"id":"design-member","title":"Design Member","quota":2,"description":"Contribute to club design activities.","requirements":"Describe your relevant experience."}]}
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

#### CAM-SAVE — complete fields saved while remaining a draft

```http
PUT /api/campaigns/current
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "name": "ClubFlow Recruitment 2026",
  "description": "Recruiting members for Content, Communications and Design.",
  "opensAt": "2026-11-20T00:00:00+07:00",
  "closesAt": "2026-11-30T18:00:00+07:00",
  "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
  "departments": [
    {
      "id": "dept-content",
      "name": "Content",
      "positions": [
        {
          "id": "content-member",
          "title": "Content Member",
          "quota": 3,
          "description": "Contribute to club content activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-communications",
      "name": "Communications",
      "positions": [
        {
          "id": "communications-member",
          "title": "Communications Member",
          "quota": 3,
          "description": "Contribute to club communications activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-design",
      "name": "Design",
      "positions": [
        {
          "id": "design-member",
          "title": "Design Member",
          "quota": 2,
          "description": "Contribute to club design activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    }
  ],
  "hostClubId": "club-tech-media"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
    "name": "ClubFlow Recruitment 2026",
    "hostClub": {
      "id": "club-tech-media",
      "name": "Tech & Media Club"
    },
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00",
    "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "draft",
    "acceptingApplications": false,
    "scheduleConfirmed": false,
    "departments": [
      {
        "id": "dept-content",
        "name": "Content",
        "positions": [
          {
            "id": "content-member",
            "title": "Content Member",
            "quota": 3,
            "description": "Contribute to club content activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-communications",
        "name": "Communications",
        "positions": [
          {
            "id": "communications-member",
            "title": "Communications Member",
            "quota": 3,
            "description": "Contribute to club communications activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-design",
        "name": "Design",
        "positions": [
          {
            "id": "design-member",
            "title": "Design Member",
            "quota": 2,
            "description": "Contribute to club design activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      }
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

#### CAM-SAVE-INVALID — no mutation

```http
PUT /api/campaigns/current
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "name": "ClubFlow Recruitment 2026",
  "description": "Recruiting members for Content, Communications and Design.",
  "opensAt": "2026-11-20T00:00:00+07:00",
  "closesAt": "2026-11-19T18:00:00+07:00",
  "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
  "departments": [
    {
      "id": "dept-content",
      "name": "Content",
      "positions": [
        {
          "id": "content-member",
          "title": "Content Member",
          "quota": 3,
          "description": "Contribute to club content activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-communications",
      "name": "Communications",
      "positions": [
        {
          "id": "communications-member",
          "title": "Communications Member",
          "quota": 3,
          "description": "Contribute to club communications activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    },
    {
      "id": "dept-design",
      "name": "Design",
      "positions": [
        {
          "id": "design-member",
          "title": "Design Member",
          "quota": 2,
          "description": "Contribute to club design activities.",
          "requirements": "Describe your relevant experience."
        }
      ]
    }
  ],
  "hostClubId": "club-tech-media"
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "closesAt": "Closing time must be after opening time."
    }
  }
}
```

### POST /api/campaigns/:campaignId/publish

Executive only. Required campaignId string, no query/body. Validates the saved draft's required fields/dates/rows/quotas; failure leaves it unchanged. The client stays on screen with accessible field errors and retains unsaved input. No silent save of a different form body.

Success 200 envelope has `status: published`; `acceptingApplications` follows the campaign's opening and closure rules. Errors: 400 VALIDATION_ERROR for incomplete/invalid publication fields; 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 409 CAMPAIGN_LOCKED after C9; 500 error mode.

#### CAM-PUBLISH — complete draft publishes

```http
POST /api/campaigns/CF-2026-01/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaign": {
    "id": "CF-2026-01",
    "name": "ClubFlow Recruitment 2026",
    "hostClub": {
      "id": "club-tech-media",
      "name": "Tech & Media Club"
    },
    "description": "Recruiting members for Content, Communications and Design.",
    "opensAt": "2026-11-20T00:00:00+07:00",
    "closesAt": "2026-11-30T18:00:00+07:00",
    "instructions": "Submit a PDF CV, a motivation statement and your available interview slots.",
    "status": "published",
    "acceptingApplications": true,
    "scheduleConfirmed": false,
    "departments": [
      {
        "id": "dept-content",
        "name": "Content",
        "positions": [
          {
            "id": "content-member",
            "title": "Content Member",
            "quota": 3,
            "description": "Contribute to club content activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-communications",
        "name": "Communications",
        "positions": [
          {
            "id": "communications-member",
            "title": "Communications Member",
            "quota": 3,
            "description": "Contribute to club communications activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      },
      {
        "id": "dept-design",
        "name": "Design",
        "positions": [
          {
            "id": "design-member",
            "title": "Design Member",
            "quota": 2,
            "description": "Contribute to club design activities.",
            "requirements": "Describe your relevant experience."
          }
        ]
      }
    ]
  },
  "serverTime": "2026-11-29T09:00:00+07:00"
}
```

#### CAM-PUBLISH-404 — unknown campaign

```http
POST /api/campaigns/CF-9999/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"Campaign not found.","fields":{}}}
```

### Campaign history extension

The Executive can retain completed seasons for one club. Apply migration 003 before using these routes. The existing draft and published statuses are unchanged. An archived season is a former published campaign whose results are final. Its club name is frozen at rollover.

#### GET /api/campaigns

Executive only. No parameters or body. Returns 200 with a campaigns array for the signed-in club, newest archive first. Each entry includes id, name, clubName, archivedAt, publishedAt, applicationCount and passCount. An empty array is valid. The existing campaign by ID, applications, private CV, schedule and results reads retain their authorization and only show the requested records.

#### POST /api/campaigns/:campaignId/close

Executive only, no query or body. Closes the current campaign after schedule confirmation and result publication. The response is 200 with archivedCampaignId. This operation archives the season without opening another draft. Both public and Executive current reads return 404 between seasons. Premature closure returns 409 CAMPAIGN_INCOMPLETE. Closing again returns 409 CAMPAIGN_CHANGED.

#### POST /api/campaigns

Executive only, no query or body. Creates a blank draft for the authenticated Executive's club when no campaign is current. Returns 201 with campaign and serverTime, or 409 CAMPAIGN_EXISTS while there is any current draft or published campaign. A transaction lock serializes competing requests. The clock starts no earlier than the last result publication. The UI combines the current read with the history list to label records Draft, Active or Archived. Active indicates a current published season, independently of whether submissions are open.

#### POST /api/campaigns/:campaignId/archive

Compatibility endpoint for explicit combined archive and creation. The workspace uses the two separate actions above. Publishing never calls this endpoint.

Executive only. No query or body. Requires the current campaign ID, a confirmed schedule and published results. One transaction marks it non-current, snapshots its club name and creates one empty current draft with a new ID for the same club. The workflow clock starts at the later of APP_TODAY and the preceding publication. Accounts and rooms remain available. Departments, positions, setup, applications, decisions and schedules are not copied. Returns 201 with the usual campaign and serverTime envelope for the new draft. Public current reads return 404 until the draft is published.

These routes reject bad input with 400, missing authentication with 401 and other roles with 403. Unknown or foreign archive IDs return 404. Premature rollover returns 409 CAMPAIGN_INCOMPLETE. Repeated or stale requests return 409 CAMPAIGN_CHANGED. The editor also sends an optional X-Campaign-Id header on PUT /api/campaigns/current to reject saves from an outdated tab with 409 CAMPAIGN_CHANGED. Existing clients can omit the header.

#### POST /api/campaigns/:campaignId/cancel

Only the Executive may cancel the current draft or published campaign before final results are published. No query or request body. Returns 200 with `{cancelledCampaignId}`. Invalid input returns 400, missing authentication 401, other roles 403, unknown or foreign IDs 404 and stale or completed campaigns 409. Cancellation is terminal. It stops submissions and all changes, keeps records read-only and allows explicit creation of the next season. GET /api/campaigns includes cancelled entries with cancelled true, archivedAt as their cancellation time, actual application counts, publishedAt null and passCount zero. Draft decisions are not final results. Completed campaigns continue to use close.

Publication by ID requires the current campaign. A stale ID for a previous campaign returns 409 CAMPAIGN_CHANGED even without a schedule lock. The editor sends X-Campaign-Id on updates so a stale tab cannot overwrite the next campaign.

Campaign reads include optional `applicationsClosed: true` once intake is explicitly closed or a schedule exists. This takes priority over future opening dates. Public Home and Recruitment show the current published campaign only when accepting applications or awaiting its opening time according to serverTime. Upcoming listings do not allow submission.

</details>

## 5. Interview setup

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/campaigns/:campaignId/interview-setup | Executive |
| PUT | /api/campaigns/:campaignId/interview-setup | Executive |
| GET | /api/campaigns/:campaignId/interview-slots | Applicant |

Source: [api/03-interview-setup.md](api/03-interview-setup.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[Shared conventions/errors](api/README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

### Shared setup types

All rooms/interviewers come from existing server lists. Interviewers are different people from applicants. Setup response is `{setup:Setup}`.

| Field | Type / limits |
|---|---|
| campaignId | Existing campaign string |
| interviewDate | YYYY-MM-DD or null before configuration, one date per campaign; after application closing date |
| windowStart/windowEnd | HH:mm or null before configuration, local Asia/Saigon time, start < end on interviewDate |
| slotDurationMinutes | Null before configuration; once configured, one campaign-wide value: 15, 20 or 30; slots fit entirely inside window |
| interviewers | Array of {id,name,positionIds:string[],availabilitySlotIds:string[]} from existing accounts |
| availableRooms | Array of {id,name,availabilitySlotIds:string[]} from existing rooms |
| selectedRoomIds | Unique existing room IDs, no room creation |
| slots | Array of {id,startsAt,endsAt}, explicit +07:00 timestamps, stable for the current configuration |
| readOnly | Boolean, true after C9 |

No overlapping/duplicate slot IDs. Positions belong to campaign. Each assigned interviewer has at least one qualified position; availability and room slots reference valid campaign slots. Date/duration/slot changes that would invalidate existing application availability or schedule references are rejected with 409 CONFLICT; there is no silent migration. Empty mode empties all lists including nested availability arrays; single setup still answers.

### GET /api/campaigns/:campaignId/interview-setup

Executive only. campaignId required; no body/query. Success 200 setup with existing interviewer and room catalogues plus selected configuration. No records for another club. 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 500 error mode. No 409 on a read. Unconfigured existing campaign returns a typed setup with empty lists/null draft settings, not fabricated selected resources; interviewDate/windowStart/windowEnd/slotDurationMinutes are null until set; catalogues may still list existing resources. Before Generate, all settings and at least one complete usable interviewer/room choice must validate.

#### SETUP-READ

```http
GET /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "setup": {
    "campaignId": "CF-2026-01",
    "interviewDate": "2026-12-01",
    "windowStart": "09:00",
    "windowEnd": "10:00",
    "slotDurationMinutes": 20,
    "interviewers": [
      {
        "id": "int-content",
        "name": "Content Interviewer",
        "positionIds": [
          "content-member",
          "design-member"
        ],
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      },
      {
        "id": "int-comms",
        "name": "Communications Interviewer",
        "positionIds": [
          "communications-member"
        ],
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      }
    ],
    "availableRooms": [
      {
        "id": "R01",
        "name": "Room 1",
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      },
      {
        "id": "R02",
        "name": "Room 2",
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      }
    ],
    "selectedRoomIds": [
      "R01",
      "R02"
    ],
    "slots": [
      {
        "id": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00"
      },
      {
        "id": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00"
      },
      {
        "id": "slot-0940",
        "startsAt": "2026-12-01T09:40:00+07:00",
        "endsAt": "2026-12-01T10:00:00+07:00"
      }
    ],
    "readOnly": false
  }
}
```

#### SETUP-READ-401

```http
GET /api/campaigns/CF-2026-01/interview-setup
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### SETUP-READ-403

```http
GET /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### SETUP-READ-404

```http
GET /api/campaigns/CF-9999/interview-setup
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

### PUT /api/campaigns/:campaignId/interview-setup

Executive only. Required campaignId; JSON request keys: interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds and interviewerAssignments. Each assignment is {interviewerId:string,positionIds:string[],availabilitySlotIds:string[]}; names/accounts/rooms cannot be created via this body. Required types/limits follow table. Draft saves may contain the documented null settings/empty selections; Generate enforces readiness. Non-null malformed dates/times/duration and unknown references still yield 400. PUT field rules (400 VALIDATION_ERROR, one message per path): windowStart and windowEnd must be HH:mm in 24-hour time (for example 09:00); windowStart must be before windowEnd; slotDurationMinutes, when non-null, must be exactly 15, 20 or 30; selectedRoomIds must not repeat a room ID. The success example is complete.

200 returns the canonical saved setup, not the caller's unchecked body. Errors: 400 VALIDATION_ERROR with paths such as interviewerAssignments.0.positionIds or selectedRoomIds; 401; 403; 404; 409 CAMPAIGN_LOCKED after confirmation, or 409 CONFLICT when a date/window/duration change would remove slots referenced by existing applications or the schedule (no silent migration); 500. Changing a slot duration updates the one shared setting; clients must reload returned slots and cannot keep stale IDs.

Setup does not edit room calendars directly. Existing room availability is preserved for slots whose bounds are unchanged; newly generated slot intervals are initially available to existing club rooms. For example, on an unconfigured campaign, saving a 09:00–09:35 window with 15-minute slots makes `slot-0900` and `slot-0915` available to each existing club room. Only selected rooms are eligible for placement. Interviewer availability is still supplied explicitly in `interviewerAssignments`.

#### SETUP-SAVE — before C9, no incompatible existing references

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:00",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": [
    {
      "interviewerId": "int-content",
      "positionIds": [
        "content-member",
        "design-member"
      ],
      "availabilitySlotIds": [
        "slot-0900",
        "slot-0920",
        "slot-0940"
      ]
    },
    {
      "interviewerId": "int-comms",
      "positionIds": [
        "communications-member"
      ],
      "availabilitySlotIds": [
        "slot-0900",
        "slot-0920",
        "slot-0940"
      ]
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "setup": {
    "campaignId": "CF-2026-01",
    "interviewDate": "2026-12-01",
    "windowStart": "09:00",
    "windowEnd": "10:00",
    "slotDurationMinutes": 20,
    "interviewers": [
      {
        "id": "int-content",
        "name": "Content Interviewer",
        "positionIds": [
          "content-member",
          "design-member"
        ],
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      },
      {
        "id": "int-comms",
        "name": "Communications Interviewer",
        "positionIds": [
          "communications-member"
        ],
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      }
    ],
    "availableRooms": [
      {
        "id": "R01",
        "name": "Room 1",
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      },
      {
        "id": "R02",
        "name": "Room 2",
        "availabilitySlotIds": [
          "slot-0900",
          "slot-0920",
          "slot-0940"
        ]
      }
    ],
    "selectedRoomIds": [
      "R01",
      "R02"
    ],
    "slots": [
      {
        "id": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00"
      },
      {
        "id": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00"
      },
      {
        "id": "slot-0940",
        "startsAt": "2026-12-01T09:40:00+07:00",
        "endsAt": "2026-12-01T10:00:00+07:00"
      }
    ],
    "readOnly": false
  }
}
```

#### SETUP-SAVE-400-FORMAT

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "9am",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": []
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "windowStart": "Use the HH:mm format, for example 09:00."
    }
  }
}
```

#### SETUP-SAVE-400-RULES

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:00",
  "windowEnd": "08:00",
  "slotDurationMinutes": 25,
  "selectedRoomIds": [
    "R01",
    "R01"
  ],
  "interviewerAssignments": []
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "windowEnd": "Window end must be after window start.",
      "slotDurationMinutes": "Use 15, 20 or 30 minutes.",
      "selectedRoomIds": "Each room may be selected only once."
    }
  }
}
```

#### SETUP-SAVE-409-SLOT-CHANGE — non-executable shape (executable example moved to 05-schedule.md)

The executable request is in 05-schedule.md, after schedule generation. Before generation no schedule references the 09:00 slot, and the same change must run only when the schedule already references it (D4). This block documents the 409 answer only.

```json
{"error":{"code":"CONFLICT","message":"This setup change would invalidate existing application availability or schedule references.","fields":{"windowStart":"This change would remove slots already selected by applicants or used by the schedule."}}}
```

#### SETUP-SAVE-409-LOCKED — non-executable shape (requires C9)

This file starts with a complete, unconfirmed setup and does not confirm a schedule. This shape documents the locked answer; it is not an executable example.

```json
{"error":{"code":"CAMPAIGN_LOCKED","message":"This campaign is read-only after schedule confirmation.","fields":{}}}
```

#### SETUP-SAVE-401

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:00",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": []
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### SETUP-SAVE-403

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:00",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": []
}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### SETUP-SAVE-404

```http
PUT /api/campaigns/CF-9999/interview-setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:00",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": []
}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

### GET /api/campaigns/:campaignId/interview-slots

Applicant only (Executive reads setup endpoint instead). Required campaignId; no query/body. Published campaign only. 200 `{slots:Slot[]}` containing club-provided choices; [] when none/empty mode. 401 missing/invalid token; 403 wrong role; 404 invisible/absent campaign; 500. A closed published campaign may still expose the existing slot catalogue for an entered form; submission separately enforces closure. No interviewer availability/room/private-note data is leaked here.

#### SLOTS-APPLICANT

```http
GET /api/campaigns/CF-2026-01/interview-slots
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "slots": [
    {
      "id": "slot-0900",
      "startsAt": "2026-12-01T09:00:00+07:00",
      "endsAt": "2026-12-01T09:20:00+07:00"
    },
    {
      "id": "slot-0920",
      "startsAt": "2026-12-01T09:20:00+07:00",
      "endsAt": "2026-12-01T09:40:00+07:00"
    },
    {
      "id": "slot-0940",
      "startsAt": "2026-12-01T09:40:00+07:00",
      "endsAt": "2026-12-01T10:00:00+07:00"
    }
  ]
}
```

#### SLOTS-401

```http
GET /api/campaigns/CF-2026-01/interview-slots
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### SLOTS-403

```http
GET /api/campaigns/CF-2026-01/interview-slots
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### SLOTS-404

```http
GET /api/campaigns/CF-9999/interview-slots
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

### Campaign visibility across seasons

Archived campaigns return 404 on the applicant interview-slots endpoint. Historical assignments remain visible through the appropriate personal record.

</details>

## 6. Applications and screening

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/applications/mine | Applicant (owner only) |
| GET | /api/applications/mine/:applicationId | Applicant (owner only) |
| POST | /api/campaigns/:campaignId/applications | Applicant |
| GET | /api/campaigns/:campaignId/applications | Executive |
| GET | /api/applications/:applicationId | Executive |
| PATCH | /api/applications/:applicationId/review | Executive |
| GET | /api/applications/:applicationId/cv | Executive; owning Applicant; confirmed assigned Interviewer |

Source: [api/04-applications.md](api/04-applications.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[API conventions](api/README.md). Run this file on its own from a fresh seed.

### Ownership / applicant-safe Application

Submission/own reads and the newly added Tiến-assigned Executive review/CV definitions share this resource. Auth, setup and schedule contracts now exist as review drafts; implementation/shared lifecycle review is still pending. No applicant field can select another user's identity.

| Response field | Type | Meaning / limit |
|---|---|---|
| id, campaignId, campaignName | string | Immutable per-application ID; A01/A02 distinct |
| position | {id:string,title:string} | API-provided position |
| applicant | {id:string,fullName:string,studentId:string,email:string} | Auth binding server-owned; student info is not university verification |
| cv | {id:string,fileName:string,mimeType:string,sizeBytes:integer} | PDF metadata, <=5,242,880 bytes; protected CV endpoint defined below |
| motivation | string | <=300 whitespace-separated nonempty words |
| availabilitySlotIds | string[] | Unique nonempty club slot IDs, not client-created times |
| submittedAt | ISO string | Server-owned timestamp with explicit offset |
| status | submitted, shortlisted or rejected | CV-screening state, not final selection |
| interview | null or ConfirmedInterview | Own assignment only; null until C9 |
| result | null or PublishedResult | Per application, null until Executive publication |

ConfirmedInterview: `{id:string,startsAt:ISO-string,endsAt:ISO-string,room:{id:string,name:string}}`. PublishedResult: `{decision:"pass"|"fail",publishedAt:ISO-string}`. No reviewer notes, other applicants, assessments or unpublished result values occur in these responses. A rejected application need not have an interview; do not fabricate one. Additional presentation decisions require actual owner answers. Counts derive from returned records.

### GET /api/applications/mine

Applicant only; no query/body/userId parameter. Returns caller-owned applications ordered by submittedAt then id ascending. Success 200 `{applications:Application[]}`; empty is 200 `{applications:[]}`, also in empty mode. Errors: 401 missing/invalid token; 403 wrong role; 500 error mode. No 400/404/409 for a valid parameterless list.

#### APP-MINE — A01/A02 startup records, published/open scenario

On a fresh PA4 seed, studentA owns submitted A01 (Content) and A02 (Communications). StudentB owns rejected A03 (Design), which does not appear in studentA's list. A01 has the Executive-only note `Relevant writing experience.`

```http
GET /api/applications/mine
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applications": [
    {
      "id": "A01",
      "campaignId": "CF-2026-01",
      "campaignName": "ClubFlow Recruitment 2026",
      "position": {
        "id": "content-member",
        "title": "Content Member"
      },
      "applicant": {
        "id": "studentA",
        "fullName": "Student A",
        "studentId": "24120001",
        "email": "studenta@clubflow.test"
      },
      "cv": {
        "id": "cv-A01",
        "fileName": "CV_StudentA_A01.pdf",
        "mimeType": "application/pdf",
        "sizeBytes": 1024
      },
      "motivation": "I would like to contribute to the club through this position.",
      "availabilitySlotIds": [
        "slot-0900",
        "slot-0920"
      ],
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "interview": null,
      "result": null
    },
    {
      "id": "A02",
      "campaignId": "CF-2026-01",
      "campaignName": "ClubFlow Recruitment 2026",
      "position": {
        "id": "communications-member",
        "title": "Communications Member"
      },
      "applicant": {
        "id": "studentA",
        "fullName": "Student A",
        "studentId": "24120001",
        "email": "studenta@clubflow.test"
      },
      "cv": {
        "id": "cv-A02",
        "fileName": "CV_StudentA_A02.pdf",
        "mimeType": "application/pdf",
        "sizeBytes": 1024
      },
      "motivation": "I would like to contribute to the club through this position.",
      "availabilitySlotIds": [
        "slot-0900",
        "slot-0920"
      ],
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "interview": null,
      "result": null
    }
  ]
}
```

### GET /api/applications/mine/:applicationId

Applicant only; required applicationId string; no query/body. Success 200 `{application:Application}`, with own confirmed interview/result when available. Unknown or another user's record both return 404. Errors: 401 missing/invalid token; 403 wrong role; 404 invisible/absent; 500 error mode. No mutation/409.

#### APP-DETAIL

```http
GET /api/applications/mine/A01
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A01",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "content-member",
      "title": "Content Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A01",
      "fileName": "CV_StudentA_A01.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-28T10:00:00+07:00",
    "status": "submitted",
    "interview": null,
    "result": null
  }
}
```

#### APP-WRONG-ROLE

```http
GET /api/applications/mine/A01
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### APP-NOT-VISIBLE

```http
GET /api/applications/mine/NOT-OWNED
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Application not found.",
    "fields": {}
  }
}
```

### POST /api/campaigns/:campaignId/applications

Applicant only; required campaignId string; no query. Multipart/form-data; auth owns the record regardless of submitted student info. A different position creates a different application.

| Form field | Type / encoding | Required / limit |
|---|---|---|
| positionId | string | Existing published campaign position |
| fullName, studentId | string | Nonblank |
| email | string | Syntactically valid, not a verification claim |
| cv | one file | Nonempty byte-validated PDF; <=5,242,880 bytes. Filename and declared MIME are metadata, not acceptance gates. |
| motivation | string | Nonblank, <=300 whitespace-separated words |
| availabilitySlotIds | JSON-encoded string[] | Nonempty unique IDs from campaign's club slots |

All fields required. Client checks actual PDF bytes and size, and rejects overlong statements before sending. A valid PDF is accepted regardless of filename extension or declared MIME; in particular, the rubric's `../../index.js` filename must not cause rejection. The server generates the private storage key and always serves accepted content as application/pdf; the original name is display metadata only. The PA4 API checks the upload's bytes for the `%PDF-` signature and enforces the size limit, independently of the supplied name and MIME type. Validation maps to fields (`cv`, `motivation`, etc.). Do not manually set multipart boundaries. Invalid submission stores no file or partial record and does not clear the client form.

Success 201 `{application:Application,created:true}`. R3: a duplicate for the authenticated user, campaign and position returns `409 APPLICATION_EXISTS` with `error.applicationId` and `error.fields.positionId`; nothing is overwritten. The client can open the existing own application by ID and retain entered values. A different position is independent.

Errors: 400 VALIDATION_ERROR with fields; 401 missing/invalid token; 403 wrong role; 404 invisible/absent campaign or unknown position; 409 CAMPAIGN_CLOSED for new submission outside accepting window or CAMPAIGN_LOCKED after C9; 500 error mode. Precedence (D3, team technical decision, 2026-11-30): authenticate/authorize, reject closed/locked new POST requests with 409 before any duplicate lookup, validate form fields, then detect an open-campaign duplicate. The UI opens an existing own application via GET before posting again.

#### APP-DUPLICATE — open campaign, A01 exists

```sh
curl -i http://localhost:3001/api/campaigns/CF-2026-01/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F "positionId=content-member" \
  -F "fullName=Student A" \
  -F "studentId=24120001" \
  -F "email=studenta@clubflow.test" \
  -F "motivation=I would like to contribute to the club through this position." \
  -F 'availabilitySlotIds=["slot-0900","slot-0920"]' \
  -F "cv=@{{file:cv.pdf:1KB}};type=application/pdf"
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"APPLICATION_EXISTS","message":"You already have an application for this position.","applicationId":"A01","fields":{"positionId":"Open your existing application for this position."}}}
```

#### APP-CV-TOO-LARGE — open campaign, Design not yet applied, no mutation

```sh
curl -i http://localhost:3001/api/campaigns/CF-2026-01/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F "positionId=design-member" \
  -F "fullName=Student A" \
  -F "studentId=24120001" \
  -F "email=studenta@clubflow.test" \
  -F "motivation=I would like to contribute to the club through this position." \
  -F 'availabilitySlotIds=["slot-0900","slot-0920"]' \
  -F "cv=@{{file:cv.pdf:6MB}};type=application/pdf"
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "cv": "Upload a PDF no larger than 5 MB."
    }
  }
}
```

#### APP-NEW — open campaign, Design not yet applied

The seed already contains A01/A02 and studentB's A03. StudentA's separate Design submission creates A04 without changing any of those records.

```sh
curl -i http://localhost:3001/api/campaigns/CF-2026-01/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F "positionId=design-member" \
  -F "fullName=Student A" \
  -F "studentId=24120001" \
  -F "email=studenta@clubflow.test" \
  -F "motivation=I would like to contribute to the club through this position." \
  -F 'availabilitySlotIds=["slot-0900","slot-0920"]' \
  -F "cv=@{{file:cv.pdf:1KB}};type=application/pdf"
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "application": {
    "id": "A04",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "design-member",
      "title": "Design Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A04",
      "fileName": "cv.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-29T09:00:00+07:00",
    "status": "submitted",
    "interview": null,
    "result": null
  },
  "created": true
}
```

#### APP-CLOSED — moved to 05-schedule.md

The closed-campaign POST runs in 05-schedule.md after that file generates its own schedule. It is not repeated here.

#### After C9/C11 (non-executable shape example)

Actual assignment/result values require the shared schedule/publication resources. These are shape illustrations only, not a newly confirmed fixture or owner answer. Later executable own-view reads must follow C9/C11, not return unpublished decisions in APP-MINE.

```json
{
  "interview": {
    "id": "I01",
    "startsAt": "2026-12-01T09:00:00+07:00",
    "endsAt": "2026-12-01T09:20:00+07:00",
    "room": {
      "id": "R01",
      "name": "Room 1"
    }
  },
  "result": {
    "decision": "pass",
    "publishedAt": "2026-12-01T10:05:00+07:00"
  }
}
```

### Executive review and CV — Tiến (C7/C10)

Added at the user's request alongside Thuý's own-view definitions. Executive responses below are a separate projection; never reuse them directly as Applicant/Interviewer response serializers.

**Section status (2026-11-30): the Executive list/detail/review and protected-CV endpoints below are finalized for implementation. Thuý's submission/own-read/A03 sections and the D3 precedence sentence was updated 2026-11-30 (see Changes). Thuy still reviews these sections.**

#### GET /api/campaigns/:campaignId/applications

Executive only, required campaignId string, no body/query. Returns 200 `{applications:ApplicationSummary[]}`; each summary has id, applicant:{id,fullName}, position:{id,title}, submittedAt, status. [] is meaningful empty. The list contains all campaign rows so local search/filter/sort/pagination/CSV can work without one request per keystroke; counts/unique applicants derive from these API rows, including rows outside the current client page/filter as labelled. Export excludes private notes unless explicitly approved; base CSV uses the displayed safe summary columns.

Errors: 401/403/404 unknown campaign/500. No 409 on read. Query-based server search is not silently invented; if needed later, contract it first and debounce/cancel requests.

```http
GET /api/campaigns/CF-2026-01/applications
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applications": [
    {
      "id": "A01",
      "position": {
        "id": "content-member",
        "title": "Content Member"
      },
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    },
    {
      "id": "A02",
      "position": {
        "id": "communications-member",
        "title": "Communications Member"
      },
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    },
    {
      "id": "A03",
      "position": {"id":"design-member","title":"Design Member"},
      "submittedAt": "2026-11-29T09:00:00+07:00",
      "status": "rejected",
      "applicant": {"id":"studentB","fullName":"Student B"}
    },
    {
      "id": "A04",
      "position": {
        "id": "design-member",
        "title": "Design Member"
      },
      "submittedAt": "2026-11-29T09:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    }
  ]
}
```

```http
GET /api/campaigns/CF-2026-01/applications
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

```http
GET /api/campaigns/CF-2026-01/applications
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

```http
GET /api/campaigns/CF-9999/applications
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

#### GET /api/applications/:applicationId

Executive only. Required ID, no query/body. 200 `{application:ExecutiveApplication}`: Applicant-safe application fields above plus reviewerNotes:string, assessment:null|Assessment and draftResult:null|pass|fail. CV bytes come from the CV endpoint. Errors 401/403/404/500. Keeps list/filter state in the client when closing the drawer; GET does not mutate.

```http
GET /api/applications/A01
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A01",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "content-member",
      "title": "Content Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A01",
      "fileName": "CV_StudentA_A01.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-28T10:00:00+07:00",
    "status": "submitted",
    "interview": null,
    "result": null,
    "reviewerNotes": "Relevant writing experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
GET /api/applications/A01
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

```http
GET /api/applications/A01
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

```http
GET /api/applications/A99
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Application not found.",
    "fields": {}
  }
}
```

#### PATCH /api/applications/:applicationId/review

Executive only. Required applicationId; JSON body has status (shortlisted or rejected, optional) and reviewerNotes (string, optional), at least one key. Empty note string clears the private note. No unknown keys; invalid status/type returns 400 matching field paths. Applicant identity/position and sibling applications cannot be changed. Notes are only in Executive responses.

200 returns the updated ExecutiveApplication. 400 validation; 401/403/404; 409 CAMPAIGN_LOCKED after C9; 500. Review can occur before applications close; only shortlisted records enter scheduling. Confirmation still requires every application reviewed. Repeat identical patch is safe; re-review affects that application only. Removing eligibility from a draft assignment must invalidate/remove only that assignment and recompute the schedule, not another application; finalize canonical cross-resource response refresh with My.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted",
  "reviewerNotes": "Relevant writing experience."
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A01",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "content-member",
      "title": "Content Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A01",
      "fileName": "CV_StudentA_A01.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-28T10:00:00+07:00",
    "status": "shortlisted",
    "interview": null,
    "result": null,
    "reviewerNotes": "Relevant writing experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted",
  "reviewerNotes": "Relevant communications experience."
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A02",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "communications-member",
      "title": "Communications Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A02",
      "fileName": "CV_StudentA_A02.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-28T10:00:00+07:00",
    "status": "shortlisted",
    "interview": null,
    "result": null,
    "reviewerNotes": "Relevant communications experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A03/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "rejected",
  "reviewerNotes": "Not shortlisted for this position."
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A03",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "design-member",
      "title": "Design Member"
    },
    "applicant": {
      "id": "studentB",
      "fullName": "Student B",
      "studentId": "24120002",
      "email": "studentb@clubflow.test"
    },
    "cv": {
      "id": "cv-A03",
      "fileName": "CV_StudentB_A03.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-29T09:00:00+07:00",
    "status": "rejected",
    "interview": null,
    "result": null,
    "reviewerNotes": "Not shortlisted for this position.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A04/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"rejected"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A04","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"design-member","title":"Design Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A04","fileName":"cv.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-29T09:00:00+07:00","status":"rejected","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "maybe"
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "status": "Status must be shortlisted or rejected."
    }
  }
}
```

```http
PATCH /api/applications/A01/review
Content-Type: application/json

{
  "status": "shortlisted"
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:studentA}}
Content-Type: application/json

{
  "status": "shortlisted"
}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

```http
PATCH /api/applications/A99/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted"
}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Application not found.",
    "fields": {}
  }
}
```

#### PATCH review 409 CAMPAIGN_LOCKED — non-executable shape (requires C9)

This file does not confirm a schedule. This shape documents the locked answer; it is not an executable example.

```json
{"error":{"code":"CAMPAIGN_LOCKED","message":"This campaign is read-only after schedule confirmation.","fields":{}}}
```

#### GET /api/applications/:applicationId/cv

Executive for any campaign application; Applicant for own application; Interviewer only when assigned to that application in the confirmed schedule. Required ID, no query/body or token in URL. 200 Content-Type application/pdf with bytes; Content-Disposition inline/attachment may use the sanitized original file name. Fetch with bearer auth and create/revoke a browser object URL for viewing/downloading; no public permanent file URL is promised. A mock may use a PDF stand-in, not claim an actual student's document.

401 missing/invalid token; 403 unsupported role (not reachable for this endpoint because each role is potentially permitted; use the generic 404 when ownership or assignment fails); 404 absent/not-owned/not-assigned/not-yet-confirmed or no available CV, with generic `CV not found.`; 500 error mode. Never return reviewer notes, arbitrary filesystem paths or another application's bytes. No 400/409 for a valid read. Non-JSON example intentionally compares status only under the checker.

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
```

```http
GET /api/applications/A02/cv
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "CV not found.",
    "fields": {}
  }
}
```

```http
GET /api/applications/A01/cv
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

### Campaign visibility across seasons

Submission requires the current published campaign and all existing acceptance checks. Archived campaigns return 404 for submission. GET /api/applications/mine and GET /api/applications/mine/:applicationId retain the signed-in applicant's own submissions across seasons, including their CV access and published results. These records do not grant access to the Executive campaign archive or to other applicants.

Own records from a cancelled campaign include cancelled true, interview null and result null. CV authorization and ownership remain unchanged.

</details>

## 7. Scheduling

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/campaigns/:campaignId/schedule | Executive |
| POST | /api/campaigns/:campaignId/schedule/generate | Executive |
| POST | /api/campaigns/:campaignId/schedule/validate | Executive |
| PUT | /api/campaigns/:campaignId/schedule | Executive |
| POST | /api/campaigns/:campaignId/schedule/confirm | Executive |

Source: [api/05-schedule.md](api/05-schedule.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[Shared conventions/errors](api/README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

### Schedule shape

Success envelope `{schedule:Schedule}`. Fields: campaignId:string, state:draft|confirmed, interviewDate:YYYY-MM-DD, slotDurationMinutes:15|20|30, assignments:Assignment[], conflicts:Conflict[], confirmation:{canConfirm:boolean,blockers:Blocker[]}, confirmedAt:null|ISO-string. An existing campaign without a generated draft returns draft/empty assignments and meaningful blockers; no fake assignments. Empty mode empties every list, not single schedule objects.

Assignment fields are applicationId:string, applicant:{id,fullName}, position:{id,title}, interviewer:null|{id,name}, room:null|{id,name}, slotId:null|string, startsAt/endsAt:null|ISO-string, status:proposed|unassigned|conflict|confirmed, reason:null|string. An unassigned row remains present with its reason (no qualified interviewer/shared slot/room), null assignment references, never auto-rejected. Conflict has code:APPLICANT_OVERLAP|INTERVIEWER_OVERLAP|ROOM_OVERLAP, applicationIds:string[], resourceId:string, message:string. Blocker has code:string,applicationIds:string[],message:string. Counts derive from assignments, not display constants.

Real overlap uses half-open intervals [startsAt,endsAt): adjacent interviews are allowed. Check same applicant, interviewer or room only inside this campaign. Distinct Student A records A01/A02 still share the same applicant resource. Qualification/availability and selected room slots apply even with no overlaps.

**PA4 progression (D2, team decision).** The fresh campaign starts open with its interview setup already saved. Generation closes it at `closesAt`. Confirmation records that closed-state timestamp, then advances the example clock to the end of the interview window. Files 06–08 perform their own transitions. No test-clock or reset endpoint is used.

### POST /api/campaigns/:campaignId/schedule/confirm - order step 1 (refused while open)

#### SCHEDULE-CONFIRM-OPEN — refused, no mutation

```http
POST /api/campaigns/CF-2026-01/schedule/confirm
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "SCHEDULE_NOT_READY",
    "message": "The schedule cannot be confirmed yet.",
    "fields": {
      "campaign": "Generate the schedule to close applications before confirmation."
    }
  }
}
```


### Fresh-seed prelude — shortlist A01 and A02

A03 is already rejected. Slot, room and interviewer configuration is seeded, so no setup write is needed.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A01","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"content-member","title":"Content Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A01","fileName":"CV_StudentA_A01.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"Relevant writing experience.","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A02","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"communications-member","title":"Communications Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A02","fileName":"CV_StudentA_A02.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

### POST /api/campaigns/:campaignId/schedule/generate

Executive only, required campaignId, no body/query. Reads the saved interview setup (date/window/duration/slots/catalogues) and only shortlisted applications. The scheduling form saves any setup changes through the contracted setup PUT before this request; no second conflicting duration source.

Sequentially pick the first available combination of time slot, qualified interviewer and selected available room. Resolved tie order (D5, November 30): shortlisted applications by submittedAt then id, slots chronologically, interviewers by id, rooms by id. Check both parties' availability and every reserved resource; fixed PA3 mock answers are permitted if they obey this rule. Empty inputs generate no fabricated data. Re-generation replaces the mutable draft, never a confirmed schedule.

200 canonical schedule. 400 incomplete/invalid setup with matching setup fields; 401/403/404; 409 CAMPAIGN_LOCKED after confirmation; 500. Generate closes applications (D2): a successful generate makes acceptingApplications false (see 02), so no new submissions are accepted after it. Closure is then a precondition for confirmation.

#### SCHEDULE-GENERATE — A01/A02 shortlisted, A03 rejected

```http
POST /api/campaigns/CF-2026-01/schedule/generate
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "schedule": {
    "campaignId": "CF-2026-01",
    "state": "draft",
    "interviewDate": "2026-12-01",
    "slotDurationMinutes": 20,
    "assignments": [
      {
        "applicationId": "A01",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "content-member",
          "title": "Content Member"
        },
        "interviewer": {
          "id": "int-content",
          "name": "Content Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "proposed",
        "reason": null
      },
      {
        "applicationId": "A02",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "communications-member",
          "title": "Communications Member"
        },
        "interviewer": {
          "id": "int-comms",
          "name": "Communications Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00",
        "status": "proposed",
        "reason": null
      }
    ],
    "conflicts": [],
    "confirmation": {
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

### POST /api/campaigns/:campaignId/applications — closed campaign after generation (moved from 04)

#### APP-CLOSED — after generation, no mutation (D3: closure is reported before duplicate lookup)

Runs after SCHEDULE-GENERATE closes applications (D2). StudentA already owns Content application A01 from the seed, so the request demonstrates that closure takes precedence over duplicate lookup.

```sh
curl -i http://localhost:3001/api/campaigns/CF-2026-01/applications \
  -H "Authorization: Bearer {{token:studentA}}" \
  -F "positionId=content-member" \
  -F "fullName=Student A" \
  -F "studentId=24120001" \
  -F "email=studenta@clubflow.test" \
  -F "motivation=I would like to contribute to the club through this position." \
  -F 'availabilitySlotIds=["slot-0900","slot-0920"]' \
  -F "cv=@{{file:cv.pdf:1KB}};type=application/pdf"
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "CAMPAIGN_CLOSED",
    "message": "This campaign is closed for applications.",
    "fields": {}
  }
}
```

### GET /api/campaigns/:campaignId/schedule

Executive only; required campaignId, no body/query. 200 schedule. 401/403/404/500; no mutation or 409. Confirmation blockers also supply the summary and affected applications.

#### SCHEDULE-READ — after shortlist/generation scenario

```http
GET /api/campaigns/CF-2026-01/schedule
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "schedule": {
    "campaignId": "CF-2026-01",
    "state": "draft",
    "interviewDate": "2026-12-01",
    "slotDurationMinutes": 20,
    "assignments": [
      {
        "applicationId": "A01",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "content-member",
          "title": "Content Member"
        },
        "interviewer": {
          "id": "int-content",
          "name": "Content Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "proposed",
        "reason": null
      },
      {
        "applicationId": "A02",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "communications-member",
          "title": "Communications Member"
        },
        "interviewer": {
          "id": "int-comms",
          "name": "Communications Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00",
        "status": "proposed",
        "reason": null
      }
    ],
    "conflicts": [],
    "confirmation": {
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

#### SETUP-SAVE-409-SLOT-CHANGE — moved from 03; requested slots already referenced (runs after generate)

```http
PUT /api/campaigns/CF-2026-01/interview-setup
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "interviewDate": "2026-12-01",
  "windowStart": "09:20",
  "windowEnd": "10:00",
  "slotDurationMinutes": 20,
  "selectedRoomIds": [
    "R01",
    "R02"
  ],
  "interviewerAssignments": [
    {
      "interviewerId": "int-content",
      "positionIds": [
        "content-member",
        "design-member"
      ],
      "availabilitySlotIds": [
        "slot-0920",
        "slot-0940"
      ]
    },
    {
      "interviewerId": "int-comms",
      "positionIds": [
        "communications-member"
      ],
      "availabilitySlotIds": [
        "slot-0920",
        "slot-0940"
      ]
    }
  ]
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "CONFLICT",
    "message": "This setup change would invalidate existing application availability or schedule references.",
    "fields": {
      "windowStart": "This change would remove slots already selected by applicants or used by the schedule."
    }
  }
}
```


### POST /api/campaigns/:campaignId/schedule/validate

Executive only. JSON `{assignments:AssignmentInput[]}`; no query. Each input: applicationId (required unique shortlisted ID), interviewerId/roomId/slotId (all three existing strings or all null for unassigned). Every shortlisted application is represented exactly once. No applicant/position/status/timestamp fields accepted from client. Valid syntax with a real overlap returns 200 schedule with conflict rows/reasons; no persistence. Use this after Edit/Resolve/+ Assign Slot so people/time/room are rechecked without claiming Save Changes already happened.

400 field errors for malformed/unknown/out-of-campaign references, missing eligible records or combinations violating qualification/availability; input paths include assignments.1.slotId. 401/403/404; 409 locked; 500.

#### SCHEDULE-VALIDATE-CONFLICT — different rooms/interviewers, real shared applicant overlap

```http
POST /api/campaigns/CF-2026-01/schedule/validate
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "assignments": [
    {
      "applicationId": "A01",
      "interviewerId": "int-content",
      "roomId": "R01",
      "slotId": "slot-0900"
    },
    {
      "applicationId": "A02",
      "interviewerId": "int-comms",
      "roomId": "R02",
      "slotId": "slot-0900"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "schedule": {
    "campaignId": "CF-2026-01",
    "state": "draft",
    "interviewDate": "2026-12-01",
    "slotDurationMinutes": 20,
    "assignments": [
      {
        "applicationId": "A01",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "content-member",
          "title": "Content Member"
        },
        "interviewer": {
          "id": "int-content",
          "name": "Content Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "conflict",
        "reason": null
      },
      {
        "applicationId": "A02",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "communications-member",
          "title": "Communications Member"
        },
        "interviewer": {
          "id": "int-comms",
          "name": "Communications Interviewer"
        },
        "room": {
          "id": "R02",
          "name": "Room 2"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "conflict",
        "reason": null
      }
    ],
    "conflicts": [
      {
        "code": "APPLICANT_OVERLAP",
        "applicationIds": [
          "A01",
          "A02"
        ],
        "resourceId": "studentA",
        "message": "A01 and A02 overlap for the same applicant."
      }
    ],
    "confirmation": {
      "canConfirm": false,
      "blockers": [
        {
          "code": "APPLICANT_OVERLAP",
          "applicationIds": [
            "A01",
            "A02"
          ],
          "message": "Resolve the overlapping applicant assignments."
        }
      ]
    },
    "confirmedAt": null
  }
}
```

### PUT /api/campaigns/:campaignId/schedule

Executive only. Same required JSON assignment inputs and validation as validate. 200 returns saved/rechecked draft. Save Changes can retain correctly labelled unresolved conflict/unassigned rows; it does not confirm or expose a draft to other roles. Unknown references/types/availability 400, 401/403/404, locked 409, 500. Atomic save: field errors leave prior saved draft unchanged. Only the API response becomes the client baseline.

#### SCHEDULE-SAVE — resolved adjacent slots

```http
PUT /api/campaigns/CF-2026-01/schedule
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "assignments": [
    {
      "applicationId": "A01",
      "interviewerId": "int-content",
      "roomId": "R01",
      "slotId": "slot-0900"
    },
    {
      "applicationId": "A02",
      "interviewerId": "int-comms",
      "roomId": "R01",
      "slotId": "slot-0920"
    }
  ]
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "schedule": {
    "campaignId": "CF-2026-01",
    "state": "draft",
    "interviewDate": "2026-12-01",
    "slotDurationMinutes": 20,
    "assignments": [
      {
        "applicationId": "A01",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "content-member",
          "title": "Content Member"
        },
        "interviewer": {
          "id": "int-content",
          "name": "Content Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "proposed",
        "reason": null
      },
      {
        "applicationId": "A02",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "communications-member",
          "title": "Communications Member"
        },
        "interviewer": {
          "id": "int-comms",
          "name": "Communications Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00",
        "status": "proposed",
        "reason": null
      }
    ],
    "conflicts": [],
    "confirmation": {
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

### POST /api/campaigns/:campaignId/schedule/confirm

Executive only; required campaignId, no body/query. Rechecks CLOSED campaign, EVERY application screened, EVERY shortlisted application validly assigned and NO applicant/interviewer/room conflict. No assignment = blocked for that shortlisted application. Summary/affected IDs come from schedule.confirmation and field errors; do not silently confirm a filtered subset.

200 confirmed schedule. Confirmation locks campaign configuration, application submission/CV screening and schedule saves/regeneration. Applicant and Interviewer gain only their own confirmed schedule/CV access. C10 assessments and C11 outcomes are later workflow records and remain usable; locking must not accidentally block them.

401/403/404/500; 409 SCHEDULE_NOT_READY on prerequisites, with fields.campaign and/or fields['assignments.A01'] etc naming each affected record/reason; 409 CAMPAIGN_LOCKED on an already confirmed mutation. No arbitrary 400 for an empty valid bodyless request.

**After confirmation (D2, team assumption).** The 200 answer above is the state after the advance to after-interviews. Confirmation does not change `closesAt` or the interview date. Assessments (06) and results (07) stay usable by their assigned roles after confirmation, as the C10 and C11 rules require.

#### SCHEDULE-CONFIRM — same campaign after closure, reviews/assignments valid

Requires the agreed clock/lifecycle transition. Do not claim this happened just because the example appears later in this file.

```http
POST /api/campaigns/CF-2026-01/schedule/confirm
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "schedule": {
    "campaignId": "CF-2026-01",
    "state": "confirmed",
    "interviewDate": "2026-12-01",
    "slotDurationMinutes": 20,
    "assignments": [
      {
        "applicationId": "A01",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "content-member",
          "title": "Content Member"
        },
        "interviewer": {
          "id": "int-content",
          "name": "Content Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0900",
        "startsAt": "2026-12-01T09:00:00+07:00",
        "endsAt": "2026-12-01T09:20:00+07:00",
        "status": "confirmed",
        "reason": null
      },
      {
        "applicationId": "A02",
        "applicant": {
          "id": "studentA",
          "fullName": "Student A"
        },
        "position": {
          "id": "communications-member",
          "title": "Communications Member"
        },
        "interviewer": {
          "id": "int-comms",
          "name": "Communications Interviewer"
        },
        "room": {
          "id": "R01",
          "name": "Room 1"
        },
        "slotId": "slot-0920",
        "startsAt": "2026-12-01T09:20:00+07:00",
        "endsAt": "2026-12-01T09:40:00+07:00",
        "status": "confirmed",
        "reason": null
      }
    ],
    "conflicts": [],
    "confirmation": {
      "canConfirm": false,
      "blockers": []
    },
    "confirmedAt": "2026-11-30T18:00:00+07:00"
  }
}
```

#### CSV table export

Client exports its API-backed schedule table, not an uncontracted download endpoint. Include application/position/time/interviewer/room/status/reason, preserve CSV quoting, and do not include private review notes. Draft export remains Executive-only; role screens receive only their own interviews.

</details>

## 8. Interviews and assessments

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/interviews/history | Interviewer (assigned only) |
| GET | /api/interviews/history/:campaignId | Interviewer (assigned only) |
| GET | /api/interviews/mine | Interviewer (assigned only) |
| GET | /api/interviews/:interviewId | Interviewer (assigned only) |
| PUT | /api/interviews/:interviewId/assessment | Interviewer (assigned only) |

Source: [api/06-interviews.md](api/06-interviews.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[Shared conventions/errors](api/README.md) apply. All error envelopes include code/message/fields. The integrated lifecycle decisions are recorded in [the contract integration review](planning/CONTRACT-INTEGRATION.md); the product-owner completion clarification (D8) remains pending. Example clock/state prerequisites are stated rather than silently reset.

### Interview / Assessment types and visibility

Interview: {id:string,campaignId:string,applicationId:string,applicant:{id,fullName},position:{id,title},startsAt:ISO-string,endsAt:ISO-string,room:{id,name},cv:CV-metadata,assessment:null|Assessment}. Return only the assigned confirmed interview and its relevant applicant/CV metadata. Never include reviewerNotes, draftResult or other users' interviews.

Assessment: {id:string,interviewId:string,notes:string,recommendation:pass|fail,submittedAt:ISO-string}. One record per interview. These fields are a proposed minimal evaluation form; no score scale is invented. Executive final decision is independent of interviewer recommendation. Submitted notes are nonblank; request fields and matching 400 errors use notes/recommendation.

Completion rule (team technical decision, 2026-11-30): server time >= interview.endsAt (Asia/Saigon timestamp comparison). After-interviews clock (D2): once SCHEDULE-CONFIRM succeeds the mock serverTime is fixed at 2026-12-01T10:00:00+07:00, after the last sample slot ends (10:00); every sample interview is then complete. Interview IDs I01 (A01, 09:00-09:20) and I02 (A02, 09:20-09:40) exist from confirmation; the example answers use this clock for submittedAt. No interviewer-controlled completion checkbox/test-clock API is introduced. The product-owner completion clarification remains pending (D8); if it differs, update this rule before final acceptance. Only confirmed schedules are visible to Interviewer.

### Fresh-seed prelude — shortlist, generate, confirm

The seed has complete interview setup, submitted A01/A02 and rejected A03. Confirming creates I01/I02 and advances the clock to the end of the interview window.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A01","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"content-member","title":"Content Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A01","fileName":"CV_StudentA_A01.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"Relevant writing experience.","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A02","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"communications-member","title":"Communications Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A02","fileName":"CV_StudentA_A02.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/generate
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"draft","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"proposed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"proposed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":true,"blockers":[]},"confirmedAt":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/confirm
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"confirmed","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"confirmed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"confirmed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":false,"blockers":[]},"confirmedAt":"2026-11-30T18:00:00+07:00"}}
```

### GET /api/interviews/mine

Interviewer only; no query/body/userId. 200 `{interviews:Interview[]}` sorted startsAt/id ascending, only caller-assigned records from confirmed schedule. Before confirmation/no assignments/empty mode returns 200 empty array, not another user's draft interviews. 401/403/500; no 404 for an empty list.

#### INTERVIEWS-MINE — after C9, before assessment

```http
GET /api/interviews/mine
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "interviews": [
    {
      "id": "I01",
      "campaignId": "CF-2026-01",
      "applicationId": "A01",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      },
      "position": {
        "id": "content-member",
        "title": "Content Member"
      },
      "startsAt": "2026-12-01T09:00:00+07:00",
      "endsAt": "2026-12-01T09:20:00+07:00",
      "room": {
        "id": "R01",
        "name": "Room 1"
      },
      "cv": {
        "id": "cv-A01",
        "fileName": "CV_StudentA_A01.pdf",
        "mimeType": "application/pdf",
        "sizeBytes": 1024
      },
      "assessment": null
    }
  ]
}
```

#### INTERVIEWS-MINE-401

```http
GET /api/interviews/mine
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### INTERVIEWS-MINE-403

```http
GET /api/interviews/mine
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

### GET /api/interviews/:interviewId

Interviewer only, required ID, no query/body. 200 `{interview:Interview}`. 401 missing/invalid; 403 wrong role; 404 absent/not-assigned/not-yet-confirmed with `Interview not found.`; 500. Link to protected CV GET from 04-applications with bearer header, not a public blob path. Refresh/detail view includes the actual saved assessment after submit.

#### INTERVIEW-DETAIL

```http
GET /api/interviews/I01
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "interview": {
    "id": "I01",
    "campaignId": "CF-2026-01",
    "applicationId": "A01",
    "applicant": {
      "id": "studentA",
      "fullName": "Student A"
    },
    "position": {
      "id": "content-member",
      "title": "Content Member"
    },
    "startsAt": "2026-12-01T09:00:00+07:00",
    "endsAt": "2026-12-01T09:20:00+07:00",
    "room": {
      "id": "R01",
      "name": "Room 1"
    },
    "cv": {
      "id": "cv-A01",
      "fileName": "CV_StudentA_A01.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "assessment": null
  }
}
```

#### INTERVIEW-NOT-ASSIGNED — no applicant data returned

```http
GET /api/interviews/I02
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Interview not found.",
    "fields": {}
  }
}
```

#### INTERVIEW-DETAIL-401

```http
GET /api/interviews/I01
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### INTERVIEW-DETAIL-403

```http
GET /api/interviews/I01
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

### PUT /api/interviews/:interviewId/assessment

Assigned Interviewer only. Required ID, no query. JSON {notes:string,recommendation:pass|fail}, both required, no client-selected author/application ID. Notes limit (team decision D6): 1 to 1000 characters after trimming whitespace. Only a completed confirmed interview can be assessed.

201 `{assessment:Assessment}` on first create. Idempotency policy (team decision D6): retry of identical saved input returns 200 with the existing assessment/time; a different second assessment returns 409 ASSESSMENT_EXISTS instead of replacing it. Precedence (team clarification, 2026-11-30): request validation (400) runs before the existing-assessment check, so a malformed body sent for an already-assessed interview returns 400, not 409. Client disables submit while pending and renders API answer. Idempotency preserves one record and is a reviewable technical policy, not a claimed owner decision.

400 VALIDATION_ERROR field messages; 401; 403 wrong role; 404 absent/unassigned/unconfirmed; 409 INTERVIEW_NOT_COMPLETED before completion or ASSESSMENT_EXISTS on a different second assessment; 500. No Executive can submit on behalf of the assigned Interviewer through this route.

#### ASSESSMENT-CONTENT — after I01 completion, first assessment

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "notes": "Clear examples and relevant experience.",
  "recommendation": "pass"
}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "assessment": {
    "id": "AS01",
    "interviewId": "I01",
    "notes": "Clear examples and relevant experience.",
    "recommendation": "pass",
    "submittedAt": "2026-12-01T10:00:00+07:00"
  }
}
```

#### ASSESSMENT-RETRY-IDENTICAL — same input, existing record kept

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "notes": "Clear examples and relevant experience.",
  "recommendation": "pass"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "assessment": {
    "id": "AS01",
    "interviewId": "I01",
    "notes": "Clear examples and relevant experience.",
    "recommendation": "pass",
    "submittedAt": "2026-12-01T10:00:00+07:00"
  }
}
```

#### ASSESSMENT-409-EXISTS — different second assessment is not replaced

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "notes": "Changed view after the interview.",
  "recommendation": "fail"
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "ASSESSMENT_EXISTS",
    "message": "This interview already has an assessment.",
    "fields": {}
  }
}
```

#### ASSESSMENT-409-NOT-COMPLETED — non-executable shape

This file's confirmation prelude advances directly past interview completion. This shape documents the answer; it is not an executable example.

```json
{"error":{"code":"INTERVIEW_NOT_COMPLETED","message":"The interview has not completed yet.","fields":{}}}
```

#### ASSESSMENT-COMMS — separately assigned account/application

```http
PUT /api/interviews/I02/assessment
Authorization: Bearer {{token:int-comms}}
Content-Type: application/json

{
  "notes": "Communication examples need more detail.",
  "recommendation": "fail"
}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "assessment": {
    "id": "AS02",
    "interviewId": "I02",
    "notes": "Communication examples need more detail.",
    "recommendation": "fail",
    "submittedAt": "2026-12-01T10:00:00+07:00"
  }
}
```

#### ASSESSMENT-400

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "notes": "   ",
  "recommendation": "maybe"
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "notes": "Enter notes of 1 to 1000 characters.",
      "recommendation": "Choose pass or fail."
    }
  }
}
```

#### ASSESSMENT-401

```http
PUT /api/interviews/I01/assessment
Content-Type: application/json

{
  "notes": "Clear examples and relevant experience.",
  "recommendation": "pass"
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### ASSESSMENT-403

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "notes": "Clear examples and relevant experience.",
  "recommendation": "pass"
}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### ASSESSMENT-404

```http
PUT /api/interviews/I02/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{
  "notes": "Clear examples and relevant experience.",
  "recommendation": "pass"
}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Interview not found.",
    "fields": {}
  }
}
```

### Campaign visibility across seasons

GET /api/interviews/mine lists only confirmed assignments in the current published campaign. The following read-only endpoints require an Interviewer token and accept no query or body. Missing authentication returns 401, other roles 403 and unsupported input 400.

- GET /api/interviews/history returns 200 with `{campaigns: [{id, name, clubName, archivedAt, interviewCount}]}` newest first, or an empty list. Only confirmed assignments belonging to this interviewer count. Setup membership alone grants no access.
- GET /api/interviews/history/:campaignId returns 200 with `{interviews: Interview[]}` limited to the caller's confirmed assignments, or 404 for a missing, active or unrelated campaign.
- Historical rows and their GET /api/interviews/:interviewId detail include `archived: true`. Private CV access still requires assignment. Assessment writes on an assigned archived record return 409 CAMPAIGN_LOCKED, including retries.

Cancelled seasons remain visible only for confirmed assignments. History, assigned historical rows and detail include cancelled true for those seasons. All assessment writes are locked.

</details>

## 9. Results

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/campaigns/:campaignId/results | Executive |
| PATCH | /api/applications/:applicationId/result | Executive |
| POST | /api/campaigns/:campaignId/results/publish | Executive |

Source: [api/07-results.md](api/07-results.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[Shared conventions/errors](api/README.md) apply. All error envelopes include code/message/fields. The integrated lifecycle decisions are recorded in [the contract integration review](planning/CONTRACT-INTEGRATION.md); the D8 product-owner wording remains pending. Example clock/state prerequisites are stated rather than silently reset.

### Fresh-seed prelude — shortlist, generate, confirm, assess

The seed already has the interview setup. A03 (studentB) is rejected at seed and needs neither an assignment nor an assessment.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A01","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"content-member","title":"Content Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A01","fileName":"CV_StudentA_A01.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"Relevant writing experience.","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A02","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"communications-member","title":"Communications Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A02","fileName":"CV_StudentA_A02.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/generate
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"draft","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"proposed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"proposed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":true,"blockers":[]},"confirmedAt":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/confirm
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"confirmed","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"confirmed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"confirmed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":false,"blockers":[]},"confirmedAt":"2026-11-30T18:00:00+07:00"}}
```

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{"notes":"Clear examples and relevant experience.","recommendation":"pass"}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"assessment":{"id":"AS01","interviewId":"I01","notes":"Clear examples and relevant experience.","recommendation":"pass","submittedAt":"2026-12-01T10:00:00+07:00"}}
```

```http
PUT /api/interviews/I02/assessment
Authorization: Bearer {{token:int-comms}}
Content-Type: application/json

{"notes":"Communication examples need more detail.","recommendation":"fail"}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"assessment":{"id":"AS02","interviewId":"I02","notes":"Communication examples need more detail.","recommendation":"fail","submittedAt":"2026-12-01T10:00:00+07:00"}}
```

### GET /api/campaigns/:campaignId/results

Executive only; required campaignId, no query/body. 200 `{campaignId:string,publishedAt:null|ISO-string,applications:ResultRow[]}`. Each row has `applicationId:string`, `applicant:{id:string,fullName:string}`, `position:{id:string,title:string}`, `screeningStatus:submitted|shortlisted|rejected`, `interviewId:null|string`, `assessment:null|Assessment`, and `decision:null|pass|fail`. Reads every application, not merely shortlisted ones; no CV-screening decision is overwritten by result entry. `[]` is valid. Errors: 401/403/404/500.

#### RESULTS-READ — after interviews/assessments, before decisions

```http
GET /api/campaigns/CF-2026-01/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": "CF-2026-01",
  "publishedAt": null,
  "applications": [
    {
      "applicationId": "A01",
      "applicant": {"id":"studentA","fullName":"Student A"},
      "position": {"id":"content-member","title":"Content Member"},
      "screeningStatus": "shortlisted",
      "interviewId": "I01",
      "assessment": {
        "id": "AS01",
        "interviewId": "I01",
        "notes": "Clear examples and relevant experience.",
        "recommendation": "pass",
        "submittedAt": "2026-12-01T10:00:00+07:00"
      },
      "decision": null
    },
    {
      "applicationId": "A02",
      "applicant": {"id":"studentA","fullName":"Student A"},
      "position": {"id":"communications-member","title":"Communications Member"},
      "screeningStatus": "shortlisted",
      "interviewId": "I02",
      "assessment": {
        "id": "AS02",
        "interviewId": "I02",
        "notes": "Communication examples need more detail.",
        "recommendation": "fail",
        "submittedAt": "2026-12-01T10:00:00+07:00"
      },
      "decision": null
    },
    {
      "applicationId": "A03",
      "applicant": {"id":"studentB","fullName":"Student B"},
      "position": {"id":"design-member","title":"Design Member"},
      "screeningStatus": "rejected",
      "interviewId": null,
      "assessment": null,
      "decision": null
    }
  ]
}
```

#### RESULTS-READ-401

```http
GET /api/campaigns/CF-2026-01/results
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### RESULTS-READ-403

```http
GET /api/campaigns/CF-2026-01/results
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### RESULTS-READ-404

```http
GET /api/campaigns/CF-9999/results
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

#### RESULTS-PUBLISH-409-NOT-READY — decisions missing

This probe runs before the draft decisions below (examples execute top to bottom); it proves publication is refused without a partial publish.

```http
POST /api/campaigns/CF-2026-01/results/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "RESULTS_NOT_READY",
    "message": "Results cannot be published yet.",
    "fields": {
      "applications.A01": "Enter a final decision.",
      "applications.A02": "Enter a final decision.",
      "applications.A03": "Enter a final decision."
    }
  }
}
```

### PATCH /api/applications/:applicationId/result

Executive only; required applicationId; JSON `{decision:pass|fail}`, required, no query or author field. 200 `{applicationId:string,decision:pass|fail,publishedAt:null}` stores an unpublished final decision for that application only. Applicant reads remain result:null until publish; no notification yet. An assessment recommendation does not itself publish or auto-pass a record.

400 invalid/missing decision; 401/403/404; 409 SCHEDULE_NOT_READY before confirmed schedule, INTERVIEW_NOT_COMPLETED for an assigned interview that has not completed under the reviewed completion rule, RESULTS_PUBLISHED if already published; 500. No interview/assessment is fabricated for a screened-out application. This route is a post-C9 workflow write and is not accidentally disabled by the campaign/source-data lock.

Team decision D7 (2026-11-30): a screened-out application (A03) requires a final decision but has no fabricated interview or assessment; unpublished decisions may be edited; publication freezes decisions. The A03 example therefore uses fail without implying an early or public decision. No notification is created before publication.

```http
PATCH /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "pass"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A01",
  "decision": "pass",
  "publishedAt": null
}
```

```http
PATCH /api/applications/A02/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "fail"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A02",
  "decision": "fail",
  "publishedAt": null
}
```

```http
PATCH /api/applications/A03/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "fail"
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applicationId": "A03",
  "decision": "fail",
  "publishedAt": null
}
```

#### RESULT-PATCH-400

```http
PATCH /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "maybe"
}
```

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Correct the highlighted fields.",
    "fields": {
      "decision": "Choose pass or fail."
    }
  }
}
```

#### RESULT-PATCH-401

```http
PATCH /api/applications/A01/result
Content-Type: application/json

{
  "decision": "pass"
}
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### RESULT-PATCH-403

```http
PATCH /api/applications/A01/result
Authorization: Bearer {{token:studentA}}
Content-Type: application/json

{
  "decision": "pass"
}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### RESULT-PATCH-404

```http
PATCH /api/applications/A99/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "pass"
}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Application not found.",
    "fields": {}
  }
}
```

#### RESULT-PATCH-409-NON-EXECUTABLE — schedule/completion shapes

The in-file prelude passes confirmation and interview completion before any result requests. These are non-executable response shapes.

```json
{"error":{"code":"SCHEDULE_NOT_READY","message":"The schedule cannot be confirmed yet.","fields":{}}}
```

```json
{"error":{"code":"INTERVIEW_NOT_COMPLETED","message":"The interview has not completed yet.","fields":{}}}
```

### POST /api/campaigns/:campaignId/results/publish

Executive only; required campaignId, no query/body. Publication prerequisites (team decision D7, 2026-11-30): confirmed schedule; all scheduled interviews completed with their one assessment; every application has a draft pass/fail decision. Screened-out applications do not require a fabricated interview/assessment. These checks implement the described after-interview workflow; the D8 product-owner wording remains pending.

200 `{campaignId:string,publishedAt:ISO-string,publishedApplicationIds:string[]}`. Atomic publication exposes each own application.result and its own in-app notification together. One application's result never updates another's decision. Applicants/Interviewers cannot call this endpoint. No external email/push/persistent delivery claimed.

401/403/404/500; 409 RESULTS_NOT_READY with fields['applications.A01'] etc identifying missing decision/assessment/completion, no partial publish. Publication runs on the after-interviews clock defined in 06 (examples use 2026-12-01T10:05:00+07:00, after every sample interview has ended). Repeat publication of unchanged already-published results returns the same 200/timestamp/IDs without duplicate notifications (team decision D7); later decision edits return RESULTS_PUBLISHED until owners explicitly agree another workflow.

#### RESULTS-PUBLISH — all three decisions entered, interviews completed

```http
POST /api/campaigns/CF-2026-01/results/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": "CF-2026-01",
  "publishedAt": "2026-12-01T10:05:00+07:00",
  "publishedApplicationIds": [
    "A01",
    "A02",
    "A03"
  ]
}
```

#### PUBLISH-401

```http
POST /api/campaigns/CF-2026-01/results/publish
```

```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json

{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Sign in to continue.",
    "fields": {}
  }
}
```

#### PUBLISH-403

```http
POST /api/campaigns/CF-2026-01/results/publish
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "error": {
    "code": "FORBIDDEN",
    "message": "This action is not available for your role.",
    "fields": {}
  }
}
```

#### PUBLISH-404

```http
POST /api/campaigns/CF-9999/results/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "Campaign not found.",
    "fields": {}
  }
}
```

#### PUBLISH-REPEAT — unchanged repeat returns the same publication

```http
POST /api/campaigns/CF-2026-01/results/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "campaignId": "CF-2026-01",
  "publishedAt": "2026-12-01T10:05:00+07:00",
  "publishedApplicationIds": [
    "A01",
    "A02",
    "A03"
  ]
}
```

#### RESULT-PATCH-409-PUBLISHED — edits after publication

```http
PATCH /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "decision": "fail"
}
```

```http
HTTP/1.1 409 Conflict
Content-Type: application/json

{
  "error": {
    "code": "RESULTS_PUBLISHED",
    "message": "Published results cannot be edited.",
    "fields": {}
  }
}
```

</details>

## 10. Notifications

| Method | Endpoint | Access |
| --- | --- | --- |
| GET | /api/notifications/mine | Applicant (owner only) |

Source: [api/08-notifications.md](api/08-notifications.md).

<details>
<summary>Full contract: DTOs, validation, workflow and executable examples</summary>

[API conventions](api/README.md). Run this file on its own from a fresh seed.

### Fresh-seed prelude — shortlist through publication

The fresh seed has complete interview setup, submitted A01/A02 and rejected A03. This file creates all later state itself.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A01","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"content-member","title":"Content Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A01","fileName":"CV_StudentA_A01.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"Relevant writing experience.","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"shortlisted"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A02","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"communications-member","title":"Communications Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A02","fileName":"CV_StudentA_A02.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-28T10:00:00+07:00","status":"shortlisted","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/generate
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"draft","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"proposed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"proposed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":true,"blockers":[]},"confirmedAt":null}}
```

```http
POST /api/campaigns/CF-2026-01/schedule/confirm
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"schedule":{"campaignId":"CF-2026-01","state":"confirmed","interviewDate":"2026-12-01","slotDurationMinutes":20,"assignments":[
  {"applicationId":"A01","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"content-member","title":"Content Member"},"interviewer":{"id":"int-content","name":"Content Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0900","startsAt":"2026-12-01T09:00:00+07:00","endsAt":"2026-12-01T09:20:00+07:00","status":"confirmed","reason":null},
  {"applicationId":"A02","applicant":{"id":"studentA","fullName":"Student A"},"position":{"id":"communications-member","title":"Communications Member"},"interviewer":{"id":"int-comms","name":"Communications Interviewer"},"room":{"id":"R01","name":"Room 1"},"slotId":"slot-0920","startsAt":"2026-12-01T09:20:00+07:00","endsAt":"2026-12-01T09:40:00+07:00","status":"confirmed","reason":null}
],"conflicts":[],"confirmation":{"canConfirm":false,"blockers":[]},"confirmedAt":"2026-11-30T18:00:00+07:00"}}
```

```http
PUT /api/interviews/I01/assessment
Authorization: Bearer {{token:int-content}}
Content-Type: application/json

{"notes":"Clear examples and relevant experience.","recommendation":"pass"}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"assessment":{"id":"AS01","interviewId":"I01","notes":"Clear examples and relevant experience.","recommendation":"pass","submittedAt":"2026-12-01T10:00:00+07:00"}}
```

```http
PUT /api/interviews/I02/assessment
Authorization: Bearer {{token:int-comms}}
Content-Type: application/json

{"notes":"Communication examples need more detail.","recommendation":"fail"}
```

```http
HTTP/1.1 201 Created
Content-Type: application/json

{"assessment":{"id":"AS02","interviewId":"I02","notes":"Communication examples need more detail.","recommendation":"fail","submittedAt":"2026-12-01T10:00:00+07:00"}}
```

```http
PATCH /api/applications/A01/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"pass"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"applicationId":"A01","decision":"pass","publishedAt":null}
```

```http
PATCH /api/applications/A02/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"fail"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"applicationId":"A02","decision":"fail","publishedAt":null}
```

```http
PATCH /api/applications/A03/result
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"decision":"fail"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"applicationId":"A03","decision":"fail","publishedAt":null}
```

```http
POST /api/campaigns/CF-2026-01/results/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"campaignId":"CF-2026-01","publishedAt":"2026-12-01T10:05:00+07:00","publishedApplicationIds":["A01","A02","A03"]}
```

### GET /api/notifications/mine

Applicant only; no query/body. Authenticated caller only. Success 200 `{notifications:Notification[]}`, ordered by createdAt then id descending. No records is a meaningful empty array, also in empty mode.

| Field | Type | Meaning |
|---|---|---|
| id | string | Stable notification ID |
| applicationId | string | Own application only; links to own result |
| kind | application_result | Result-publication event |
| message | string | API-supplied wording, owner citation pending |
| createdAt | ISO string | Publication-event timestamp, explicit offset |

Executive publication makes the result and one notification per application visible together, based on the applications that actually exist. Repeating publication does not duplicate notifications. This endpoint only reads the caller's notifications; it returns no private notes or other users' records.

Errors: 401 missing/invalid token; 403 wrong role; 500 error mode. No 400/404/409 on the parameterless list.

#### NOTIFICATIONS-OWN — after C11

After the in-file publication, studentA sees only notifications for A01 and A02.

```http
GET /api/notifications/mine
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "notifications": [
    {
      "id": "N02",
      "applicationId": "A02",
      "kind": "application_result",
      "message": "The result for application A02 has been published. Open it to view the decision.",
      "createdAt": "2026-12-01T10:05:00+07:00"
    },
    {
      "id": "N01",
      "applicationId": "A01",
      "kind": "application_result",
      "message": "The result for application A01 has been published. Open it to view the decision.",
      "createdAt": "2026-12-01T10:05:00+07:00"
    }
  ]
}
```

#### NOTIFICATIONS-STUDENTB — A03 only

```http
GET /api/notifications/mine
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"notifications":[{"id":"N03","applicationId":"A03","kind":"application_result","message":"The result for application A03 has been published. Open it to view the decision.","createdAt":"2026-12-01T10:05:00+07:00"}]}
```

#### APPLICATION-OWN-PUBLISHED — own result after C9/C11

```http
GET /api/applications/mine/A01
Authorization: Bearer {{token:studentA}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
    "id": "A01",
    "campaignId": "CF-2026-01",
    "campaignName": "ClubFlow Recruitment 2026",
    "position": {
      "id": "content-member",
      "title": "Content Member"
    },
    "applicant": {
      "id": "studentA",
      "fullName": "Student A",
      "studentId": "24120001",
      "email": "studenta@clubflow.test"
    },
    "cv": {
      "id": "cv-A01",
      "fileName": "CV_StudentA_A01.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-28T10:00:00+07:00",
    "status": "shortlisted",
    "interview": {
      "id": "I01",
      "startsAt": "2026-12-01T09:00:00+07:00",
      "endsAt": "2026-12-01T09:20:00+07:00",
      "room": {
        "id": "R01",
        "name": "Room 1"
      }
    },
    "result": {
      "decision": "pass",
      "publishedAt": "2026-12-01T10:05:00+07:00"
    }
  }
}
```

#### Before publication / no notifications (non-executable shape)

```json
{"notifications":[]}
```

### Campaign visibility across seasons

Closing a campaign preserves published result notifications for the owner of the corresponding application. The recipient cannot see notifications from seasons in which they never applied.

</details>

## 11. Scenario and execution

- The fresh seed starts at `APP_TODAY=2026-11-29T09:00:00+07:00` with a published, open campaign and complete interview setup. StudentA owns submitted A01 (Content) and A02 (Communications); studentB owns rejected A03 (Design). Only file 04 creates A04 for studentA's separate Design submission. A01's seeded screening note is Executive-only. No schedule, assessment, final decision or notification is seeded.
- The Executive can save a published, unconfirmed campaign back to draft and publish a complete draft. An incomplete publish returns 400 without changing the draft. `PUT /api/campaigns/current` can create a draft if none exists; the workspace uses POST /api/campaigns for explicit creation. Confirmation locks campaign configuration.
- D2: generation closes applications at `2026-11-30T18:00:00+07:00`. Confirmation records that instant and advances the example clock to `2026-12-01T10:00:00+07:00`. Results publication occurs at `2026-12-01T10:05:00+07:00`. No test-clock or reset endpoint.
- D4: slot/date/window/duration changes that would invalidate existing application or schedule references return 409 CONFLICT; no silent migration.
- D5: generation tie order is submittedAt then id; slots chronological; interviewer id; room id.
- D6: interview completion is server time >= endsAt; notes 1–1000 characters after trimming; identical retry 200, different second assessment 409 ASSESSMENT_EXISTS.
- D7: screened-out A03 requires a decision but no interview/assessment; identical republish returns 200; post-publication edits return 409 RESULTS_PUBLISHED; unpublished edits are allowed.
- D8: product-owner wording is still pending; no citation or link is invented.

These scenario conventions do not claim product-owner approval.

Stop/reseed/restart independently for each original resource file, or use the disposable fixture replay described in the audit. Run the unchanged checker with `node contract-check.mjs --repo . --only <file.md>`. Do not execute the combined document as one stateful sequence. Default checker success compares status and field shapes; value notes are not strict-value acceptance.

Local checks: `npm run format:check`, `npm run lint`, `npm test`, `npm run build`, `npm run docs:api:check`. Setup and evidence boundaries: [BACKEND](../BACKEND.md), [FRONTEND](../FRONTEND.md), [HARNESS](../HARNESS.md). Preserved PA3 mock behavior and historical status/decision notes remain in the [canonical index](api/README.md) and [integration record](planning/CONTRACT-INTEGRATION.md).

## Changes

- 2026-12-28: Simplified the architecture overview and module descriptions. API contracts are unchanged.
- 2026-12-15: Organized the single reading file into architecture, shared conventions and eight module endpoint tables with expandable complete contracts. Kept canonical sources, API semantics and executable examples unchanged; separated historical milestone status from current verification.
