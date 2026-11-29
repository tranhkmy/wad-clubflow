# Applicant applications — Thuý (C5/C6 and applicant C11)

**Status: Thuý contract draft for team review; not implemented, not live-verified, not ready for client callers.** The user accepted the proposed demo accounts/error envelope for this review; My/Tiến integration and open product decisions remain pending. Field names and sample content are proposals, not product-owner answers.

[API conventions](README.md) · [Thuý handoff](../handoffs/thuy/README.md) · [Example state ledger](../handoffs/thuy/EXAMPLE-LEDGER.md). Scenario blocks below do not yet form one verified full checker run.

## Ownership / applicant-safe Application

Submission and own reads only. Tiến's review/CV definitions, My's auth/scheduling and Tiến's club slots remain dependencies. No applicant field can select another user's identity.

| Response field | Type | Meaning / limit |
|---|---|---|
| id, campaignId, campaignName | string | Immutable per-application ID; A01/A02 distinct |
| position | {id:string,title:string} | API-provided position |
| applicant | {id:string,fullName:string,studentId:string,email:string} | Auth binding server-owned; student info is not university verification |
| cv | {id:string,fileName:string,mimeType:string,sizeBytes:integer} | PDF metadata, <=5,242,880 bytes; no invented CV download endpoint |
| motivation | string | <=300 whitespace-separated nonempty words |
| availabilitySlotIds | string[] | Unique nonempty club slot IDs, not client-created times |
| submittedAt | ISO string | Server-owned timestamp with explicit offset |
| status | submitted, shortlisted or rejected | CV-screening state, not final selection |
| interview | null or ConfirmedInterview | Own assignment only; null until C9 |
| result | null or PublishedResult | Per application, null until Executive publication |

ConfirmedInterview: `{id:string,startsAt:ISO-string,endsAt:ISO-string,room:{id:string,name:string}}`. PublishedResult: `{decision:"pass"|"fail",publishedAt:ISO-string}`. No reviewer notes, other applicants, assessments or unpublished result values occur in these responses. A rejected application need not have an interview; do not fabricate one. Additional presentation decisions require actual owner answers. Counts derive from returned records.

## GET /api/applications/mine

Applicant only; no query/body/userId parameter. Returns caller-owned applications ordered by submittedAt then id ascending. Success 200 `{applications:Application[]}`; empty is 200 `{applications:[]}`, also in empty mode. Errors: 401 missing/invalid token; 403 wrong role; 500 error mode. No 400/404/409 for a valid parameterless list.

### APP-MINE — A01/A02 startup records, published/open scenario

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

## GET /api/applications/mine/:applicationId

Applicant only; required applicationId string; no query/body. Success 200 `{application:Application}`, with own confirmed interview/result when available. Unknown or another user's record both return 404. Errors: 401 missing/invalid token; 403 wrong role; 404 invisible/absent; 500 error mode. No mutation/409.

### APP-DETAIL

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

### APP-WRONG-ROLE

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

### APP-NOT-VISIBLE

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

## POST /api/campaigns/:campaignId/applications

Applicant only; required campaignId string; no query. Multipart/form-data; auth owns the record regardless of submitted student info. A different position creates a different application.

| Form field | Type / encoding | Required / limit |
|---|---|---|
| positionId | string | Existing published campaign position |
| fullName, studentId | string | Nonblank |
| email | string | Syntactically valid, not a verification claim |
| cv | one file | Nonempty PDF (.pdf and application/pdf); <=5,242,880 bytes |
| motivation | string | Nonblank, <=300 whitespace-separated words |
| availabilitySlotIds | JSON-encoded string[] | Nonempty unique IDs from campaign's club slots |

All fields required. Client rejects non-PDF/oversize/overlong statement before sending; server maps validation to matching fields (`cv`, `motivation`, etc.). The mock may ignore bytes as the rubric allows, while enforcing metadata/limits. Do not manually set multipart boundaries. Invalid submission creates no partial record and does not clear the client form.

Success 201 `{application:Application,created:true}`. Duplicate authenticated user + campaign + position returns 200 `{application:existingApplication,created:false}`; no overwrites of CV, statement, availability or status. Client opens existing record instead. No quota-reached submission cap is introduced.

Errors: 400 VALIDATION_ERROR with fields; 401 missing/invalid token; 403 wrong role; 404 invisible/absent campaign or unknown position; 409 CAMPAIGN_CLOSED for new submission outside accepting window or CAMPAIGN_LOCKED after C9; 500 error mode. Duplicate/validation/closed precedence remains an explicit integration decision. The UI can look up an existing application before posting again; the final server policy must be agreed before implementation.

### APP-DUPLICATE — open campaign, A01 exists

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
  },
  "created": false
}
```

### APP-CV-TOO-LARGE — open campaign, Design not yet applied, no mutation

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

### APP-NEW — open campaign, Design not yet applied

A01/A02 must already be startup records. Additional sample Design position allows a genuine create example A03 instead of pretending to create an existing required ID. This is proposed fixture content, never a client constant.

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
    "id": "A03",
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
      "id": "cv-A03",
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

### APP-CLOSED — separate closed-campaign scenario, no mutation

Requires a new application attempt: in this scenario A03 does not already exist. The integrated ledger must reconcile this with APP-NEW and the agreed duplicate/closure precedence. No reset/clock/close endpoint is invented to conceal that dependency.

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

### After C9/C11 (non-executable shape example)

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
    "publishedAt": "2026-12-01T14:00:00+07:00"
  }
}
```

## Changes

- 2026-11-29: Added Thuý's submission/own-read draft, multipart validation, duplicate-open semantics and private-data boundaries. Closure/duplicate precedence, slots, CV access and integrated example lifecycle remain explicit dependencies. No review/mock/client implementation changed.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.
