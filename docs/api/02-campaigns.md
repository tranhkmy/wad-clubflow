# Campaigns — Thuý (C1/C3)

**Status:** PA4 campaign contract. The existing PA3 mock does not implement these draft and publication transitions; the examples have not been checked against a live PA4 API.

[API conventions](README.md). Run this file on its own from the published/open seed.

## Fields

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

## GET /api/campaigns/current

Roles: Visitor, Applicant, Interviewer, Executive. No parameters/body. Optional Authorization must be valid if supplied. Executive can see the current draft; other callers see only a published campaign.

Success 200: `{campaign:Campaign,serverTime:ISO-string}`; no applicant/private-note data. Error 401 invalid supplied token; 404 no visible campaign; 500 mock error mode. No 400/403/409 on this valid parameterless read. Empty mode empties nested lists while the single campaign still answers.

### CAM-READ-PUBLIC — published/open scenario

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

## GET /api/campaigns/:campaignId

Executive only. Required campaignId string; no query/body. Used to load saved draft/preview from API without publishing.

Success 200 uses the same envelope. Errors: 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 500 error mode.

### CAM-READ-DRAFT — Executive read of the published, open startup campaign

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

## PUT /api/campaigns/current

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

### CAM-SAVE-INCOMPLETE — published, unconfirmed campaign saved with incomplete fields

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

### CAM-PUBLISH-INCOMPLETE — incomplete draft refuses publication and stays a draft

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

### CAM-READ-INCOMPLETE — failed publication leaves the draft unchanged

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

### CAM-SAVE — complete fields saved while remaining a draft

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

### CAM-SAVE-INVALID — no mutation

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

## POST /api/campaigns/:campaignId/publish

Executive only. Required campaignId string, no query/body. Validates the saved draft's required fields/dates/rows/quotas; failure leaves it unchanged. The client stays on screen with accessible field errors and retains unsaved input. No silent save of a different form body.

Success 200 envelope has `status: published`; `acceptingApplications` follows the campaign's opening and closure rules. Errors: 400 VALIDATION_ERROR for incomplete/invalid publication fields; 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 409 CAMPAIGN_LOCKED after C9; 500 error mode.

### CAM-PUBLISH — complete draft publishes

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

### CAM-PUBLISH-404 — unknown campaign

```http
POST /api/campaigns/CF-9999/publish
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{"error":{"code":"NOT_FOUND","message":"Campaign not found.","fields":{}}}
```

## Campaign history extension

The Executive can retain completed seasons for one club. Apply migration 003 before using these routes. The existing draft and published statuses are unchanged. An archived season is a former published campaign whose results are final. Its club name is frozen at rollover.

### GET /api/campaigns

Executive only. No parameters or body. Returns 200 with a campaigns array for the signed-in club, newest archive first. Each entry includes id, name, clubName, archivedAt, publishedAt, applicationCount and passCount. An empty array is valid. The existing campaign by ID, applications, private CV, schedule and results reads retain their authorization and only show the requested records.

### POST /api/campaigns/:campaignId/close

Executive only, no query or body. Closes the current campaign after schedule confirmation and result publication. The response is 200 with archivedCampaignId. This operation archives the season without opening another draft. Both public and Executive current reads return 404 between seasons. Premature closure returns 409 CAMPAIGN_INCOMPLETE. Closing again returns 409 CAMPAIGN_CHANGED.

### POST /api/campaigns

Executive only, no query or body. Creates a blank draft for the authenticated Executive's club when no campaign is current. Returns 201 with campaign and serverTime, or 409 CAMPAIGN_EXISTS while there is any current draft or published campaign. A transaction lock serializes competing requests. The clock starts no earlier than the last result publication. The UI combines the current read with the history list to label records Draft, Active or Archived. Active indicates a current published season, independently of whether submissions are open.

### POST /api/campaigns/:campaignId/archive

Compatibility endpoint for explicit combined archive and creation. The workspace uses the two separate actions above. Publishing never calls this endpoint.

Executive only. No query or body. Requires the current campaign ID, a confirmed schedule and published results. One transaction marks it non-current, snapshots its club name and creates one empty current draft with a new ID for the same club. The workflow clock starts at the later of APP_TODAY and the preceding publication. Accounts and rooms remain available. Departments, positions, setup, applications, decisions and schedules are not copied. Returns 201 with the usual campaign and serverTime envelope for the new draft. Public current reads return 404 until the draft is published.

These routes reject bad input with 400, missing authentication with 401 and other roles with 403. Unknown or foreign archive IDs return 404. Premature rollover returns 409 CAMPAIGN_INCOMPLETE. Repeated or stale requests return 409 CAMPAIGN_CHANGED. The editor also sends an optional X-Campaign-Id header on PUT /api/campaigns/current to reject saves from an outdated tab with 409 CAMPAIGN_CHANGED. Existing clients can omit the header.

### POST /api/campaigns/:campaignId/cancel

Only the Executive may cancel the current draft or published campaign before final results are published. No query or request body. Returns 200 with `{cancelledCampaignId}`. Invalid input returns 400, missing authentication 401, other roles 403, unknown or foreign IDs 404 and stale or completed campaigns 409. Cancellation is terminal. It stops submissions and all changes, keeps records read-only and allows explicit creation of the next season. GET /api/campaigns includes cancelled entries with cancelled true, archivedAt as their cancellation time, actual application counts, publishedAt null and passCount zero. Draft decisions are not final results. Completed campaigns continue to use close.

Publication by ID requires the current campaign. A stale ID for a previous campaign returns 409 CAMPAIGN_CHANGED even without a schedule lock. The editor sends X-Campaign-Id on updates so a stale tab cannot overwrite the next campaign.

Campaign reads include optional `applicationsClosed: true` once intake is explicitly closed or a schedule exists. This takes priority over future opening dates. Public Home and Recruitment show the current published campaign only when accepting applications or awaiting its opening time according to serverTime. Upcoming listings do not allow submission.

## Changes

- 2026-12-29 - Added separate Executive close and create operations and documented the interval between seasons.

- 2026-12-29 - Added executive history, atomic rollover and the optional stale-tab check.


- 2026-11-29: Added Thuý's C1/C3 review draft, typed draft/save/publish fields, roles/errors and scenario-labelled examples. Shared approval, initial lifecycle, published-edit policy and live verification remain pending; no mock/client code changed.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: Updated status references because My/Tiến resource drafts now exist; campaign schema/examples unchanged. Final lifecycle and owner review remain pending.

- 2026-11-30: Added the closure note and the acceptingApplications definition: applications close on schedule generation (team assumption D2, requested by Tien), and closesAt is the advertised deadline rather than the closing trigger. Why: a single fixed mock clock cannot show the campaign as open and closed under the same closesAt rule without a timeline contradiction. No example, endpoint or field name changed.

- 2026-11-30: Lifecycle alignment with the startup published/open campaign (CONTRACT-INTEGRATION item 1, D2). CAM-READ-DRAFT now reads the published startup campaign as Executive (status published, acceptingApplications true). CAM-SAVE and CAM-PUBLISH need a saved draft, which a fresh startup does not have, so their fences are text and their headings say non-executable; request and answer bodies are unchanged. Still open: no executable 200 example exists for PUT /api/campaigns/current or POST /api/campaigns/:campaignId/publish until the team decides whether a published campaign can be edited or republished. Why: a fresh one-run mock cannot produce a draft. No endpoint, field or status rule changed.

- 2026-11-30 — Added the supported unknown-campaign publication example. The published startup fixture still does not exercise creating or publishing a new draft.

- 2026-12-04: Added a fresh-seed sequence that saves the published, unconfirmed campaign as an incomplete draft, gets a 400 on publication, reads back the unchanged draft, then saves and publishes a complete draft. Retained the unknown-campaign 404 and documented creation without a current campaign as API-only.

- 2026-12-27 - Executive draft saves can rename the existing host club via optional hostClubName. Authorization, IDs and confirmation locks are unchanged.

- 2026-12-29: Document early cancellation and retained records.

- 2026-12-29: Enforce current-only publication independently of the schedule lock.

- 2026-12-29: Distinguish closed intake from upcoming campaigns on public pages.
