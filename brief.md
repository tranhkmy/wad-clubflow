# ClubFlow — PA4 Development Brief

This brief records the user's PA4 requests in English and chronological order, preserving their intent, technical scope and authorization limits. Separate original-request copies were removed at the user's direction. Earlier milestone requests remain in [the PA3 archive](archive/pa3/brief.md).

Each entry records the scope authorized at that point. Assignment requirements establish the standard for the final submission; they do not automatically authorize every implementation task. Approved decisions, proposed work and verified outcomes are identified separately.

## December 4, 2026 — Review the rubric and refine the API contracts

Tool: OpenCode, openai/gpt-6.2-sol.

Review the PA4 rubric to determine whether a separate contract state matrix is required. If it is unnecessary, remove the corresponding latest entries from the brief and AI log, then proceed with Step 2 of the contract revision. The subsequent instruction to proceed confirms that same scope.

Revise the contract documentation against the assignment requirements and check its internal consistency. Report static verification accurately, without presenting it as evidence that an Express implementation serves the examples.

Session reference: `opencode -s ses_dbe3845e6ffer0BJSeENboM4Mb`.

## December 6, 2026 — Define the PostgreSQL data model and reproducible seed

Tool: OpenCode, openai/gpt-6.2-sol.

Develop the Data model, Demo accounts, and Seed and reset sections of `BACKEND.md` as a design specification for PostgreSQL 17. Derive the model from the current API contract, covering accounts, campaigns, departments, positions, interview setup, availability, applications, CVs, schedules, assessments, results and notifications.

Preserve one application per applicant, campaign and position, with A01 and A02 represented independently. Permit incomplete campaign drafts and conflicting draft assignments so that later API validation can explain publication and confirmation refusals.

Specify a deterministic starting state: five accounts with distinct roles and salted password hashes in the future database; one published, open campaign with complete interview setup; studentA's submitted A01 and A02; and studentB's rejected A03. Include usable synthetic CV PDFs and the exact Executive-only note on A01: `Relevant writing experience.` Reserve A04 as the next application. Seed no schedule, assessment, final decision or notification.

Define deliberate reseeding separately from ordinary startup. The future seed command must create the schema and restore equivalent logical data, identifier allocation and seed-owned CV files on both empty and previously used databases. Initialize the workflow clock from APP_TODAY and preserve data and clock state across ordinary restarts. Document how these behaviors will be verified.

This request authorizes documentation only; backend scaffolding and database setup are outside its scope.

## December 6, 2026 — Plan the milestone transition and three-member workflow

Prepare separate, incremental planning prompts for PA4 and PA5 after reviewing the corresponding assignment materials. Build the allocation around the three members' existing responsibilities and make each step's prerequisites, deliverables and review checkpoints clear.

Include an archival transition after each completed milestone. Preserve the established AI-log fields and self-assessment structure while moving obsolete milestone content into the appropriate archive. Produce one Markdown planning file per milestone when its requirements are available.

PA5 materials have not been supplied. The next request narrows immediate work to preparing the PA4 repository.

## December 6, 2026 — Prepare the repository for PA4

Review the supplied PA4 rubric, final project brief and contract checker before reorganizing the repository. Archive material specific to completed milestones, include the current PA4 assignment sources, and retain the React client, built client/dist, current API contracts and existing PA4 design and evidence.

The supplied assignment establishes the eventual deliverable: an Express backend in server/, database access exclusively through DATABASE_URL, JWT authentication, protected CV storage, server-side enforcement of the ClubFlow rules and integration with the existing frontend. PostgreSQL is the default; MongoDB is permitted by the rubric. Uploads may use UPLOAD_DIR or a private S3-compatible object store. The final implementation must be tested against the supplied checker and rehearsed from a clean copy.

The milestone is worth 7% of the course, with a maximum of 100 points. Submit one repository-folder ZIP per team by December 7, 2026, at 22:00 Asia/Saigon, through a member's student account. Include .git, client/dist, BACKEND.md, brief.md, AI-LOG.md and SELF_ASSESSMENT_REPORT.md; exclude node_modules, server/.env and uploaded files. Use ascending student IDs and an evidence-backed self-assessed total in the filename. If object storage is selected, provide marking.env separately, outside both Git and the ZIP. The supplied late penalties are 20% for less than two hours, 50% from two to 24 hours, and no acceptance after 24 hours.

For this repository-preparation task, organize and preserve the materials without beginning backend implementation or a PA5 plan.

**Confirmed clarification:** retain the existing log and assessment formats, with PA4 content at the root and earlier content preserved in the archive. This user-directed choice differs from the rubric's instruction to retain earlier AI-log entries above PA4; disclose that difference. Preserve the genuine PA4 entries already present in the brief and log.

Supplied sources: [PA4 rubric](docs/assignment/PA4-rubric-express-back-end.pdf), [final project brief](docs/assignment/ClubFlow-final-project-brief.pdf), [checker instructions](contract-check-README.md) and [checker](contract-check.mjs).

## December 6, 2026 — Develop the PA4 execution plan

Create [PA4-PLAN-PROMPT.md](docs/planning/PA4-PLAN-PROMPT.md) as an incremental execution plan for My, Thuý and Tiến. Retain the inherited domain responsibilities, identify shared interfaces and dependencies, and define reviewable steps with explicit completion criteria.

Include meaningful test-first RED/GREEN cycles for the business and security rules, separately authorized commit checkpoints, clean-copy acceptance checks and the eventual archival transition to the next milestone. Distinguish planned checks from completed evidence. This request creates the plan; it does not initiate backend implementation.

## December 6, 2026 — Assign Thuý primary backend and integration responsibility

Update the plan and repository rules to make Nguyễn Trần Phương Thuý (24127248) the lead for the shared backend foundation and integration. Assign her primary responsibility for Express setup, configuration, shared errors, JWT authentication, database schema, seed, test infrastructure and integration rehearsal.

Preserve My's scheduling and confirmation responsibilities and inherited shared frontend ownership. Preserve Tiến's interview setup, review, assessments and Executive results responsibilities. Coordinate shared interfaces without silently transferring their domain work.

Record this as the user's allocation decision, without implying separate teammate approval. This request changes planning and ownership documentation only.

## December 6, 2026 — Extract a focused foundation prompt for Thuý

Extract P00–P05 from the master plan into `docs/planning/PA4-THUY-FOUNDATION-PROMPT.md`, providing a self-contained instruction for Thuý's shared foundation work.

Define the allowed Express, configuration, database, schema, seed, authentication and test scope. State the excluded domain features, required decisions, test and commit checkpoints, acceptance evidence and teammate handoff requirements. Creating this reusable prompt does not execute its tasks.

## December 6, 2026 — Begin foundation execution and document the requirements

Tool: Codex.

Act for Thuý and execute the shared PA4 backend foundation described in P00–P05. Read AGENTS.md and the foundation prompt, inspect existing work, and validate prerequisites against the rubric and current contracts before making changes.

Advance through the prescribed review, decision and test-commit checkpoints. Preserve team work and keep the implementation within the foundation boundary, stopping before P06. Record the actual requests and clarifications in brief.md and AI-LOG.md with clear, professional language and critical attention to scope, evidence and unresolved dependencies.

The execution request authorizes foundation work under those checkpoints. It does not authorize commits, pushes, domain endpoints or frontend changes.

**Approved technical choices:** use pg for parameterized PostgreSQL access, Node crypto.scrypt for password hashing, jsonwebtoken for JWT handling, node:test/assert with fetch for real HTTP tests, shared manual validation and local seed-owned CV storage through UPLOAD_DIR. Express, JavaScript ESM and PostgreSQL 17 remain the established target. Defer a multipart dependency until upload implementation requires it; package versions and the lockfile remain to be resolved.

**Database clarification:** the user has no disposable test database prepared. The subsequent environment review found PostgreSQL 17.12 running locally, but the read-only connection attempt could not authenticate because no password was available. A running service therefore does not establish usable test access.

**Recorded checkpoint:** P00 preservation checks are complete; P01 choices are recorded, with database access unresolved; foundation-facing P02 contract and seed review includes static verification. No server scaffold, tests, schema, seed or authentication endpoint has been implemented. Establish isolated database access before preparing and running the first P03 test unit, then present its actual diff and results for the separately requested test commit before implementation. See [the foundation review](checks/pa4/THUY-FOUNDATION-REVIEW.md) for evidence and remaining prerequisites.

## December 6, 2026 — Refine the brief's language and consistency

Revise the entire brief into polished, consistent English. Replace conversational phrasing and mixed-language quotations in the main document with precise language that communicates the purpose, scope and reasoning behind each request.

Maintain the original chronology, technical requirements, approvals and limits of authorization. Strengthen clarity and flow without embellishing the user's intent or inventing decisions, contributions or completed work. Keep request dates, scope and approvals intact. Separate original-request copies were subsequently removed at the user's direction.

## 2026-12-06 — Start Tiến’s P07 test-first work

Tool: OpenCode, openai/gpt-6.2-sol. Request:

```text
1. Write real HTTP RED tests for Executive setup GET/PUT and Applicant slots GET. Cover authorized success, malformed fields, invalid references, typed unconfigured setup, protected slot changes (`409 CONFLICT`), and a confirmed-state fixture for `readOnly` plus `409 CAMPAIGN_LOCKED`. The Applicant response contains only slots for a published campaign, with no interviewer or room availability.
2. Implement reads from `interview_setups`, **`slots`**, and the room/selection and interviewer qualification/availability tables. Implement transactional saves with canonical responses and 15/20/30-minute slots, using T1–T3 when approved. Preserve unchanged referenced rows; reject changes that invalidate application availability or schedule references. Don’t silently migrate existing references.
3. Run the live `03-interview-setup.md` checker from a fresh seed once the routers are registered. Hand the slot IDs and lookup behavior to Thuý and My. Verify the post-confirmation lock again through My’s actual confirmation API during integration.
```

Scope: Capture the baseline and start P07 on `feat/tien-pa4` under the reviewed decisions and the existing test-first workflow.

## 2026-12-06 — Verify P07 and start P09 test-first work

Tool: OpenCode, openai/gpt-6.2-sol. Request:

```text
1. Write RED tests for R4 (shortlisting or editing A01 leaves A02 unchanged), current S4 coverage and protected CV reads. Include positive controls: Executive and owning Applicant can read the correct PDF; another Applicant cannot; an Interviewer can read it only after confirmation and only for their assigned application. Use an isolated confirmed-state fixture as needed.
```

Scope: Verify Tiến’s P07 implementation commit and proceed with P09 under the contract and existing test-first workflow.

## 2026-12-06 — Commit the P09 checkpoint and implement screening and CV reads

Tool: OpenCode, openai/gpt-6.2-sol. Request:

```text
2. Implement the campaign list (including A03), Executive detail and review PATCH with role-specific projections. Support clearing a note with `""`; reject unknown fields and post-confirmation edits. Apply T1/T3 to atomically reconcile only the affected application’s placement and recompute draft diagnostics. Test that A02’s placement is untouched and verify the shared confirmation lock in integration.
3. Authorize before opening a PDF. Resolve the server-generated `cvs.storage_key` under **`UPLOAD_DIR/clubflow`** using the T5 boundary. Serve `application/pdf` with a safe display filename and a generic 404 for unavailable or unauthorized records. Check real PDF bytes and confirm no internal path or private note is exposed. Thuý owns S5 upload rejection and safe storage; jointly verify that a genuine upload can be read through the protected route.
4. Verify the screening list, drawer, bearer-authenticated CV view and safe CSV. Run Tiến’s available review/CV checks; the full `04-applications.md` fresh-seed run also needs Thuý’s submission and own-view endpoints. Record later-state privacy checks still pending rather than counting them as passed.
```

Scope: Implement the reviewed Executive screening and protected-CV routes, preserve the original HTTP assertions, and disclose upload/confirmation dependencies in the verification record.

## 2026-12-06 — Test and implement P12 interviews and results

Tool: OpenCode, openai/gpt-6.2-sol. Request:

```text
Establish the P12 test checkpoint before implementation. Use fixtures that match the current schema and contracts in 06-interviews.md (docs/api/06-interviews.md) and 07-results.md (docs/api/07-results.md). Cover assigned interview reads, assessment timing and retries, independent decisions, and atomic publication.
Implement and verify P12. Consume stored interview IDs and the persisted workflow clock. Create notification rows during publication; Thuý’s Applicant-facing routes will read them. Record fixture-backed results as such.
Defer the handoff until separately requested.
```

Scope: Test and implement P12 using isolated confirmation fixtures; defer the handoff.

Outcome: Committed the four RED tests as `9dc8147` before implementing the six Express routes. The implementation reads stored interviews, uses the persisted workflow clock, and publishes results and notifications in one transaction. All 43 server tests passed, including the unchanged checkpoint tests. This verifies the fixture-backed flow; live confirmation and Applicant-facing reads still require integration.

## 2026-12-07 — Implement My's assigned PA4 work

Tool: ChatGPT (Codex). Request: Deliver My's scheduling and confirmation work, together with the required shared-client session handling and verification. Supply reviewable files, separate checkpoint patches and instructions for the user's manual commits and push.

Scope: R5/R6/R7 scheduling, five Express routes using the existing PostgreSQL foundation, real HTTP tests first, client JWT 401 handling and verification. Preserve the existing contracts, seeds and tests. Use separate test and implementation checkpoints; run npm test and the fresh-seed resource checker, and verify the production preview.


## December 7, 2026 — Continue Thuý's domain work after the published foundation

Tool: Codex. Request: Continue the authorized PA4 domain work described below.

Continue Thuý's remaining PA4 responsibilities using the published shared foundation. This new request authorizes domain work beyond P00–P05: P06 campaign reads, drafts and publication; P08 submissions, protected upload writes and own applications; Thuý's mutation locks, own interview/result projections and notification reads in P11/P12; and coordinated integration, rehearsal and documentation in P13–P15 when their prerequisites are ready.

Preserve My's scheduling/confirmation and shared frontend ownership, and Tiến's setup, review/private notes, CV read, assessment and Executive results ownership. Coordinate shared interfaces rather than introducing duplicate handlers, auth or session systems. Any multipart dependency remains subject to a genuine decision before installation.

Begin with P06 REVIEW, then progress through the prescribed test-first and commit checkpoints. Include successful HTTP controls in refusal tests, preserve the contract/seed and original assertions, and distinguish feature/setup failures from meaningful rule/security evidence. A contract correction requires explicit authorization; missing endpoints alone cannot establish a security RED.

Record only actual new domain requests and checks in polished English. The earlier setup/foundation conversation remains excluded; no future step may be represented as completed history. Preserve PostgreSQL 17, Node 22, offline runtime, npm ci --ignore-scripts, relative /api and the existing client session.

This request does not authorize commits, amendments, pushes, PRs, P16/PA5 work, packaging or submission. The first execution slice prepares the P06 HTTP test checkpoint before implementation; [the checkpoint report](checks/pa4/THUY-P06-CAMPAIGNS-CHECKPOINT.md) records its actual results and remaining dependencies.

### December 7 — Approve the P06 test checkpoint and P08 upload parser

Request: Authorize a focused commit containing only the reviewed campaign HTTP tests and frozen contract oracle, then continue P06 implementation under the existing domain mandate. Approve busboy as the multipart parser for the forthcoming P08 upload work, subject to version review and installation without lifecycle scripts. This approval does not extend to implementation commits, publication, or another member's domain. The recorded approvals cover the focused P06 test commit and the busboy parser choice; they do not themselves authorize broader publication.

Outcome: Test checkpoint e40ab40 precedes the locally verified campaign implementation; [P06 evidence and limits](checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md). Multipart installation and the P08 implementation remain pending their test checkpoint.

P08 preparation: The approved parser choice has been reviewed against its published metadata. Thirteen submission/ownership/cleanup tests and a frozen contract oracle are ready for the next explicit test-commit checkpoint; [review and limitations](checks/pa4/THUY-P08-SUBMISSION-CHECKPOINT.md). The CV interface remains a coordination proposal for Tien, and no P08 implementation or teammate approval is claimed.


## December 7, 2026 - Restore the foundation record and strengthen clarity

Tool: Codex. Request: Complete the foundation documentation described below.

Bring the previously excluded shared-backend foundation into the AI log by recording the complete P00-P05 scope and applicable cross-cutting requirements from the planning documents. Explain how that foundation enabled My and Tien to implement their domains against shared configuration, transactions, authentication, fixtures and test infrastructure. Separate planned obligations, approved choices, verified delivery and remaining limitations. Identify this addition as a retrospective record based on planning, commits and evidence rather than a newly recovered conversation or a contemporaneous implementation log.

Revise conversational or excessively terse requests in the brief and AI log into precise, consistent English. State each request's objective, technical constraints, review criteria and limits of authorization without embellishing its scope. Preserve meaning, chronology and contributor attribution; retain genuine failure evidence and distinguish historic plans from later completion.

This request supersedes the earlier exclusion for the foundation requirements and evidence-based delivery record. It does not require inventing missing setup dialogue, publishing the local personal prompt, assigning teammates new work, changing test results or altering assessment scores. [Planning-to-evidence coverage](checks/pa4/FOUNDATION-PLANNING-COVERAGE.md) records the source boundaries. Existing local removal of the earlier integration-request section is preserved.

Foundation outcome recorded retrospectively: the shared source was published in f0672ff after its four actual test checkpoints. Historical acceptance records 25/25 foundation tests, a clean Node22 installation/test run, and 3/3 live auth examples; those results establish the shared base, not later domain privacy or upload coverage. Later My/Tien/Thuy implementation and integration have their own dated records. This documentation task cites that evidence and does not rerun or newly claim those checks.

## December 7, 2026 - Retain the request records

Remove the separately stored original-request copies and source snapshots. Keep the English requests in this brief and the AI log as the retained request record, preserving their intent, technical scope, authorization boundaries and member attribution. Remove obsolete source links while retaining the foundation retrospective and genuine implementation/test evidence.

## December 7, 2026 - Assess the current PA4 deliverable

Evaluate the integrated local deliverable against the official rubric, assigning a justified score to every criterion rather than carrying forward the zero-valued template. Link claims to actual code, tests, checker/browser evidence and commits. Use focused success-controlled probes where necessary to distinguish real defects from coverage gaps, and disclose documentation/history deviations and unverified marking conditions. Preserve the report's team identification, criterion table and reflections; do not change code, contracts or assertions solely to improve the assessment.

Outcome: the current self-assessment claims 84/100, with explicit deductions for validation/upload-policy defects and incomplete evidence/provenance requirements. This is a team claim, not a lecturer grade; later fixes require new evidence before the score changes.

## December 7, 2026 - Reassess the current working tree

Recalculate the report using the latest UI evidence and the actual pending test state. Distinguish historical passing results from corrected tests that remain RED without implementation, and keep scores tied to evidence rather than document headings. Current result: 81/100, including 10/10 for the expanded UI walkthrough and 4/10 for the present failing test checkpoint. The earlier 84-point assessment remains a dated prior result; no production fix or current full-suite pass is inferred.

## December 7, 2026 - Correct the assessment deficiencies and maximize supported marks

Resolve the demonstrated validation and upload-policy defects, complete the missing UI checks and align the backend evidence with the official rubric. Use real RED/checkpoint/GREEN verification and preserve source, seed, contract and assertion integrity. The user explicitly approves the prepared contract/test checkpoint and verified repair commits. Increase the self-assessment only when the new behavior and original suite pass; retain deductions for genuine historical or documentation gaps.

Outcome: 7539e47 and bb9e09b establish the actual failing checkpoints; 77d9988 implements the verified correction. Final clean suite 84/84, live contract examples 118/118 and built-client browser checks 41/41. Current self-assessment is 93/100; missing original-request/pre-task history is not reconstructed to claim the remaining points. [Acceptance](checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md) records source scope, commands, results and environmental limits.
