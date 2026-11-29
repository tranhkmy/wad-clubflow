# Thuý draft example state ledger

**Status:** Original Thuý-only pre-integration checkpoint, not a checker PASS. New My/Tiến resources now exist as drafts; [the current all-member integration review](../../planning/CONTRACT-INTEGRATION.md) supersedes missing-resource statements below while preserving the actual earlier findings. Individual request/answer blocks are not yet one verified fresh-mock sequence.

## Proposed data

One club (club-tech-media), one campaign CF-2026-01. Application window November 20 00:00–November 30 18:00, 2026, Asia/Saigon (+07). Interviews December 1, proposed 20-minute slots. Example serverTime November 29 09:00 is illustrative; no frozen mock clock is implemented. My must finalize time/closure progression.

A01 Content and A02 Communications belong to studentA and must exist on fresh-mock direct routes. Additional Design position allows successful new application A03. Slot IDs slot-0900/slot-0920 require Tiến's setup agreement. Position/sample content is never hard-coded into client components.

## Example ledger

| Example | Resource | Preconditions | Effect |
|---|---|---|---|
| CAM-READ-PUBLIC | 02 | Published/open | None |
| CAM-READ-DRAFT | 02 | Editable draft | None; cannot simply follow published read without a lifecycle mechanism |
| CAM-SAVE | 02 | Editable draft, not confirmed | Saves complete draft |
| CAM-SAVE-INVALID | 02 | Editable draft | 400, no mutation |
| CAM-PUBLISH | 02 | Complete saved draft | Publishes |
| APP-MINE / APP-DETAIL | 04 | A01/A02 already exist | None; reconcile startup records with prior draft scenario |
| APP-WRONG-ROLE / APP-NOT-VISIBLE | 04 | Valid tokens | No mutation/disclosure |
| APP-DUPLICATE | 04 | Open, A01 exists | Returns existing unchanged |
| APP-CV-TOO-LARGE | 04 | Open, Design not applied | 400 before create; comes before APP-NEW |
| APP-NEW | 04 | Open, Design not applied | Creates A03 |
| APP-CLOSED | 04 | Closed, new-position attempt without A03 in this scenario | 409; requires integration adjustment because APP-NEW otherwise already created A03 |
| NOTIFICATIONS-OWN | 08 | C9/interviews/C11 completed in owner resources | Own result notification |

## Required agreements

1. My defines login, confirms shared accounts/errors, stable token behavior and mock server integration.
2. Thuý + My reconcile fresh published A01/A02 data with campaign creation/save/publish, then new submissions and closure. Do not seed submissions into an impossible never-published draft, silently reopen/unpublish, invent a reset API or waive closure checks. Move examples into the final integrated order after the actual mechanism is agreed.
3. Thuý + My + Tiến specify duplicate vs field validation vs closed/locked precedence. Closed example must target a genuinely new position or fit the agreed lifecycle; do not falsely call the current scenario list executable. Oversized example is placed before successful Design create.
4. Tiến agrees slot IDs/window, CV access/privacy and review additions to 04-applications without leaking notes in own views.
5. My/Tiến define confirmed schedule, assessment and publication flow; applicant own-result reads and notifications follow it. A01/A02 remain separate.
6. Cite actual product-owner posts for open rejection/under-review wording, notification and published-edit behavior. None was supplied.

These are contract-design findings caught before implementation. Record later contract fixes truthfully in resource Changes sections.
