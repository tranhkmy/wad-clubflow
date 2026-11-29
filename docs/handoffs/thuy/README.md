# Thuý — contract draft and handoff

## Prepared work

The user identified themself as Thuý and requested their part. This contract-first slice covers 02-campaigns (C1/C3), submission/own-read sections in 04-applications (C5/C6/applicant C11), 08-notifications, shared draft index/errors and the state ledger. These are team-review drafts, not final live-verified endpoints.

The user accepted four proposed accounts/error envelope for review. My/Tiến/product-owner approval is not invented. Git identity already reads jsapalebluedot; it was not changed. Existing uncommitted setup is preserved.

## Handoff dependencies

| Owner | Required before feature callers |
|---|---|
| Thuý | Review schemas/sample data, resolve campaign/submission example ordering |
| My | Login/auth resource, shared errors, auth context/hook/guards/API wrapper, lifecycle/time and mock integration |
| Tiến | Slot API, CV access/review/private notes, assessment and Executive result publication; agree shared application fields |
| Product owners/team | Actual post citations for open behavior; no fabricated answers |

See THUY-EXAMPLE-LEDGER.md for exact scenario contradictions and precedence decisions. No fresh-mock success can be claimed on the current absent server.

## Implementation after the contract gate

- features/campaign: public API campaign and Apply redirect; Executive draft/preview/publish, editable departments/positions and field errors.
- features/applicant: student form, PDF/size/word checks and API-provided slots; own list/detail, duplicate opening and distinct applications; own confirmed interview/published result/notification.
- Use My's shared auth/API infrastructure, not hard-coded tokens or another session system. Keep reviewer notes private and never couple A01/A02.
- Loading/retry/empty on data screens; preserve input after errors and render mutation responses. No new optional dependency.

## Git and verification gate

No checkpoint/commit was authorized; none created or reconstructed. Review/finalize this concrete draft, then explicitly request its scoped contract commit before mock/client callers. Missing pre-request history cannot be repaired retroactively. Preserve existing setup as a distinct work group when committing later.

Local checks cover example syntax/JSON, indexed endpoint coverage, privacy/limits, Changes, checker preservation and source preservation; actual results belong in checks/pa3/PA3-THUY-CONTRACT.md. No official live checker, C1–C11/browser/validator or finished applicant UI is claimed.
