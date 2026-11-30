# Applicant result notifications — Thuý (applicant C11)

**Status: Thuý contract draft for team review; not implemented, not live-verified, not ready for client callers.** The user accepted the proposed demo accounts/error envelope for this review; My/Tiến-assigned resources now have review drafts; integrated lifecycle and product decisions remain pending. Field names and sample content are proposals, not product-owner answers.

[API conventions](README.md) · [Thuý handoff](../handoffs/thuy/README.md) · [Example state ledger](../handoffs/thuy/EXAMPLE-LEDGER.md). Scenario blocks below do not yet form one verified full checker run.

## GET /api/notifications/mine

Applicant only; no query/body. Authenticated caller only. Success 200 `{notifications:Notification[]}`, ordered by createdAt then id descending. No records is a meaningful empty array, also in empty mode.

| Field | Type | Meaning |
|---|---|---|
| id | string | Stable notification ID |
| applicationId | string | Own application only; links to own result |
| kind | application_result | Result-publication event |
| message | string | API-supplied wording, owner citation pending |
| createdAt | ISO string | Publication-event timestamp, explicit offset |

Executive publication must make the corresponding per-application result and notification visible together. Publication handler belongs to Tiến/My; this endpoint does not publish. Re-publication/deduplication requires agreement; no publish-once rule invented. No private notes, other users, email/push/read-unread mutation or external delivery. Mock storage is in-memory and resets on restart.

Errors: 401 missing/invalid token; 403 wrong role; 500 error mode. No 400/404/409 on the parameterless list.

### NOTIFICATIONS-OWN — after C11

Proposed after 07-results.md so the shared ledger can publish first. Message wildcard avoids presenting an illustrative phrase as approved owner copy; field names are still explicit. This answer is not live-verified.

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
      "id": "N03",
      "applicationId": "A03",
      "kind": "application_result",
      "message": "The result for application A03 has been published. Open it to view the decision.",
      "createdAt": "2026-12-01T10:05:00+07:00"
    },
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

## Changes

- 2026-11-29: Added Thuý's own-notification review draft. Publication, wording, repetition policy and final state sequence remain shared dependencies; no handler or UI implemented.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.

- 2026-11-29: Aligned applicant post-publication reads with My/Tiến draft resources: three own notifications and A01's own confirmed interview/result; no private notes/unpublished values. Exact notification text remains owner review.

- 2026-11-30: Aligned the notification createdAt and own-result publishedAt from 14:00 to 10:05 (4 occurrence(s)) to match the publication time in 07-results.md (RESULTS-PUBLISH). Why: one timeline on every screen. Notification message values remain the neutral placeholder; product-owner wording (D8) is still pending and no owner answer was supplied. No endpoint, field or permission changed.

- 2026-11-30: Replaced the three placeholder message values (an ellipsis character) with neutral, factual text naming the application and that its result is published (N01 for A01, N02 for A02, N03 for A03). Why: a placeholder cannot be checked in the UI. The text claims no decision and no owner wording; product-owner wording (D8) is still pending and must replace it when answered. No endpoint, field, permission or timestamp changed.
