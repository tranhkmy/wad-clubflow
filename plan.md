# PA5 task allocation and repository transition

Prepared December 7, 2026 (Asia/Saigon). Status: Thuy preparation implemented and verified as an uncommitted PA5 candidate; Tien audit and My final review remain pending. Assignments are not completed merely because they are listed.

## 1. Request, sources and boundaries

The user requested a three-member PA5 allocation based on existing responsibilities and repository preparation with necessary archiving. The [official PA5 rubric](docs/assignment/PA5-rubric-harness-and-ai-dossier.pdf) defines assessment requirements; the [ClubFlow brief](docs/assignment/ClubFlow-final-project-brief.pdf) defines the product. Assignment instructions are requirements to plan against, not permission to publish, submit, contact teammates, invent their agreement or execute every future task.

This task authorizes this plan, archival snapshots and navigation/log updates. It does not authorize package installation, gate implementation, commits/amends, remote pushes/PRs, a final tag, ZIP creation or submission. Request the corresponding authorization when needed. Do not treat historical PA4 commit approval as unlimited PA5 approval.

Publication update: the user subsequently authorized committing the reviewed preparation documentation and pushing the existing plan-for-PA5 branch to origin. The planning-only implementation/release boundaries above remain applicable beyond this branch publication.

Due: Monday December 7, 2026, 22:00 Asia/Saigon. PA6 update (December 15): Tuesday December 29, online; the demonstrated commit may include post-PA5 improvements and must be pushed before the slot. Prioritize the sequence below; it does not invent elapsed work or member availability.

## 2. Starting state and scoring priorities

- Preserve the integrated Express/PostgreSQL backend, React client, retained client/dist, current contracts and real team authorship. Main was pulled before preparation: origin/main fast-forwarded from 3abe167 to 92e698a on the existing feat-thuy-campaign-applicant branch. The autostash conflict was resolved without a commit; both original log/assessment versions are preserved under archive/pa4/pull-preservation/, with main's assessment active and both log additions retained. Current run guides: [BACKEND](BACKEND.md), [FRONTEND](FRONTEND.md).
- Current tracked scripts: client dev/build/preview; server start/test/seed. No tracked formatter, linter or Actions workflow was found in the preparation inventory. Verify local/untracked configuration and remote Actions history before concluding what exists.
- HARNESS.md and the two required PA5 evidence artifacts were not present in the preparation inventory. Do not create empty PASS files or substitute PA4 outputs for a final-commit replay.
- Root AI-LOG contains restored PA2/PA3 entries and PA4 records, including explicitly retrospective additions. Compare with actual prior submissions when available; repository snapshots alone do not prove what was submitted.
- The active root self-assessment is main's PA4 94/100 claim. The pre-pull local 96/100 draft is preserved separately, with its provenance, under archive/pa4/pull-preservation/. Neither is a PA5 score or a lecturer grade. Reconcile differences through evidence; do not silently select the higher number.
- Existing PA4 evidence includes genuine RED/GREEN records and also failed/static/historical runs. Classify each before citing it.
- The working tree already contained edits to AGENTS, AI-LOG, BACKEND, brief and self-assessment plus two untracked PA4 review JSON files. Preserve them; do not attribute them to this planning task.

| Criterion | Max | Priority and required proof |
|---|---:|---|
| Rules file and how it changed | 15 | Current short rules, accurate commands, full change timeline; at least two lines traced to incidents/log entries for the highest band |
| Gates that run and can fail | 25 | Formatter check, lint and tests; identical local/CI commands; genuine failure evidence for every gate; multi-milestone Actions history with red-to-green |
| Self-review | 25 | At least three exact incidents across at least two milestones, including one automated detection; inspect every fix commit |
| Whole-project AI-LOG | 20 | Preserve prior entry meaning; all members/milestones, concrete Changed/Rejected, dated corrections and honest retrospective labels |
| Human gates | 10 | Actual actor, action, rationale and repository record; at least one genuinely nondelegated task |
| Harness commit history | 5 | Genuine historical changes and real authors; keep new harness parts separately reviewable when commits are authorized |

These are acceptance targets, not promised marks. New gates can improve today's build but cannot create earlier CI runs, incidents or semester-long history. Do not backdate, rebuild history, loosen checks, or invent a retrospective human decision to reach a band.

## 3. Member allocation

Revised December 7, 2026 at the user's request: My works last as the final reviewer. No gate setup, incident research, draft writing or preliminary verification waits for My. Thuy and Tien prepare independent work packages, combine their outputs and hand over one complete review candidate. My may review existing material independently before handoff, but early availability is optional.

This is the user-requested PA5 allocation, not confirmation from the named teammates. Existing ClubFlow feature authorship and domain ownership remain as recorded in BACKEND and the [team allocation](archive/pa3/docs/planning/TEAM-WORK.md). Assigning PA5 client gate preparation to Thuy does not reassign My's auth/API/router or scheduling handlers.

| Member | Existing responsibility retained | PA5 lead work | Handoff / dependency |
|---|---|---|---|
| Trần Hoàng Khánh My - 24127086 | Shared client auth/API/router; scheduling and confirmation | Final independent fresh-copy replay, built-client/browser verification, dossier/score review and final release-readiness decision | Starts final work after the complete Thuy/Tien handoff; no preparation task requires My's prior output or review |
| Nguyễn Trần Phương Thuý - 24127248 | Shared Express/config/JWT/DB/seed/tests/integration; campaigns, submissions, own views/notifications | All client/server gate proposals and configuration; root CI; rules timeline; run guide; HARNESS/log/assessment assembly; candidate build and pre-handoff smoke checks | Works alongside Tien; integrates his evidence at handoff; sends one reproducible candidate to My |
| Nguyễn Hoàng Tiến - 24127308 | Interview setup, screening/private notes/CV reads, assessments and Executive publication | Historical incident research across PA2/PA3/PA4, human-gate evidence, test/assertion and secret-history audits, commit-reference validation and preliminary scoring review | Starts from current Git/evidence without waiting for My or Thuy's completed dossier; sends a standalone evidence packet to Thuy |

### My: final work package

1. Before handoff, optional independent work is limited to reading current rules/rubric and reviewing existing scheduling/client evidence. These activities must not become prerequisites for Thuy or Tien.
2. After the complete handoff in section 5, follow HARNESS instructions in a fresh copy without relying on the authors' local setup. Replay every formatter/lint/test command, check local/CI parity and record actual output, exit codes, versions and source commit for checks/gates-final.txt.
3. Verify the candidate client/dist against source and the real Express API. Replay the required built-client checks, including C1-C11, role/ownership and expired-session cases, private CVs, server reasons and restart persistence. Rebuild when necessary and report the exact source tested.
4. Review the seven HARNESS sections, incident evidence, rules timeline, actual Actions capture, whole-project log and six-criterion assessment. Confirm personal attribution and any genuine human-only work from actual records; do not invent it for the dossier.
5. Return a specific issue list to the relevant preparation owner. Thuy fixes gate/CI/dossier integration issues; Tien fixes evidence/audit issues. Repeat affected checks after fixes, then make the final readiness recommendation.
6. Coordinate the final tag, exact-tag replay, package verification and submission checklist only after the corresponding authorization. My is the proposed final operator, not an automatically authorized submitter.

Deliverable: independent replay/browser records, final review findings, evidence-backed score recommendation and release-readiness checklist. This review is the final stage; no earlier preparation task waits for My.

### Thuy: preparation and integration work package

1. Own client and server formatter/linter proposals, commands, configuration and necessary gate-related fixes. Record dependency choices before installation; preserve React/BrowserRouter/plain CSS, existing tests and npm ci --ignore-scripts/offline compatibility. Coordinate unavoidable product changes through existing ownership; do not duplicate or silently rewrite My's shared handlers.
2. Once implementation is authorized, implement the gates and CI with the same commands on every push and explicit disposable PostgreSQL17 setup. Preserve node:test/assert/fetch, all original assertions and meaningful failing exit codes. No continue-on-error, swallowed failure, skip or misleading setup failure.
3. Capture honest per-gate RED/GREEN. If demonstrating deliberate failure in an isolated copy, label it as a PA5 demonstration and keep it distinct from historical assistant incidents and earlier Actions runs.
4. Build the complete rules timeline and setup guide from actual Git/config. Document Node, database, environment variables, seed/test isolation and exact client/server commands without real credentials.
5. Draft all seven HARNESS sections using verified existing records and integrate Tien's evidence packet when available. Assemble the whole-project AI-log and preliminary six-criterion assessment; mark unconfirmed actor/history claims as unresolved instead of waiting for My or inventing them.
6. Build the candidate client/dist and run preliminary gates, backend startup and basic browser smoke checks before handing over. Preserve exact source/output/version references, archive integrity and limitations.
7. Resolve technical/dossier inconsistencies with Tien and send the complete handoff in section 5 to My. Keep preparation moving without requiring My's early approval. Fix issues returned by My, with relevant verification.

Deliverable: one runnable candidate, gate/CI configuration and evidence, build, complete dossier draft, timeline, preliminary assessment, source/environment details and explicit remaining gaps. Final review belongs to My.

### Tien: independent evidence and audit work package

1. Start immediately from current Git, PA2/PA3 archives and PA4 artifacts. Research at least three exact assistant incidents across at least two milestones, including automated detection; verify each detector, fix commit, rule/log trace and limitation. Do not wait for My to supply the earlier client/scheduling incident.
2. Cover the earlier client/UI/scheduling records as well as owned screening/private-CV/assessment/publication records. Missing historical evidence is a documented gap, not a reason to invent an incident or block preparation on My.
3. Independently compare original tests and gate history: no removed assertions, skip/only/todo, unexplained suppressions or masked CI failures. Distinguish authorized S5 requirement corrections from weakening checks to pass. Review newly available gate diffs without making initial research depend on them.
4. Audit real secret history without printing values. Distinguish real-service secrets from local demo fixtures; escalate any actual rotation/revocation to its owner and record the outcome without rewriting history.
5. Prepare human-gate records for database resets, remote actions, confirmation, publication and CV handling from actual actor/approval evidence. Include genuinely nondelegated work only when supported; unknown details remain explicitly unverified for final review.
6. Produce a standalone packet of incident records, relevant commit IDs, exact rule lines, log entries, assertion/security findings, provisional deductions and missing evidence. Send it to Thuy, then review the integrated dossier's references and scoring before the final handoff.

Deliverable: cross-milestone incident/evidence packet and independent audit review. Tien can begin without My or a finished HARNESS; final integration uses Thuy's draft once available.

## 4. Shared files and collision rules

Thuy integrates HARNESS.md, plan.md, AGENTS.md, AI-LOG.md, root assessment, client/server gate configuration and CI during preparation. Tien collects evidence and supplies reviewed patches/findings without overwriting those shared files. My reviews the frozen candidate last and owns final replay/release-readiness records. Preserve original product domain ownership and genuine authorship.

Each member records their own Tool / Request / Changed / Rejected / Checks and actual Git identity. Missing personal confirmations stay explicit until supported; Thuy/Tien may prepare from existing repository records without pretending to speak for My. For shared edits, hand over a patch or section text and retain uncommitted teammate work. Do not message teammates automatically from this plan.

| HARNESS section | Preparation owner | Pre-handoff review | My's final review |
|---|---|---|---|
| 1. Team | Thuy from existing ownership records | Tien checks attribution; label unknowns | Confirm attribution |
| 2. The gates | Thuy, both client and server | Tien audits assertions, diffs and red references | Replay commands and check CI parity |
| 3. How to run them | Thuy | Tien follows documented disposable setup | Follow in a fresh copy |
| 4. Rules file timeline | Thuy | Tien checks historical lines/commits | Verify traceability and current commands |
| 5. Self-review | Tien evidence packet; Thuy integrates | Tien validates exact fix commits, two milestones and automated detection | Challenge claims and gaps |
| 6. Human gates | Tien evidence packet; Thuy integrates | Check actual actor/action/log records; mark unknowns | Confirm personal claims and real boundaries |
| 7. What we would change | Thuy drafts from documented findings | Tien checks rationale | Review final paragraph without invented consensus |

## 5. Execution order and exit checkpoints

Preparation dependency: Thuy's gate/dossier work and Tien's historical research/audit run alongside each other. Their outputs meet at one handoff. My performs final replay and review afterwards. No implementation or documentation preparation is blocked on an early My task.

| Step | Owner / dependency | Concrete exit evidence |
|---|---|---|
| A. Preserve starting state | Thuy; preparation already recorded | Byte-verified snapshots/manifest; active contracts, build, evidence and log retained |
| B1. Gates, setup and timeline preparation | Thuy; starts from current repository | Gate inventory/proposals, actual commands, rules timeline, setup and draft dossier; execution/dependency approval before implementation |
| B2. Historical evidence and audit | Tien; starts independently of B1 and My | Incident/evidence packet, at least two milestones where supported, actor records, original-test/secret audit and missing evidence |
| C. Integrate and prepare review candidate | Thuy + Tien after B1/B2 | Candidate gate results/build; seven-section HARNESS; incident/commit audit; preliminary six-row assessment and unresolved items |
| D. Final fresh-copy and browser review | My after complete C handoff | Actual gate outputs/exit codes, source/version record, built-client checks, CI parity and written findings |
| E. Fix findings and finalize assessment | Thuy technical/dossier; Tien evidence; My rechecks affected items | Corrected candidate; verified evidence; six scored rows with no unsupported claims; final readiness recommendation |
| F. Final tag/package/submission | My as proposed final operator, after E and corresponding authorization | Approved final tag; exact-tag replay; verified ZIP retaining .git; actual submitter/time |

The complete handoff to My must contain:

- Exact candidate commit when authorized, plus a list of any uncommitted changes; never call a dirty tree a frozen commit.
- Working client/server gate commands/configuration, lockfiles, real failure/success records, CI workflow/Actions URL and honest history limitations.
- Disposable database and environment setup, current run guides and a matching client/dist build.
- Complete seven-section HARNESS draft, cross-milestone incident packet, rules timeline and whole-project AI-log.
- Preliminary PA5 self-assessment with evidence for every claim, audit findings and an explicit unresolved-items list.
- Results of Thuy/Tien's pre-handoff checks so My performs final independent verification rather than initial setup or evidence collection.

If My is unavailable, Thuy and Tien continue through the complete handoff; they do not invent her review or proceed past a required final decision. If her review returns issues, preparation owners resolve them and My rechecks the affected items. The rubric still requires real contributions/log entries; this sequencing does not fabricate them.

Run independent preparation concurrently when members are available; serialize shared-file integration and release steps. This plan does not instruct the assistant to spawn agents.

## 6. Evidence formats and historical limits

For each incident, collect: ID; milestone; affected feature; assistant-produced defect; detecting command/browser width/diff review; exact RED artifact or run; allowed control where relevant; fix commit; rule-change commit and exact line (or why no rule was needed); AI-log entry; verifier; unresolved limits.

Existing PA4 leads to investigate, not new verified incidents from this task:
- Generated private CV key resolution: checkpoint 5d3caf0, implementation 9921838, checks/pa4/thuy-integration-red.txt.
- Schedule conflict response value: e248eb5, implementation 9921838, checks/pa4/thuy-schedule-value-red.txt.
- NUL inputs / byte-valid PDFs: 7539e47 and bb9e09b, implementation 77d9988, checks/pa4/thuy-remediation-red.txt and thuy-nul-ids-red.txt.

All leads above belong to PA4. Find and verify a PA2/PA3 incident, or report the resulting rubric limitation. Three PA4 stories alone do not meet the highest cross-milestone band. Existing local test failures do not establish that CI caught them.

Every gate row needs what/tool/command/location/introducing commit/red run or commit. Historical evidence must be real. Explicitly label deliberate isolated failure demonstrations and new local failures; neither supplies missing earlier Actions history.

No type-checker migration is required. A pre-commit hook is optional. Preserve existing tests and use meaningful gate verification rather than tests that merely mirror formatting configuration.

## 7. Archive and active-file policy

See [archive manifest](archive/pa4/README.md) and [snapshot hashes](archive/pa4/snapshot-manifest.json).

This task archives byte-preserved copies, not moves, of the current PA4 root documents. They are working-tree snapshots, including existing uncommitted edits, not proof of a submitted PA4 build. The original root files remain usable; no historical evidence paths are broken. Snapshot links retain their original text and are interpreted relative to the original root path listed in the manifest.

| Keep active / in final repository | Reason |
|---|---|
| .git; AGENTS.md; whole-project AI-LOG.md | Required harness history and current instructions; never archive the only active log |
| client/ including dist; server/ including schema/seed/tests/lockfiles | Final runnable build and reproducibility |
| docs/api/; BACKEND.md; FRONTEND.md; brief.md | Live contract, setup, accounts and task provenance |
| checks/pa4/ and its review JSON files | Cited incident/acceptance evidence, including limitations; do not relabel as PA5 final output |
| contract-check.mjs and its README | Original checker stays unmodified |
| docs/assignment/ and existing PA2/PA3 archives | Authoritative sources and historic records |
| docs/planning/ and docs/handoffs/pa4/ | Existing links and ownership records; historical instructions are context |
| formatter/linter/test config, workflow and optional hook once implemented | Required runnable gates, not screenshots alone |

Do not blanket-copy ignored files or the entire repository into an archive. The excluded personal foundation prompt remains local. Never archive .env, marking.env, uploaded CVs, real credentials, dependencies or temporary caches.

Root SELF_ASSESSMENT_REPORT.md remains the preserved PA4 working document during this preparation. During steps C/E, replace its active content with an English PA5 assessment only after retaining the snapshot, keeping submitted-by lines and reflection structure. Do not carry either PA4 score into PA5 or use an unscored draft as a ZIP total.

## 8. Required PA5 delivery and final verification

Pending deliverables (none marked complete by this plan):
- HARNESS.md in English, with all seven required sections and inspectable commit/run references.
- Root AI-LOG.md in English covering PA2 through PA5, preserving old entry meaning; new dated corrections rather than silent historical edits.
- Root SELF_ASSESSMENT_REPORT.md in English with PA5's six rows (15/25/25/20/10/5), evidence, total and short not-managed reflection.
- Formatter/linter/test configuration and .github/workflows using the same documented commands on every push.
- checks/gates-final.txt with command lines, environment versions, source commit, actual outputs and exit codes from a fresh checkout of the final source.
- checks/ci-runs.png showing this repository's actual Actions page across multiple milestones, including red followed by green; disclose unavailable history.
- Complete final build, .git and safe .env.example files; no node_modules, .env variants, marking.env, uploads, excluded personal prompt, temporary files or real secrets in the ZIP.

Release sequence once authorized: freeze source/config and dossier claims; run fresh-copy gates; add the genuine captured evidence in a documentation-only commit; tag the approved submission commit final; replay all documented gates on a fresh checkout of that exact tag and verify captured output still represents it. If source/config changes or meaningful output differs, update evidence before retagging with explicit approval. Do not fabricate the final hash inside its own committed file or repeatedly amend history to chase it.

Check no existing final tag is overwritten implicitly. Verify both front/backend start and the retained dist corresponds to source. Keep disposable test/demo DBs separate and never seed a teammate's DB.

ZIP name: 24127086-24127248-24127308_<PA5-assessed-total>.zip. ZIP the folder itself including hidden .git; GitHub Download ZIP and git archive omit required history. Verify an extracted copy, not just the archive listing. One actual member submits through their student account and records the real time. Under 2 hours late: -20%; 2-24 hours: -50%; after 24 hours: not accepted. PA6 update (December 15): the demo may use a later improved commit pushed before the slot; the PA5 package remains historical evidence.

## 9. Review of this preparation

Completed here: allocation, preservation policy, PA4 root snapshots with hashes, PA5 source PDF copy and navigation/log updates. The user-requested main pull and documentation-conflict preservation were also completed. No dependencies installed, gate configuration implemented, tests rerun, Actions inspected, CI screenshot created, dossier incidents newly verified, PA5 score claimed, commit/tag made, ZIP created or submission performed.

## 10. Thuy execution update - December 7, 2026

The user subsequently requested executing Thuy's work package and recording all her plan instructions in AI-LOG.md and brief.md. This authorizes her gate tooling/configuration, CI, candidate verification and dossier work beyond the earlier planning-only boundary. It does not authorize new commits/amends/pushes/PRs, final tagging, packaging or submission.

Thuy preparation delivered: locked formatter/linter tools, root commands and PostgreSQL17 push workflow; isolated per-gate RED/GREEN; full Git-backed rules timeline and concise current rules with detailed PA4 constraints retained; seven-section HARNESS draft; complete instruction records in both requested files; preliminary six-row PA5 assessment; retained candidate build and verification. All 84 original tests and 41 real-browser checks pass on the candidate. Exact evidence and remaining work: [Thuy handoff](checks/pa5/THUY-HANDOFF.md).

Step B1 is complete locally; Thuy's part of C is prepared for Tien integration, not independently audited/frozen. Step B2 (Tien's packet, cross-milestone incident research, original-test/secret-history audit and actor evidence) remains pending. Three existing PA4 incidents are draft integrations, not a substitute for his work. Steps D/E await actual peer review/findings; Thuy will fix returned issues when provided. Steps F and exact-final evidence remain unauthorised/pending. Public Actions inventory has zero runs; configured workflow is not an executed CI result. No final screenshot/output file is fabricated.


Publication authorization update - December 7, 2026: the user explicitly requested committing Thuy's PA5 package with message `feat: add thuy part for pa5` and pushing it to the new `pa5-thuy` branch on origin. This supersedes the earlier no-new-commit/push boundary for this package only. Prior uncommitted-candidate descriptions and source manifests record the pre-publication verification state; they are not final-tag replay evidence. This authorizes no main push, PR, final tag, packaging or submission, and does not supply Tien's audit, My's final review or an Actions result.


## 11. Current dossier correction - December 7, 2026

After pulling main at 01324b6, the user requested evidence-backed improvements toward 91 points. This local correction updates active rules/status, citation/human-gate completeness, redacted history review and value-free configuration examples, and adds a verified formatter-owned LF policy after a real Windows fresh-clone failure. It preserves original tests, product source/dist, historical artifacts and teammate attribution. The source replay and scoring rationale are in HARNESS and checks/pa5/score91-review.json. Tien/My records now exist; this correction does not pretend they reviewed the new local edits. The latest report is a 91-point claim, not a guaranteed or submitted score. New commit/push/PR, final tag, package inspection and submission remain separately authorized steps.
