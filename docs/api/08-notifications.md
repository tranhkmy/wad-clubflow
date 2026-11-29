# Applicant result notifications — Thuý (applicant C11)

**Status: Thuý contract draft for team review; not implemented, not live-verified, not ready for client callers.** The user accepted the proposed demo accounts/error envelope for this review; My/Tiến integration and open product decisions remain pending. Field names and sample content are proposals, not product-owner answers.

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
      "id": "N01",
      "applicationId": "A01",
      "kind": "application_result",
      "message": "…",
      "createdAt": "2026-12-01T14:00:00+07:00"
    }
  ]
}
```

### Before publication / no notifications (non-executable shape)

```json
{"notifications":[]}
```

## Changes

- 2026-11-29: Added Thuý's own-notification review draft. Publication, wording, repetition policy and final state sequence remain shared dependencies; no handler or UI implemented.

- 2026-11-29: Updated documentation links for the PA3 folder reorganization; endpoints, schemas, permissions and executable example contents unchanged.
