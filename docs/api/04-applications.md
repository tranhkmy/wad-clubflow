# Applicant applications — Thuý (C5/C6 and applicant C11)

**Status:** PA4 application contract. The revised examples have not been verified against a live PA4 API.

[API conventions](README.md). Run this file on its own from a fresh seed.

## Ownership / applicant-safe Application

Submission/own reads and the newly added Tiến-assigned Executive review/CV definitions share this resource. Auth, setup and schedule contracts now exist as review drafts; implementation/shared lifecycle review is still pending. No applicant field can select another user's identity.

| Response field | Type | Meaning / limit |
|---|---|---|
| id, campaignId, campaignName | string | Immutable per-application ID; A01/A02 distinct |
| position | {id:string,title:string} | API-provided position |
| applicant | {id:string,fullName:string,studentId:string,email:string} | Auth binding server-owned; student info is not university verification |
| cv | {id:string,fileName:string,mimeType:string,sizeBytes:integer} | PDF metadata, <=5,242,880 bytes; protected CV endpoint defined below |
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

On a fresh PA4 seed, studentA owns submitted A01 (Content) and A02 (Communications). StudentB owns rejected A03 (Design), which does not appear in studentA's list. A01 has the Executive-only note `Relevant writing experience.`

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
| cv | one file | Nonempty byte-validated PDF; <=5,242,880 bytes. Filename and declared MIME are metadata, not acceptance gates. |
| motivation | string | Nonblank, <=300 whitespace-separated words |
| availabilitySlotIds | JSON-encoded string[] | Nonempty unique IDs from campaign's club slots |

All fields required. Client checks actual PDF bytes and size, and rejects overlong statements before sending. A valid PDF is accepted regardless of filename extension or declared MIME; in particular, the rubric's `../../index.js` filename must not cause rejection. The server generates the private storage key and always serves accepted content as application/pdf; the original name is display metadata only. The PA4 API checks the upload's bytes for the `%PDF-` signature and enforces the size limit, independently of the supplied name and MIME type. Validation maps to fields (`cv`, `motivation`, etc.). Do not manually set multipart boundaries. Invalid submission stores no file or partial record and does not clear the client form.

Success 201 `{application:Application,created:true}`. R3: a duplicate for the authenticated user, campaign and position returns `409 APPLICATION_EXISTS` with `error.applicationId` and `error.fields.positionId`; nothing is overwritten. The client can open the existing own application by ID and retain entered values. A different position is independent.

Errors: 400 VALIDATION_ERROR with fields; 401 missing/invalid token; 403 wrong role; 404 invisible/absent campaign or unknown position; 409 CAMPAIGN_CLOSED for new submission outside accepting window or CAMPAIGN_LOCKED after C9; 500 error mode. Precedence (D3, team technical decision, 2026-11-30): authenticate/authorize, reject closed/locked new POST requests with 409 before any duplicate lookup, validate form fields, then detect an open-campaign duplicate. The UI opens an existing own application via GET before posting again.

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
HTTP/1.1 409 Conflict
Content-Type: application/json

{"error":{"code":"APPLICATION_EXISTS","message":"You already have an application for this position.","applicationId":"A01","fields":{"positionId":"Open your existing application for this position."}}}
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

The seed already contains A01/A02 and studentB's A03. StudentA's separate Design submission creates A04 without changing any of those records.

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
    "id": "A04",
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
      "id": "cv-A04",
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

### APP-CLOSED — moved to 05-schedule.md

The closed-campaign POST runs in 05-schedule.md after that file generates its own schedule. It is not repeated here.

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
    "publishedAt": "2026-12-01T10:05:00+07:00"
  }
}
```

## Executive review and CV — Tiến (C7/C10)

Added at the user's request alongside Thuý's own-view definitions. Executive responses below are a separate projection; never reuse them directly as Applicant/Interviewer response serializers.

**Section status (2026-11-30): the Executive list/detail/review and protected-CV endpoints below are finalized for implementation. Thuý's submission/own-read/A03 sections and the D3 precedence sentence was updated 2026-11-30 (see Changes). Thuy still reviews these sections.**

### GET /api/campaigns/:campaignId/applications

Executive only, required campaignId string, no body/query. Returns 200 `{applications:ApplicationSummary[]}`; each summary has id, applicant:{id,fullName}, position:{id,title}, submittedAt, status. [] is meaningful empty. The list contains all campaign rows so local search/filter/sort/pagination/CSV can work without one request per keystroke; counts/unique applicants derive from these API rows, including rows outside the current client page/filter as labelled. Export excludes private notes unless explicitly approved; base CSV uses the displayed safe summary columns.

Errors: 401/403/404 unknown campaign/500. No 409 on read. Query-based server search is not silently invented; if needed later, contract it first and debounce/cancel requests.

```http
GET /api/campaigns/CF-2026-01/applications
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "applications": [
    {
      "id": "A01",
      "position": {
        "id": "content-member",
        "title": "Content Member"
      },
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    },
    {
      "id": "A02",
      "position": {
        "id": "communications-member",
        "title": "Communications Member"
      },
      "submittedAt": "2026-11-28T10:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    },
    {
      "id": "A03",
      "position": {"id":"design-member","title":"Design Member"},
      "submittedAt": "2026-11-29T09:00:00+07:00",
      "status": "rejected",
      "applicant": {"id":"studentB","fullName":"Student B"}
    },
    {
      "id": "A04",
      "position": {
        "id": "design-member",
        "title": "Design Member"
      },
      "submittedAt": "2026-11-29T09:00:00+07:00",
      "status": "submitted",
      "applicant": {
        "id": "studentA",
        "fullName": "Student A"
      }
    }
  ]
}
```

```http
GET /api/campaigns/CF-2026-01/applications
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

```http
GET /api/campaigns/CF-2026-01/applications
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

```http
GET /api/campaigns/CF-9999/applications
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

### GET /api/applications/:applicationId

Executive only. Required ID, no query/body. 200 `{application:ExecutiveApplication}`: Applicant-safe application fields above plus reviewerNotes:string, assessment:null|Assessment and draftResult:null|pass|fail. CV bytes come from the CV endpoint. Errors 401/403/404/500. Keeps list/filter state in the client when closing the drawer; GET does not mutate.

```http
GET /api/applications/A01
Authorization: Bearer {{token:exec}}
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
    "result": null,
    "reviewerNotes": "Relevant writing experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
GET /api/applications/A01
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

```http
GET /api/applications/A01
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

```http
GET /api/applications/A99
Authorization: Bearer {{token:exec}}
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

### PATCH /api/applications/:applicationId/review

Executive only. Required applicationId; JSON body has status (shortlisted or rejected, optional) and reviewerNotes (string, optional), at least one key. Empty note string clears the private note. No unknown keys; invalid status/type returns 400 matching field paths. Applicant identity/position and sibling applications cannot be changed. Notes are only in Executive responses.

200 returns the updated ExecutiveApplication. 400 validation; 401/403/404; 409 CAMPAIGN_LOCKED after C9; 500. Review can occur before applications close; only shortlisted records enter scheduling. Confirmation still requires every application reviewed. Repeat identical patch is safe; re-review affects that application only. Removing eligibility from a draft assignment must invalidate/remove only that assignment and recompute the schedule, not another application; finalize canonical cross-resource response refresh with My.

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted",
  "reviewerNotes": "Relevant writing experience."
}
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
    "interview": null,
    "result": null,
    "reviewerNotes": "Relevant writing experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A02/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted",
  "reviewerNotes": "Relevant communications experience."
}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "application": {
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
    "status": "shortlisted",
    "interview": null,
    "result": null,
    "reviewerNotes": "Relevant communications experience.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A03/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "rejected",
  "reviewerNotes": "Not shortlisted for this position."
}
```

```http
HTTP/1.1 200 OK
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
      "id": "studentB",
      "fullName": "Student B",
      "studentId": "24120002",
      "email": "studentb@clubflow.test"
    },
    "cv": {
      "id": "cv-A03",
      "fileName": "CV_StudentB_A03.pdf",
      "mimeType": "application/pdf",
      "sizeBytes": 1024
    },
    "motivation": "I would like to contribute to the club through this position.",
    "availabilitySlotIds": [
      "slot-0900",
      "slot-0920"
    ],
    "submittedAt": "2026-11-29T09:00:00+07:00",
    "status": "rejected",
    "interview": null,
    "result": null,
    "reviewerNotes": "Not shortlisted for this position.",
    "assessment": null,
    "draftResult": null
  }
}
```

```http
PATCH /api/applications/A04/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{"status":"rejected"}
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"application":{"id":"A04","campaignId":"CF-2026-01","campaignName":"ClubFlow Recruitment 2026","position":{"id":"design-member","title":"Design Member"},"applicant":{"id":"studentA","fullName":"Student A","studentId":"24120001","email":"studenta@clubflow.test"},"cv":{"id":"cv-A04","fileName":"cv.pdf","mimeType":"application/pdf","sizeBytes":1024},"motivation":"I would like to contribute to the club through this position.","availabilitySlotIds":["slot-0900","slot-0920"],"submittedAt":"2026-11-29T09:00:00+07:00","status":"rejected","interview":null,"result":null,"reviewerNotes":"","assessment":null,"draftResult":null}}
```

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "maybe"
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
      "status": "Status must be shortlisted or rejected."
    }
  }
}
```

```http
PATCH /api/applications/A01/review
Content-Type: application/json

{
  "status": "shortlisted"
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

```http
PATCH /api/applications/A01/review
Authorization: Bearer {{token:studentA}}
Content-Type: application/json

{
  "status": "shortlisted"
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

```http
PATCH /api/applications/A99/review
Authorization: Bearer {{token:exec}}
Content-Type: application/json

{
  "status": "shortlisted"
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

### PATCH review 409 CAMPAIGN_LOCKED — non-executable shape (requires C9)

This file does not confirm a schedule. This shape documents the locked answer; it is not an executable example.

```json
{"error":{"code":"CAMPAIGN_LOCKED","message":"This campaign is read-only after schedule confirmation.","fields":{}}}
```

### GET /api/applications/:applicationId/cv

Executive for any campaign application; Applicant for own application; Interviewer only when assigned to that application in the confirmed schedule. Required ID, no query/body or token in URL. 200 Content-Type application/pdf with bytes; Content-Disposition inline/attachment may use the sanitized original file name. Fetch with bearer auth and create/revoke a browser object URL for viewing/downloading; no public permanent file URL is promised. A mock may use a PDF stand-in, not claim an actual student's document.

401 missing/invalid token; 403 unsupported role (not reachable for this endpoint because each role is potentially permitted; use the generic 404 when ownership or assignment fails); 404 absent/not-owned/not-assigned/not-yet-confirmed or no available CV, with generic `CV not found.`; 500 error mode. Never return reviewer notes, arbitrary filesystem paths or another application's bytes. No 400/409 for a valid read. Non-JSON example intentionally compares status only under the checker.

```http
GET /api/applications/A01/cv
Authorization: Bearer {{token:exec}}
```

```http
HTTP/1.1 200 OK
Content-Type: application/pdf
```

```http
GET /api/applications/A02/cv
Authorization: Bearer {{token:int-content}}
```

```http
HTTP/1.1 404 Not Found
Content-Type: application/json

{
  "error": {
    "code": "NOT_FOUND",
    "message": "CV not found.",
    "fields": {}
  }
}
```

```http
GET /api/applications/A01/cv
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

## Campaign visibility across seasons

Submission requires the current published campaign and all existing acceptance checks. Archived campaigns return 404 for submission. GET /api/applications/mine and GET /api/applications/mine/:applicationId retain the signed-in applicant's own submissions across seasons, including their CV access and published results. These records do not grant access to the Executive campaign archive or to other applicants.

Own records from a cancelled campaign include cancelled true, interview null and result null. CV authorization and ownership remain unchanged.

## Changes

- 2026-11-29: Added Thuý's submission/own-read draft, multipart validation, duplicate-open semantics and private-data boundaries. Closure/duplicate precedence, slots, CV access and integrated example lifecycle remain explicit dependencies. No review/mock/client implementation changed.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: At the user's explicit request, added Tiến-assigned Executive list/detail/review and protected CV endpoints. Reused the existing own-view schema and excluded private fields from Applicant responses. No server/client behavior changed.

- 2026-11-29: Added a review proposal for closed/locked versus duplicate POST precedence, while keeping duplicate UI navigation through own GET and keeping clock/lifecycle approval explicit.

- 2026-11-30: Finalized the Executive list/detail/review and protected-CV sections: added executable 400/401/403/404 examples, a labelled non-executable 409 CAMPAIGN_LOCKED shape, and noted that 403 is not applicable to a permitted CV read because each role can be authorized by ownership or assignment. Why: the contract checklist requires every endpoint's applicable error answers. Thuý's submission/own-read/A03 sections and the D3 precedence wording were left unchanged for her review; no mock/client behavior changed.

- 2026-11-30: Build step 2a (Tien, Executive section only): changed the three wrong-role example tokens from {{token:studenta}} to {{token:studentA}} (GET applications list, GET application detail, PATCH review) so the checker resolves them against the FRONTEND account table. Why: the account name is studentA. Submission and own-read sections left unchanged for Thuy.

- 2026-11-30: Moved the closed-campaign POST example (APP-CLOSED) out of this file into 05-schedule.md, after schedule generation (D2), so the one-run order sees a closed campaign. Applied D3 to the submission precedence sentence (closed/locked 409 before duplicate lookup). Aligned the non-executable own-result shape publishedAt from 14:00 to 10:05 (1 occurrence(s)) to match 07-results.md. Why: the sentence and timeline must match the decided policy and clock. No status or field changed in Thuy's submission sections.

- 2026-12-04: Documented the fresh seed with studentA's A01/A02, studentB's rejected A03 and the Executive-only note on A01. The new Design submission creates A04 with `cv-A04`, and the file screens A04 before it ends. The R3 duplicate example now returns `409 APPLICATION_EXISTS` with `error.applicationId` and `fields.positionId`; closed and locked checks still take precedence. Clarified PDF signature and size validation.

- 2026-12-07: Corrected the CV acceptance rule to match the supplied PA4 S5 table: actual PDF bytes and size determine acceptance; filename extension and declared MIME do not. A genuine PDF named ../../index.js must be stored under a generated private key. The user requested correction of the self-assessment defects. This supersedes the former .pdf/application-pdf input gate; existing normal-file executable examples and their per-file fresh-seed sequence are unchanged. The independent traversal-name case runs on a fresh isolated fixture in the HTTP tests.

- 2026-12-28: Extended the local deployment smoke script to exercise the existing Applicant submission, owner-detail and protected CV routes via the frontend origin. It requires a fresh `201` for the synthetic upload and compares the downloaded bytes before and after the operator restarts the backend. No endpoint, example, authorization rule or existing test assertion changed. Hosted execution remains pending.

- 2026-12-29: Documented submission and personal record scope across seasons.

- 2026-12-29: Document early cancellation and retained records.
