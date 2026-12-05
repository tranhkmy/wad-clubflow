# Executive final decisions and publication — Tiến / My integration (C11)

**Status:** PA4 results contract. The revised examples have not been verified against a live PA4 API. Product-owner wording (D8) remains pending.

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. The integrated lifecycle decisions are recorded in [the contract integration review](../planning/CONTRACT-INTEGRATION.md); the D8 product-owner wording remains pending. Example clock/state prerequisites are stated rather than silently reset.

## Fresh-seed prelude — shortlist, generate, confirm, assess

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

## GET /api/campaigns/:campaignId/results

Executive only; required campaignId, no query/body. 200 `{campaignId:string,publishedAt:null|ISO-string,applications:ResultRow[]}`. Each row has `applicationId:string`, `applicant:{id:string,fullName:string}`, `position:{id:string,title:string}`, `screeningStatus:submitted|shortlisted|rejected`, `interviewId:null|string`, `assessment:null|Assessment`, and `decision:null|pass|fail`. Reads every application, not merely shortlisted ones; no CV-screening decision is overwritten by result entry. `[]` is valid. Errors: 401/403/404/500.

### RESULTS-READ — after interviews/assessments, before decisions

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

### RESULTS-READ-401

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

### RESULTS-READ-403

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

### RESULTS-READ-404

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

### RESULTS-PUBLISH-409-NOT-READY — decisions missing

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

## PATCH /api/applications/:applicationId/result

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

### RESULT-PATCH-400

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

### RESULT-PATCH-401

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

### RESULT-PATCH-403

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

### RESULT-PATCH-404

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

### RESULT-PATCH-409-NON-EXECUTABLE — schedule/completion shapes

The in-file prelude passes confirmation and interview completion before any result requests. These are non-executable response shapes.

```json
{"error":{"code":"SCHEDULE_NOT_READY","message":"The schedule cannot be confirmed yet.","fields":{}}}
```

```json
{"error":{"code":"INTERVIEW_NOT_COMPLETED","message":"The interview has not completed yet.","fields":{}}}
```

## POST /api/campaigns/:campaignId/results/publish

Executive only; required campaignId, no query/body. Publication prerequisites (team decision D7, 2026-11-30): confirmed schedule; all scheduled interviews completed with their one assessment; every application has a draft pass/fail decision. Screened-out applications do not require a fabricated interview/assessment. These checks implement the described after-interview workflow; the D8 product-owner wording remains pending.

200 `{campaignId:string,publishedAt:ISO-string,publishedApplicationIds:string[]}`. Atomic publication exposes each own application.result and its own in-app notification together. One application's result never updates another's decision. Applicants/Interviewers cannot call this endpoint. No external email/push/persistent delivery claimed.

401/403/404/500; 409 RESULTS_NOT_READY with fields['applications.A01'] etc identifying missing decision/assessment/completion, no partial publish. Publication runs on the after-interviews clock defined in 06 (examples use 2026-12-01T10:05:00+07:00, after every sample interview has ended). Repeat publication of unchanged already-published results returns the same 200/timestamp/IDs without duplicate notifications (team decision D7); later decision edits return RESULTS_PUBLISHED until owners explicitly agree another workflow.

### RESULTS-PUBLISH — all three decisions entered, interviews completed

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

### PUBLISH-401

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

### PUBLISH-403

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

### PUBLISH-404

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

### PUBLISH-REPEAT — unchanged repeat returns the same publication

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

### RESULT-PATCH-409-PUBLISHED — edits after publication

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

## Changes

- 2026-11-29: Added Executive result read/per-application draft decision/publication contract, keeping unpublished values private and allowing post-C9 workflow writes. Eligibility/retry/edit policy is explicitly a review proposal; no live results or notification delivery claimed.

- 2026-11-29: Added 400/401/403/404 examples for the result PATCH and 401/403/404 examples for results read and publish, so every endpoint in this file has its applicable error answers. Decision, publication and A03 examples are unchanged; the publication policy is still a review proposal.

- 2026-11-30: Applied team decisions D7 as technical decisions (screened-out A03 requires a decision but no interview/assessment; unpublished edits allowed; identical republish returns the same 200; post-publication edits return 409 RESULTS_PUBLISHED); added an executable 409 RESULTS_NOT_READY example before decisions, an identical-republish example, an executable 409 RESULTS_PUBLISHED example, and labelled non-executable SCHEDULE_NOT_READY/INTERVIEW_NOT_COMPLETED shapes. Why: finalize the contract for the mock/client phase. Product-owner wording remains pending (D8).

- 2026-11-30: Build step 4 (Tien, requested): aligned the timestamps with the after-interviews clock in 06 (assessments submittedAt 2026-12-01T10:00:00+07:00 in RESULTS-READ; publication publishedAt 2026-12-01T10:05:00+07:00 in RESULTS-PUBLISH and PUBLISH-REPEAT, which were 12:00 and 14:00). Why: a future timestamp would contradict the clock. Checked: A01 and A02 are separate records in every example; A03 has no interview or assessment; no notes or unpublished decisions appear in applicant responses (applicant notifications are in 08, Thuy's file, not changed here). No endpoint, status or other example changed.

- 2026-12-04: Added a fresh-seed prelude that shortlists A01/A02, generates and confirms the schedule, and submits both assessments before the results examples. Added `applicant` and `position` to each result row and identified studentB as the owner of A03.
