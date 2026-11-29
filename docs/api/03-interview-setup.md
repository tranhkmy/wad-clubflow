# Interview setup and club slots — Tiến (C4/C5)

**Status: contract draft for team review, prepared at Thuý's request for the assigned owner below. Not a claimed contribution/approval by that member. No mock or endpoint-calling UI implemented; no live checker PASS.**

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

No overlapping/duplicate slot IDs. Positions belong to campaign. Each assigned interviewer has at least one qualified position; availability and room slots reference valid campaign slots. Date/duration changes must not silently discard applicant availability; migration/rejection of already-referenced slot changes needs shared agreement before implementation. Empty mode empties all lists including nested availability arrays; single setup still answers.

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

## PUT /api/campaigns/:campaignId/interview-setup

Executive only. Required campaignId; JSON request keys: interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds and interviewerAssignments. Each assignment is {interviewerId:string,positionIds:string[],availabilitySlotIds:string[]}; names/accounts/rooms cannot be created via this body. Required types/limits follow table. Draft saves may contain the documented null settings/empty selections; Generate enforces readiness. Non-null malformed dates/times/duration and unknown references still yield 400. The success example is complete.

200 returns the canonical saved setup, not the caller's unchecked body. Errors: 400 VALIDATION_ERROR with paths such as interviewerAssignments.0.positionIds or selectedRoomIds; 401; 403; 404; 409 CAMPAIGN_LOCKED after confirmation or CONFLICT for changes invalidating referenced application/assignment slots until the team agrees an explicit migration; 500. Changing a slot duration updates the one shared setting; clients must reload returned slots and cannot keep stale IDs.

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

## Changes

- 2026-11-29: Added Tiến-assigned setup/catalogue/save/Applicant-slot draft matching Thuý slot IDs and one date/duration. Post-submission slot changes and nullable unconfigured setup need integration review. No new server or room creation.

- 2026-11-29: Made unconfigured date/time/duration nullability and draft-versus-generation validation explicit; avoided fabricated defaults. Live fixture behavior remains unimplemented.
