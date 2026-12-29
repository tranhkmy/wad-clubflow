# Assigned interviews and assessments — Tiến (C10)

**Status:** PA4 interview contract. The revised examples have not been verified against a live PA4 API. Product-owner clarification (D8) remains pending.

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. The integrated lifecycle decisions are recorded in [the contract integration review](../planning/CONTRACT-INTEGRATION.md); the product-owner completion clarification (D8) remains pending. Example clock/state prerequisites are stated rather than silently reset.

## Interview / Assessment types and visibility

Interview: {id:string,campaignId:string,applicationId:string,applicant:{id,fullName},position:{id,title},startsAt:ISO-string,endsAt:ISO-string,room:{id,name},cv:CV-metadata,assessment:null|Assessment}. Return only the assigned confirmed interview and its relevant applicant/CV metadata. Never include reviewerNotes, draftResult or other users' interviews.

Assessment: {id:string,interviewId:string,notes:string,recommendation:pass|fail,submittedAt:ISO-string}. One record per interview. These fields are a proposed minimal evaluation form; no score scale is invented. Executive final decision is independent of interviewer recommendation. Submitted notes are nonblank; request fields and matching 400 errors use notes/recommendation.

Completion rule (team technical decision, 2026-11-30): server time >= interview.endsAt (Asia/Saigon timestamp comparison). After-interviews clock (D2): once SCHEDULE-CONFIRM succeeds the mock serverTime is fixed at 2026-12-01T10:00:00+07:00, after the last sample slot ends (10:00); every sample interview is then complete. Interview IDs I01 (A01, 09:00-09:20) and I02 (A02, 09:20-09:40) exist from confirmation; the example answers use this clock for submittedAt. No interviewer-controlled completion checkbox/test-clock API is introduced. The product-owner completion clarification remains pending (D8); if it differs, update this rule before final acceptance. Only confirmed schedules are visible to Interviewer.

## Fresh-seed prelude — shortlist, generate, confirm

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

## GET /api/interviews/mine

Interviewer only; no query/body/userId. 200 `{interviews:Interview[]}` sorted startsAt/id ascending, only caller-assigned records from confirmed schedule. Before confirmation/no assignments/empty mode returns 200 empty array, not another user's draft interviews. 401/403/500; no 404 for an empty list.

### INTERVIEWS-MINE — after C9, before assessment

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

### INTERVIEWS-MINE-401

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

### INTERVIEWS-MINE-403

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

## GET /api/interviews/:interviewId

Interviewer only, required ID, no query/body. 200 `{interview:Interview}`. 401 missing/invalid; 403 wrong role; 404 absent/not-assigned/not-yet-confirmed with `Interview not found.`; 500. Link to protected CV GET from 04-applications with bearer header, not a public blob path. Refresh/detail view includes the actual saved assessment after submit.

### INTERVIEW-DETAIL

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

### INTERVIEW-NOT-ASSIGNED — no applicant data returned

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

### INTERVIEW-DETAIL-401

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

### INTERVIEW-DETAIL-403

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

## PUT /api/interviews/:interviewId/assessment

Assigned Interviewer only. Required ID, no query. JSON {notes:string,recommendation:pass|fail}, both required, no client-selected author/application ID. Notes limit (team decision D6): 1 to 1000 characters after trimming whitespace. Only a completed confirmed interview can be assessed.

201 `{assessment:Assessment}` on first create. Idempotency policy (team decision D6): retry of identical saved input returns 200 with the existing assessment/time; a different second assessment returns 409 ASSESSMENT_EXISTS instead of replacing it. Precedence (team clarification, 2026-11-30): request validation (400) runs before the existing-assessment check, so a malformed body sent for an already-assessed interview returns 400, not 409. Client disables submit while pending and renders API answer. Idempotency preserves one record and is a reviewable technical policy, not a claimed owner decision.

400 VALIDATION_ERROR field messages; 401; 403 wrong role; 404 absent/unassigned/unconfirmed; 409 INTERVIEW_NOT_COMPLETED before completion or ASSESSMENT_EXISTS on a different second assessment; 500. No Executive can submit on behalf of the assigned Interviewer through this route.

### ASSESSMENT-CONTENT — after I01 completion, first assessment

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

### ASSESSMENT-RETRY-IDENTICAL — same input, existing record kept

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

### ASSESSMENT-409-EXISTS — different second assessment is not replaced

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

### ASSESSMENT-409-NOT-COMPLETED — non-executable shape

This file's confirmation prelude advances directly past interview completion. This shape documents the answer; it is not an executable example.

```json
{"error":{"code":"INTERVIEW_NOT_COMPLETED","message":"The interview has not completed yet.","fields":{}}}
```

### ASSESSMENT-COMMS — separately assigned account/application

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

### ASSESSMENT-400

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

### ASSESSMENT-401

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

### ASSESSMENT-403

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

### ASSESSMENT-404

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

## Campaign visibility across seasons

GET /api/interviews/mine lists only confirmed assignments in the current published campaign. The following read-only endpoints require an Interviewer token and accept no query or body. Missing authentication returns 401, other roles 403 and unsupported input 400.

- GET /api/interviews/history returns 200 with `{campaigns: [{id, name, clubName, archivedAt, interviewCount}]}` newest first, or an empty list. Only confirmed assignments belonging to this interviewer count. Setup membership alone grants no access.
- GET /api/interviews/history/:campaignId returns 200 with `{interviews: Interview[]}` limited to the caller's confirmed assignments, or 404 for a missing, active or unrelated campaign.
- Historical rows and their GET /api/interviews/:interviewId detail include `archived: true`. Private CV access still requires assignment. Assessment writes on an assigned archived record return 409 CAMPAIGN_LOCKED, including retries.

Cancelled seasons remain visible only for confirmed assignments. History, assigned historical rows and detail include cancelled true for those seasons. All assessment writes are locked.

## Changes

- 2026-11-29: Added Tiến-assigned own confirmed interviews, role/CV boundaries and one-assessment draft. Completion-time and identical-retry policies explicitly proposed for review, not invented product-owner answers. No server implementation.

- 2026-11-29: Added 401/403/404 examples for mine, detail and assessment, and a 400 assessment example; proposed a 1 to 1000 character notes limit, labelled as a proposal and not an owner decision. Why: the contract checklist requires limits and applicable error examples. The completion rule, idempotency policy and the empty mine-list case were not changed or added as examples.

- 2026-11-30: Applied team decisions D6 as technical decisions (completion at server time >= endsAt; notes 1-1000 characters after trimming; identical retry returns 200 and a different second assessment returns 409 ASSESSMENT_EXISTS); added executable identical-retry and 409 ASSESSMENT_EXISTS examples and a labelled non-executable 409 INTERVIEW_NOT_COMPLETED shape. Why: finalize the contract for the mock/client phase. The D8 product-owner completion clarification remains pending; the empty mine-list case remains prose only.

- 2026-11-30: Build step 3 (Tien, requested): defined the after-interviews clock (2026-12-01T10:00:00+07:00 after SCHEDULE-CONFIRM) and the interview IDs created at confirmation; changed the three assessment submittedAt examples from 12:00 to 10:00 so no timestamp is later than the clock; stated the precedence rule (400 validation before ASSESSMENT_EXISTS) that the ASSESSMENT-400 example depends on. Why: the one-run order must not contain a future timestamp or an example whose status depends on an unstated check order. No endpoint, field, status or other example changed.

- 2026-12-04: Added a fresh-seed prelude that shortlists A01/A02, generates the schedule and confirms it before interview reads or assessments. The not-completed response remains a non-executable shape because this prelude advances the clock past interview completion.

- 2026-12-29: Separated active interviews from personal archived assignments.

- 2026-12-29: Document early cancellation and retained records.
