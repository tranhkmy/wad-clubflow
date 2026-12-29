# Interview setup and club slots — Tiến (C4/C5)

**Status:** PA4 interview setup contract. The examples have not been verified against a live PA4 API. Product-owner wording (D8) remains pending.

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## Shared setup types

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

## GET /api/campaigns/:campaignId/interview-setup

Executive only. campaignId required; no body/query. Success 200 setup with existing interviewer and room catalogues plus selected configuration. No records for another club. 401 missing/invalid token; 403 wrong role; 404 unknown campaign; 500 error mode. No 409 on a read. Unconfigured existing campaign returns a typed setup with empty lists/null draft settings, not fabricated selected resources; interviewDate/windowStart/windowEnd/slotDurationMinutes are null until set; catalogues may still list existing resources. Before Generate, all settings and at least one complete usable interviewer/room choice must validate.

### SETUP-READ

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

### SETUP-READ-401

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

### SETUP-READ-403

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

### SETUP-READ-404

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

## PUT /api/campaigns/:campaignId/interview-setup

Executive only. Required campaignId; JSON request keys: interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds and interviewerAssignments. Each assignment is {interviewerId:string,positionIds:string[],availabilitySlotIds:string[]}; names/accounts/rooms cannot be created via this body. Required types/limits follow table. Draft saves may contain the documented null settings/empty selections; Generate enforces readiness. Non-null malformed dates/times/duration and unknown references still yield 400. PUT field rules (400 VALIDATION_ERROR, one message per path): windowStart and windowEnd must be HH:mm in 24-hour time (for example 09:00); windowStart must be before windowEnd; slotDurationMinutes, when non-null, must be exactly 15, 20 or 30; selectedRoomIds must not repeat a room ID. The success example is complete.

200 returns the canonical saved setup, not the caller's unchecked body. Errors: 400 VALIDATION_ERROR with paths such as interviewerAssignments.0.positionIds or selectedRoomIds; 401; 403; 404; 409 CAMPAIGN_LOCKED after confirmation, or 409 CONFLICT when a date/window/duration change would remove slots referenced by existing applications or the schedule (no silent migration); 500. Changing a slot duration updates the one shared setting; clients must reload returned slots and cannot keep stale IDs.

Setup does not edit room calendars directly. Existing room availability is preserved for slots whose bounds are unchanged; newly generated slot intervals are initially available to existing club rooms. For example, on an unconfigured campaign, saving a 09:00–09:35 window with 15-minute slots makes `slot-0900` and `slot-0915` available to each existing club room. Only selected rooms are eligible for placement. Interviewer availability is still supplied explicitly in `interviewerAssignments`.

### SETUP-SAVE — before C9, no incompatible existing references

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

### SETUP-SAVE-400-FORMAT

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

### SETUP-SAVE-400-RULES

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

### SETUP-SAVE-409-SLOT-CHANGE — non-executable shape (executable example moved to 05-schedule.md)

The executable request is in 05-schedule.md, after schedule generation. Before generation no schedule references the 09:00 slot, and the same change must run only when the schedule already references it (D4). This block documents the 409 answer only.

```json
{"error":{"code":"CONFLICT","message":"This setup change would invalidate existing application availability or schedule references.","fields":{"windowStart":"This change would remove slots already selected by applicants or used by the schedule."}}}
```

### SETUP-SAVE-409-LOCKED — non-executable shape (requires C9)

This file starts with a complete, unconfirmed setup and does not confirm a schedule. This shape documents the locked answer; it is not an executable example.

```json
{"error":{"code":"CAMPAIGN_LOCKED","message":"This campaign is read-only after schedule confirmation.","fields":{}}}
```

### SETUP-SAVE-401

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

### SETUP-SAVE-403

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

### SETUP-SAVE-404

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

## GET /api/campaigns/:campaignId/interview-slots

Applicant only (Executive reads setup endpoint instead). Required campaignId; no query/body. Published campaign only. 200 `{slots:Slot[]}` containing club-provided choices; [] when none/empty mode. 401 missing/invalid token; 403 wrong role; 404 invisible/absent campaign; 500. A closed published campaign may still expose the existing slot catalogue for an entered form; submission separately enforces closure. No interviewer availability/room/private-note data is leaked here.

### SLOTS-APPLICANT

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

### SLOTS-401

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

### SLOTS-403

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

### SLOTS-404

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

## Campaign visibility across seasons

Archived campaigns return 404 on the applicant interview-slots endpoint. Historical assignments remain visible through the appropriate personal record.

## Changes

- 2026-11-29: Added Tiến-assigned setup/catalogue/save/Applicant-slot draft matching Thuý slot IDs and one date/duration. Post-submission slot changes and nullable unconfigured setup need integration review. No new server or room creation.

- 2026-11-29: Made unconfigured date/time/duration nullability and draft-versus-generation validation explicit; avoided fabricated defaults. Live fixture behavior remains unimplemented.

- 2026-11-29: Added 401/403/404 examples for GET and PUT interview-setup and GET interview-slots, and 400 examples for the HH:mm format and window, duration and room rules; stated those PUT field rules in the PUT section. Why: the contract checklist requires every applicable error answer to have an example. No product behavior changed.

- 2026-11-30: Applied team decisions D4 (reject date/window/duration changes that would invalidate referenced application availability or schedule references with 409 CONFLICT; no silent migration) and the C9 setup lock; added an executable 409 CONFLICT example and a labelled non-executable 409 CAMPAIGN_LOCKED shape. Why: finalize the contract for the mock/client phase. No product-owner wording invented; D8 pending.

- 2026-11-30: Build step 2 (Tien): moved the executable SETUP-SAVE-409-SLOT-CHANGE example to 05-schedule.md, after schedule generation, when the referenced slots exist (D4); kept a labelled non-executable 409 shape here. Why: the conflict cannot occur before a schedule references the slots. No setup schema, endpoint, field or other example changed. Token names checked: studentA, exec, int-content and int-comms only.

- 2026-12-04: Clarified that this file starts from a complete, unconfirmed setup on a fresh seed. Its post-confirmation lock example remains a non-executable response shape because this file does not confirm the schedule. No request or answer changed.

- 2026-12-06: Specified room availability for newly generated slots so a setup can produce usable rooms without adding a room-calendar endpoint. Unchanged slots keep their room availability; only selected rooms are eligible for scheduling. No existing executable example or fresh-seed prerequisite changed.

- 2026-12-29: Clarified slot access after closure.
