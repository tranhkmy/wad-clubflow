# Scheduling and confirmation — My (C8/C9)

**Status: contract draft for team review, prepared at Thuý's request for the assigned owner below. Not a claimed contribution/approval by that member. No mock or endpoint-calling UI implemented; no live checker PASS.**

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## Schedule shape

Success envelope `{schedule:Schedule}`. Fields: campaignId:string, state:draft|confirmed, interviewDate:YYYY-MM-DD, slotDurationMinutes:15|20|30, assignments:Assignment[], conflicts:Conflict[], confirmation:{canConfirm:boolean,blockers:Blocker[]}, confirmedAt:null|ISO-string. An existing campaign without a generated draft returns draft/empty assignments and meaningful blockers; no fake assignments. Empty mode empties every list, not single schedule objects.

Assignment fields are applicationId:string, applicant:{id,fullName}, position:{id,title}, interviewer:null|{id,name}, room:null|{id,name}, slotId:null|string, startsAt/endsAt:null|ISO-string, status:proposed|unassigned|conflict, reason:null|string. An unassigned row remains present with its reason (no qualified interviewer/shared slot/room), null assignment references, never auto-rejected. Conflict has code:APPLICANT_OVERLAP|INTERVIEWER_OVERLAP|ROOM_OVERLAP, applicationIds:string[], resourceId:string, message:string. Blocker has code:string,applicationIds:string[],message:string. Counts derive from assignments, not display constants.

Real overlap uses half-open intervals [startsAt,endsAt): adjacent interviews are allowed. Check same applicant, interviewer or room only inside this campaign. Distinct Student A records A01/A02 still share the same applicant resource. Qualification/availability and selected room slots apply even with no overlaps.

## GET /api/campaigns/:campaignId/schedule

Executive only; required campaignId, no body/query. 200 schedule. 401/403/404/500; no mutation or 409. Confirmation blockers also supply the summary and affected applications.

### SCHEDULE-READ — after shortlist/generation scenario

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
      "canConfirm": false,
      "blockers": [
        {
          "code": "CAMPAIGN_OPEN",
          "applicationIds": [],
          "message": "Applications must close before confirmation."
        }
      ]
    },
    "confirmedAt": null
  }
}
```

## POST /api/campaigns/:campaignId/schedule/generate

Executive only, required campaignId, no body/query. Reads the saved interview setup (date/window/duration/slots/catalogues) and only shortlisted applications. The scheduling form saves any setup changes through the contracted setup PUT before this request; no second conflicting duration source.

Sequentially pick the first available combination of time slot, qualified interviewer and selected available room. Proposed deterministic ordering for integration: shortlisted applications by submittedAt/id, slots chronologically, interviewers by id, rooms by id. Check both parties' availability and every reserved resource; fixed PA3 mock answers are permitted if they obey this rule. Empty inputs generate no fabricated data. Re-generation replaces the mutable draft, never a confirmed schedule.

200 canonical schedule. 400 incomplete/invalid setup with matching setup fields; 401/403/404; 409 CAMPAIGN_LOCKED after confirmation; 500. Do not require applications closed merely to generate; closure is required for confirmation.

### SCHEDULE-GENERATE — A01/A02 shortlisted, A03 rejected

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
      "canConfirm": false,
      "blockers": [
        {
          "code": "CAMPAIGN_OPEN",
          "applicationIds": [],
          "message": "Applications must close before confirmation."
        }
      ]
    },
    "confirmedAt": null
  }
}
```

## POST /api/campaigns/:campaignId/schedule/validate

Executive only. JSON `{assignments:AssignmentInput[]}`; no query. Each input: applicationId (required unique shortlisted ID), interviewerId/roomId/slotId (all three existing strings or all null for unassigned). Every shortlisted application is represented exactly once. No applicant/position/status/timestamp fields accepted from client. Valid syntax with a real overlap returns 200 schedule with conflict rows/reasons; no persistence. Use this after Edit/Resolve/+ Assign Slot so people/time/room are rechecked without claiming Save Changes already happened.

400 field errors for malformed/unknown/out-of-campaign references, missing eligible records or combinations violating qualification/availability; input paths include assignments.1.slotId. 401/403/404; 409 locked; 500.

### SCHEDULE-VALIDATE-CONFLICT — different rooms/interviewers, real shared applicant overlap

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
          "code": "CAMPAIGN_OPEN",
          "applicationIds": [],
          "message": "Applications must close before confirmation."
        },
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

## PUT /api/campaigns/:campaignId/schedule

Executive only. Same required JSON assignment inputs and validation as validate. 200 returns saved/rechecked draft. Save Changes can retain correctly labelled unresolved conflict/unassigned rows; it does not confirm or expose a draft to other roles. Unknown references/types/availability 400, 401/403/404, locked 409, 500. Atomic save: field errors leave prior saved draft unchanged. Only the API response becomes the client baseline.

### SCHEDULE-SAVE — resolved adjacent slots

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
      "canConfirm": false,
      "blockers": [
        {
          "code": "CAMPAIGN_OPEN",
          "applicationIds": [],
          "message": "Applications must close before confirmation."
        }
      ]
    },
    "confirmedAt": null
  }
}
```

## POST /api/campaigns/:campaignId/schedule/confirm

Executive only; required campaignId, no body/query. Rechecks CLOSED campaign, EVERY application screened, EVERY shortlisted application validly assigned and NO applicant/interviewer/room conflict. No assignment = blocked for that shortlisted application. Summary/affected IDs come from schedule.confirmation and field errors; do not silently confirm a filtered subset.

200 confirmed schedule. Confirmation locks campaign configuration, application submission/CV screening and schedule saves/regeneration. Applicant and Interviewer gain only their own confirmed schedule/CV access. C10 assessments and C11 outcomes are later workflow records and remain usable; locking must not accidentally block them.

401/403/404/500; 409 SCHEDULE_NOT_READY on prerequisites, with fields.campaign and/or fields['assignments.A01'] etc naming each affected record/reason; 409 CAMPAIGN_LOCKED on an already confirmed mutation. No arbitrary 400 for an empty valid bodyless request.

### SCHEDULE-CONFIRM-OPEN — refused, no mutation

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
      "campaign": "Applications must close before confirmation."
    }
  }
}
```

### SCHEDULE-CONFIRM — same campaign after closure, reviews/assignments valid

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
      "canConfirm": false,
      "blockers": [
        {
          "code": "ALREADY_CONFIRMED",
          "applicationIds": [],
          "message": "Schedule is already confirmed and read-only."
        }
      ]
    },
    "confirmedAt": "2026-11-30T18:05:00+07:00"
  }
}
```

### CSV table export

Client exports its API-backed schedule table, not an uncontracted download endpoint. Include application/position/time/interviewer/room/status/reason, preserve CSV quoting, and do not include private review notes. Draft export remains Executive-only; role screens receive only their own interviews.

## Changes

- 2026-11-29: Added My-assigned read/generate/validate/save/confirm draft, true resource overlaps, first-available ordering proposal and explicit C9 gates. Date/slot settings reuse C4. Clock transition and deterministic tie order require team review; no algorithm/mock/client implemented.
