# Foundation planning-to-log coverage

Recorded December 7, 2026 after the user's explicit request to include the previously excluded base in AI-LOG.md. Documentation reconstruction only: no backend implementation, test execution or checkpoint is created by this task.

## Source boundaries

The primary source is [the public PA4 plan](../../docs/planning/PA4-PLAN-PROMPT.md): its master prompt, initial state, allocation/27-endpoint map, proposed decisions, and P00-P05 requirements/exit gates. [CONTRACT-INTEGRATION.md](../../docs/planning/CONTRACT-INTEGRATION.md) provides historical dependency/decision context; its older allocation, A03 example, mock clock and single-run rehearsal are not current PA4 implementation instructions. P06-P16 requirements remain later steps, with actual domain results already recorded separately. The excluded local personal prompt is neither copied nor published.

The retrospective AI-log entry explicitly distinguishes what the plan required, what the user approved, and what the actual foundation source/evidence delivered. It is dated when added (December 7), with the work date identified as December 6. It does not claim every intervening setup message is available. The user subsequently requested removal of separate original-request copies and snapshots. Only polished request versions are retained; the public planning documents and actual Git/evidence records remain the basis for this retrospective.

## Coverage map

| Planning source | Requirements retained in the AI-log foundation entry | Actual evidence / limit |
|---|---|---|
| Master prompt and starting state | Read rubric/brief/contracts/checker; inspect Git; preserve reused client/dist/current contracts/archives; distinguish old mock/static checks from live Express | Preparation/archive records in [foundation acceptance](FOUNDATION-ACCEPTANCE.md); no missing pre-task checkpoint invented |
| P00 | 45-file archive hashes/links; preserve prior edits and format; separate preparation from new source; disclose PA4-only log deviation | 45/45 original archive-byte comparison; d35f473 preparation |
| P01 choices | PostgreSQL17/Express ESM; dependency approval; single env module/actual inventory; offline/no install scripts; separate demo/test DB/storage; one shared auth/session | pg, crypto.scrypt, jsonwebtoken, node:test/assert/fetch, manual validation and local UPLOAD_DIR approved; multipart deferred to actual P08 approval |
| P01 ownership/interfaces | Thuy shared backend lead; My scheduling/shared frontend; Tien setup/review/CV/results; principal/errors/transactions/projections/slots/CV metadata/interview IDs/publication-notification boundaries | [Foundation handoff](../../docs/handoffs/pa4/FOUNDATION-HANDOFF.md), real source at f0672ff; no teammate/product-owner sign-off invented |
| P02 | All 27 endpoints/118 pairs; typed inputs/limits/roles/errors/standalone prerequisites; A01/A02/A03/next A04, exact private note and clock; explicit contract correction gate | Historical static validation, not a live domain pass; current contracts supersede archived draft assumptions |
| P03 runtime | App factory/listener separation; PORT/all interfaces; Node22 slim startup/caps as requirements; mandatory secret; env example; common errors/validation; parameterized DB/transactions; ephemeral HTTP/isolation/cleanup | ee2709e and 597d2cd tests precede code; existing foundation/config/DB test evidence; Linux/resource caps unverified |
| P04 schema/seed | Empty/double seed, deterministic accounts/IDs/relations; salt/hash-only users; one published campaign, complete slots/rooms/availability; A01/A02 submitted/A03 rejected; no later workflow rows | be3f170; seed tests, CLI double-seed and private synthetic PDF artifacts; no production-upload claim |
| P04 persistence/storage | Incomplete drafts/stored conflicts; valid 1,024-byte PDFs; APP_TODAY-derived persisted clock separate from JWT time; reset only app-owned data/files; no startup reset | Existing seed/restart/PDF evidence; schema alone not HTTP R3/R7/R8 proof |
| P05 auth/security | Five logins; identical credential refusal; salted hashes; HS256 expiry/claim verification; token-owned principal; invalid-token/refusal and successful controls; injection/missing-secret/CORS; helper handoff | fffaf7a; 25/25 original foundation tests and 3/3 Node22 live auth; real helper security is not future per-resource privacy |
| Cross-cutting gates | REVIEW/RED/test commit/GREEN, original assertions/no skips, diff reviews, no secrets/fabrication/unsafe queries/CORS; accurate failures and prerequisite reporting | Four actual authorized test commits retained; import/404 RED limitations and real note-constraint correction disclosed |
| Exit/handoff | Clean install/offline test, seed/restart/listener/auth checks, nine-section backend guide and shared interfaces; stop before P06 until new authorization | f0672ff published shared foundation; Node22 clean 25/25, Node24 clean result; first Node24 checker's aborted exit retained; later PA4 integration is separate |

Detailed historical artifacts are linked from [FOUNDATION-ACCEPTANCE.md](FOUNDATION-ACCEPTANCE.md). Current later-state delivery is in [merged acceptance](THUY-MERGED-ACCEPTANCE.md); its 78/78 tests, 118 contract examples and browser checks are not retrospectively assigned to the foundation.

## Editorial review

Both root documents label polished Request prose as English editorial restatements. Terse directions are expanded only with constraints already present in the corresponding request/plan; approvals, member authorship, historical results and scope boundaries are retained. Separate source snapshots were removed at the user's explicit request; retained requests are labelled editorial restatements rather than verbatim prompts. The existing local brief deletion of the integration-request section is preserved. Known damaged punctuation/name fragments in the edited passages are repaired from available context, without touching archived records.

This request changes the foundation logging policy only to permit the source-based retrospective. Other unrecorded setup conversation remains unfilled; PA4-only root history remains a disclosed rubric difference. No assessment score, test, API contract, mock, runtime source, commit history or personal-prompt publication is altered.
