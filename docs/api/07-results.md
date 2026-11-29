# Executive final decisions and publication — Tiến / My integration (C11)

**Status: contract draft for team review, prepared at Thuý's request for the assigned owner below. Not a claimed contribution/approval by that member. No mock or endpoint-calling UI implemented; no live checker PASS.**

[Shared conventions/errors](README.md) apply. All error envelopes include code/message/fields. Resolve [the integrated lifecycle](../planning/CONTRACT-INTEGRATION.md) and actual product-owner answers before final acceptance. Example clock/state prerequisites are stated rather than silently reset.

## GET /api/campaigns/:campaignId/results

Executive only; required campaignId, no query/body. 200 `{campaignId:string,publishedAt:null|ISO-string,applications:ResultRow[]}`. Row has applicationId:string,screeningStatus:submitted|shortlisted|rejected,interviewId:null|string,assessment:null|Assessment,decision:null|pass|fail. Reads every application, not merely shortlisted ones; no CV-screening decision is overwritten by result entry. [] is valid empty list. 401/403/404 unknown campaign/500; no mutation/409 for read.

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
      "screeningStatus": "shortlisted",
      "interviewId": "I01",
      "assessment": {
        "id": "AS01",
        "interviewId": "I01",
        "notes": "Clear examples and relevant experience.",
        "recommendation": "pass",
        "submittedAt": "2026-12-01T12:00:00+07:00"
      },
      "decision": null
    },
    {
      "applicationId": "A02",
      "screeningStatus": "shortlisted",
      "interviewId": "I02",
      "assessment": {
        "id": "AS02",
        "interviewId": "I02",
        "notes": "Communication examples need more detail.",
        "recommendation": "fail",
        "submittedAt": "2026-12-01T12:00:00+07:00"
      },
      "decision": null
    },
    {
      "applicationId": "A03",
      "screeningStatus": "rejected",
      "interviewId": null,
      "assessment": null,
      "decision": null
    }
  ]
}
```

## PATCH /api/applications/:applicationId/result

Executive only; required applicationId; JSON `{decision:pass|fail}`, required, no query or author field. 200 `{applicationId:string,decision:pass|fail,publishedAt:null}` stores an unpublished final decision for that application only. Applicant reads remain result:null until publish; no notification yet. An assessment recommendation does not itself publish or auto-pass a record.

400 invalid/missing decision; 401/403/404; 409 SCHEDULE_NOT_READY before confirmed schedule, INTERVIEW_NOT_COMPLETED for an assigned interview that has not completed under the reviewed completion rule, RESULTS_PUBLISHED if already published; 500. No interview/assessment is fabricated for a screened-out application. This route is a post-C9 workflow write and is not accidentally disabled by the campaign/source-data lock.

Policy still requiring team/product-owner review: whether a screened-out record is constrained to final fail and whether unpublished decisions may be edited. The examples use fail for A03; do not infer an unapproved rule or early disclosure from that example. Proposed draft-decision edits replace only this unpublished field until publication.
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

## POST /api/campaigns/:campaignId/results/publish

Executive only; required campaignId, no query/body. Proposed prerequisites: confirmed schedule; all scheduled interviews completed with their one assessment; every application has a draft pass/fail decision. Screened-out applications do not require a fabricated interview/assessment. These checks implement the described after-interview workflow; final policy and repeated-publication behavior require group/product-owner review.

200 `{campaignId:string,publishedAt:ISO-string,publishedApplicationIds:string[]}`. Atomic publication exposes each own application.result and its own in-app notification together. One application's result never updates another's decision. Applicants/Interviewers cannot call this endpoint. No external email/push/persistent delivery claimed.

401/403/404/500; 409 RESULTS_NOT_READY with fields['applications.A01'] etc identifying missing decision/assessment/completion, no partial publish. Proposed technical retry behavior: repeated publish of unchanged already-published results returns the same 200/timestamp/IDs without duplicate notifications; later decision edits return RESULTS_PUBLISHED until owners explicitly agree another workflow. This is a proposal, not the earlier unapproved publish-once rule.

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
  "publishedAt": "2026-12-01T14:00:00+07:00",
  "publishedApplicationIds": [
    "A01",
    "A02",
    "A03"
  ]
}
```

## Changes

- 2026-11-29: Added Executive result read/per-application draft decision/publication contract, keeping unpublished values private and allowing post-C9 workflow writes. Eligibility/retry/edit policy is explicitly a review proposal; no live results or notification delivery claimed.
