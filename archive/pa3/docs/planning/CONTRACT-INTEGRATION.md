# Contract integration review — all three members

Prepared November 29, 2026 at the user's explicit request to draft My/Tiến contracts too. Updated November 30, 2026 with the resolved team decisions below; still not teammate approval or a live-check report. Current HEAD before this task: f1f9173; new contract changes are uncommitted, and the earlier push remains on hold.

## Resource coverage and responsibility

| Resource | Assigned owner / steps | Integration |
|---|---|---|
| 01-auth | My C2 | FRONTEND account table, stable tokens, shared auth hook/guards |
| 02-campaigns | Thuý C1/C3 | Draft/public/save/publish lifecycle, one club/campaign |
| 03-interview-setup | Tiến C4, supports C5 | Existing room/interviewer catalogues, slot IDs/date/duration |
| 04-applications | Thuý C5/C6; Tiến C7/CV | Own/Executive projections distinct; separate A01/A02; notes private |
| 05-schedule | My C8/C9 | Only shortlisted, first available combinations, real conflicts, all confirmation gates |
| 06-interviews | Tiến C10 | Confirmed assigned interviews/CVs only; one assessment |
| 07-results | Tiến C11, My integration | Per-application draft decision and atomic result publication |
| 08-notifications | Thuý Applicant C11 | Own confirmed interview/result and notifications after publication |

## Shared sample references

One campaign CF-2026-01, club-tech-media. Applications November 20 00:00–November 30 18:00 +07:00, interviews December 1, 09:00–10:00, 20 minutes. Slots slot-0900/0920/0940. Content/Communications/Design position IDs match 02-campaigns. Existing rooms R01/R02, interviewer accounts int-content (Content/Design) and int-comms (Communications). No interviewer is studentA.

A01 and A02 are Student A's Content/Communications records; Design example creates A03. Review examples shortlist A01/A02 and reject A03. Schedule places A01 09:00–09:20 and A02 09:20–09:40. Validate example moves A02 to 09:00 in a DIFFERENT room with its own interviewer: only the shared applicant overlap is claimed. After completion, recommendations and final decisions are per record. Publication example produces own notifications N01/N02/N03 and Applicant A01 result without notes/assessment data.

## Finalization decisions still required

1. Initial campaign creation/save/publish vs required startup A01/A02: 02 examples currently have published and editable-draft scenario preconditions. Choose a coherent shared lifecycle, not fictional never-published-draft submissions. No reset/reopen API is approved.
2. Time progression: 04 closed-submit and 05 refused/open then successful/closed confirmation are different clock scenarios; 06/07 need completed interviews on December 1. Define the real mock/browser walkthrough mechanism without silently changing time. Static examples cannot prove it. Move/rework examples and record Changes once decided.
3. Proposed duplicate precedence: closed/locked POST rejection before duplicate lookup, while repeated-position navigation opens own existing records via GET. Confirm with team/owner requirements; do not lose entered values or overwrite an existing application.
4. Slot changes after availability/schedule references exist: define rejection or explicit migration. Nullable settings before C4 are proposed; align the initial fixture/validation before mock implementation.
5. Deterministic tie order (application submittedAt/id, slot time, interviewer/room id) is proposed for the brief's sequential-first-available rule.
6. Completion threshold (server time >= endsAt), minimal notes/recommendation form and identical-assessment retry are reviewable technical/product proposals. Cite an owner answer if relied on for open product behavior.
7. Published-campaign editing, screened-out final-decision eligibility, unpublished result edits and repeated publication: review proposed policy, obtain actual product-owner links where needed. Drafts do not invent owner approval or hide these decisions behind a PASS.

## Resolved decisions (2026-11-30) — proposed for My/Thuý review

1. Lifecycle: keep one fresh mock with deterministic startup. The campaign starts published/open and A01/A02 exist. Rewrite the 02 draft-vs-published scenarios so submissions never depend on an impossible never-published draft. Owner: Thuý, with My.
2. Time progression (D2): open → closed on `POST /api/campaigns/:campaignId/schedule/generate`; closed → after-interviews on `POST /api/campaigns/:campaignId/schedule/confirm`. Explicit `MOCK_NOW` disables progression. No reset/test-clock API. The 04 APP-CLOSED example must move after generate.
3. Duplicate precedence (D3): closed/locked 409 before duplicate lookup; the UI opens an existing application through GET. The 04 submission section still needs Thuý's edit.
4. Slot changes (D4): date/window/duration changes that would invalidate existing application or schedule references return 409 CONFLICT; no silent migration. Applied in 03.
5. Tie order (D5): application submittedAt then id; slots chronological; interviewer id; room id. Applied in 03; 05 must match.
6. Completion and assessments (D6): completion is server time >= endsAt; notes 1–1000 characters after trimming; identical retry returns 200, a different second assessment returns 409 ASSESSMENT_EXISTS. Applied in 06.
7. Publication (D7): a screened-out application (A03) requires a decision but no interview/assessment; identical republish returns 200; post-publication edits return 409 RESULTS_PUBLISHED; unpublished edits are allowed. Applied in 07.
8. Product-owner wording (D8): still pending; no post was supplied. Keep neutral wording and invent no link or answer.

These are team technical decisions for the mock/client, not product-owner answers.

## Cross-file changes required (not edited here)

- `02-campaigns.md` (Thuý): rewrite the draft-vs-published scenario so the startup published/open campaign and A01/A02 are coherent; remove the impossible never-published-draft submissions path.
- `05-schedule.md` (My): under D2, CONFIRM-OPEN runs before GENERATE and must expect open→closed; GENERATE expects closed; VALIDATE-CONFLICT must not require CAMPAIGN_OPEN; APP-CLOSED moves here (or later) after generate; add the D5 tie order if missing.
- `04-applications.md` (Thuý): move APP-CLOSED after generate, retarget content-member (closed-before-duplicate now proves D3), and update the submission precedence sentence to D3.
- `08-notifications.md` (Thuý): align publication notification wording with D7; no pre-publication notification.
- `01-auth.md` (My): no change required by these decisions.

## Final integrated order to validate

- Login/role failures; campaign preparation/publication; complete shared setup; successful/duplicate/invalid submissions; own reads; private review; only shortlisted applications enter scheduling.
- Generate, demonstrate real overlap and resolve/save; refuse confirmation while open or incomplete; after the agreed closure, confirm only with every prerequisite satisfied.
- Own confirmed schedules/CVs; complete each assigned interview; submit its one assessment; Executive drafts each result and publishes; Applicant reads own result/notification.
- Exact example sequence must be reconciled with alphabetical resource-file execution on ONE fresh mock. Splitting scenario tests into restarts does not satisfy the final full-check requirement. Do not rewrite history or claim a live run until the implementation exists.

## Implementation handoff

After review and explicitly authorized contract commit: My integrates a Node-builtins mock to these schemas; Tiến/Thuý supply fixtures/handlers per ownership. Run the supplied checker on a fresh mock and all four modes, then connect endpoint callers. Every later change to docs/api or mock needs its Changes record. Required browser flow/direct routes/roles/viewport checks remain separate from parser coverage.

## Changes

- 2026-11-30: Recorded the resolved team decisions D2–D7 and D8 pending, and listed the cross-file 02/05 edits plus the 04 APP-CLOSED move and the 08 wording alignment. Why: unblock the mock/client phase without inventing product-owner answers. Proposed for My/Thuý review; no mock/client changes.

- 2026-11-30: Recorded, as team assumptions with no product-owner post cited, the requested decisions: B closure on schedule generation with closesAt as the advertised deadline (02 note); C the publish-validation example is a non-executable shape (recorded; the executable example itself is not changed in this step); D confirmation advances to after-interviews (05 mock progression note). Requested by Tien. Pending My/Thuy review.
