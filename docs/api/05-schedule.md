# Scheduling and confirmation — My (C8/C9)

**Status:** PA4 scheduling contract. The revised examples have not been verified against a live PA4 API.

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## Schedule shape

Success envelope `{schedule:Schedule}`. Fields: campaignId:string, state:draft|confirmed, interviewDate:YYYY-MM-DD, slotDurationMinutes:15|20|30, assignments:Assignment[], conflicts:Conflict[], confirmation:{canConfirm:boolean,blockers:Blocker[]}, confirmedAt:null|ISO-string. An existing campaign without a generated draft returns draft/empty assignments and meaningful blockers; no fake assignments. Empty mode empties every list, not single schedule objects.

Assignment fields are applicationId:string, applicant:{id,fullName}, position:{id,title}, interviewer:null|{id,name}, room:null|{id,name}, slotId:null|string, startsAt/endsAt:null|ISO-string, status:proposed|unassigned|conflict|confirmed, reason:null|string. An unassigned row remains present with its reason (no qualified interviewer/shared slot/room), null assignment references, never auto-rejected. Conflict has code:APPLICANT_OVERLAP|INTERVIEWER_OVERLAP|ROOM_OVERLAP, applicationIds:string[], resourceId:string, message:string. Blocker has code:string,applicationIds:string[],message:string. Counts derive from assignments, not display constants.

Real overlap uses half-open intervals [startsAt,endsAt): adjacent interviews are allowed. Check same applicant, interviewer or room only inside this campaign. Distinct Student A records A01/A02 still share the same applicant resource. Qualification/availability and selected room slots apply even with no overlaps.

**PA4 progression (D2, team decision).** The fresh campaign starts open with its interview setup already saved. Generation closes it at `closesAt`. Confirmation records that closed-state timestamp, then advances the example clock to the end of the interview window. Files 06–08 perform their own transitions. No test-clock or reset endpoint is used.

## POST /api/campaigns/:campaignId/schedule/confirm - order step 1 (refused while open)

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
      "campaign": "Generate the schedule to close applications before confirmation."
    }
  }
}
```


## Fresh-seed prelude — shortlist A01 and A02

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

## POST /api/campaigns/:campaignId/schedule/generate

Executive only, required campaignId, no body/query. Reads the saved interview setup (date/window/duration/slots/catalogues) and only shortlisted applications. The scheduling form saves any setup changes through the contracted setup PUT before this request; no second conflicting duration source.

Sequentially pick the first available combination of time slot, qualified interviewer and selected available room. Resolved tie order (D5, November 30): shortlisted applications by submittedAt then id, slots chronologically, interviewers by id, rooms by id. Check both parties' availability and every reserved resource; fixed PA3 mock answers are permitted if they obey this rule. Empty inputs generate no fabricated data. Re-generation replaces the mutable draft, never a confirmed schedule.

200 canonical schedule. 400 incomplete/invalid setup with matching setup fields; 401/403/404; 409 CAMPAIGN_LOCKED after confirmation; 500. Generate closes applications (D2): a successful generate makes acceptingApplications false (see 02), so no new submissions are accepted after it. Closure is then a precondition for confirmation.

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
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

## POST /api/campaigns/:campaignId/applications — closed campaign after generation (moved from 04)

### APP-CLOSED — after generation, no mutation (D3: closure is reported before duplicate lookup)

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
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

### SETUP-SAVE-409-SLOT-CHANGE — moved from 03; requested slots already referenced (runs after generate)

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
      "canConfirm": true,
      "blockers": []
    },
    "confirmedAt": null
  }
}
```

## POST /api/campaigns/:campaignId/schedule/confirm

Executive only; required campaignId, no body/query. Rechecks CLOSED campaign, EVERY application screened, EVERY shortlisted application validly assigned and NO applicant/interviewer/room conflict. No assignment = blocked for that shortlisted application. Summary/affected IDs come from schedule.confirmation and field errors; do not silently confirm a filtered subset.

200 confirmed schedule. Confirmation locks campaign configuration, application submission/CV screening and schedule saves/regeneration. Applicant and Interviewer gain only their own confirmed schedule/CV access. C10 assessments and C11 outcomes are later workflow records and remain usable; locking must not accidentally block them.

401/403/404/500; 409 SCHEDULE_NOT_READY on prerequisites, with fields.campaign and/or fields['assignments.A01'] etc naming each affected record/reason; 409 CAMPAIGN_LOCKED on an already confirmed mutation. No arbitrary 400 for an empty valid bodyless request.

**After confirmation (D2, team assumption).** The 200 answer above is the state after the advance to after-interviews. Confirmation does not change `closesAt` or the interview date. Assessments (06) and results (07) stay usable by their assigned roles after confirmation, as the C10 and C11 rules require.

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

### CSV table export

Client exports its API-backed schedule table, not an uncontracted download endpoint. Include application/position/time/interviewer/room/status/reason, preserve CSV quoting, and do not include private review notes. Draft export remains Executive-only; role screens receive only their own interviews.

## Changes

- 2026-11-29: Added My-assigned read/generate/validate/save/confirm draft, true resource overlaps, first-available ordering proposal and explicit C9 gates. Date/slot settings reuse C4. Clock transition and deterministic tie order require team review; no algorithm/mock/client implemented.

- 2026-11-30: Requested by Tien, file owned by My: added the D2 mock progression note and the after-confirm note, resolved the D5 tie-order wording, and replaced the "closure is not needed to generate" sentence with the closure-on-generate rule. Why: keep the schedule contract consistent with closure on generate. Not changed here and still inconsistent with D2: the CAMPAIGN_OPEN blockers and "Applications must close before confirmation" messages in the generate, validate, save and confirm-open examples, and the ALREADY_CONFIRMED shape in the confirm example. My to resolve.

- 2026-11-30: Build step 2 and blocker fix (requested by Tien): reworded the pre-generate CAMPAIGN_OPEN blocker to say that generating closes applications (D2); generate and save answers now have canConfirm true and no blockers; the validate answer keeps only APPLICANT_OVERLAP; the confirm answer's ALREADY_CONFIRMED blocker became an empty list; the confirm-open field message matches D2; added the executable SETUP-SAVE-409-SLOT-CHANGE example moved from 03 after generate. Not changed: example order. SCHEDULE-CONFIRM-OPEN still sits after GENERATE in this file, so a single fresh-mock run would not produce its 409; reordering is pending.

- 2026-11-30: Build step 2b (requested by Tien, file owned by My): reordered the schedule examples into the one-run order: SCHEDULE-CONFIRM-OPEN (409 while open) before generate; SCHEDULE-GENERATE closes applications; SCHEDULE-READ moved after generate and now shows canConfirm true with no blockers (its pre-generate CAMPAIGN_OPEN blocker was removed); then SETUP-SAVE-409-SLOT-CHANGE, VALIDATE-CONFLICT, SAVE and SCHEDULE-CONFIRM. Why: under D2 an open-campaign blocker is only valid before generate, and the one-run order must not confirm before generate. Not moved: APP-CLOSED is still in 04 (Thuy's file) and is not yet in this sequence. No field, status or 409 example changed beyond the READ blocker.

- 2026-11-30: Confirmed assignment status is now "confirmed" in SCHEDULE-CONFIRM (was "proposed" on 2 rows), because the schedule state is confirmed after the 200 answer. Added APP-CLOSED after SCHEDULE-GENERATE (moved from 04, where it could not run in order): the closed POST returns 409 CAMPAIGN_CLOSED while studentA already has A03 from APP-NEW, which proves D3 precedence. No other field, status or endpoint changed.

- 2026-12-04: Added in-file requests to shortlist the seeded A01/A02 before generation. APP-CLOSED now repeats A01's Content position to demonstrate that closure takes precedence over duplicate lookup. Set `confirmedAt` to the closure instant (`2026-11-30T18:00:00+07:00`) and documented `confirmed` as an assignment status.
