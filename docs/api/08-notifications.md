# Applicant result notifications — Thuý (applicant C11)

**Status:** PA4 notifications contract. The revised examples have not been verified against a live PA4 API. Notification wording remains pending product-owner review.

[API conventions](README.md). Run this file on its own from a fresh seed.

## Fresh-seed prelude — shortlist through publication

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

## GET /api/notifications/mine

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

### NOTIFICATIONS-OWN — after C11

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

### NOTIFICATIONS-STUDENTB — A03 only

```http
GET /api/notifications/mine
Authorization: Bearer {{token:studentB}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"notifications":[{"id":"N03","applicationId":"A03","kind":"application_result","message":"The result for application A03 has been published. Open it to view the decision.","createdAt":"2026-12-01T10:05:00+07:00"}]}
```

### APPLICATION-OWN-PUBLISHED — own result after C9/C11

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

### Before publication / no notifications (non-executable shape)

```json
{"notifications":[]}
```

## Campaign visibility across seasons

Closing a campaign preserves published result notifications for the owner of the corresponding application. The recipient cannot see notifications from seasons in which they never applied.

## Changes

- 2026-11-29: Added Thuý's own-notification review draft. Publication, wording, repetition policy and final state sequence remain shared dependencies; no handler or UI implemented.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: Aligned applicant post-publication reads with My/Tiến draft resources: three own notifications and A01's own confirmed interview/result; no private notes/unpublished values. Exact notification text remains owner review.

- 2026-11-30: Aligned the notification createdAt and own-result publishedAt from 14:00 to 10:05 (4 occurrence(s)) to match the publication time in 07-results.md (RESULTS-PUBLISH). Why: one timeline on every screen. Notification message values remain the neutral placeholder; product-owner wording (D8) is still pending and no owner answer was supplied. No endpoint, field or permission changed.

- 2026-11-30: Replaced the three placeholder message values (an ellipsis character) with neutral, factual text naming the application and that its result is published (N01 for A01, N02 for A02, N03 for A03). Why: a placeholder cannot be checked in the UI. The text claims no decision and no owner wording; product-owner wording (D8) is still pending and must replace it when answered. No endpoint, field, permission or timestamp changed.

- 2026-12-04: Added in-file requests from shortlisting through assessment, decision and publication so notification reads can start from a fresh seed. StudentA receives N01/N02 and studentB receives N03. Publication creates one notification per application without duplicating notifications on repeat publication.

- 2026-12-29: Clarified personal notification history.
