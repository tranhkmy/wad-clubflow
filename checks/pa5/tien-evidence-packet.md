# PA5 evidence handoff — Nguyễn Hoàng Tiến (24127308)

**Prepared 2026-12-07, Asia/Saigon.** Audited `feat/tien-pa5` at `1ca7cb83c8afb5c4f32654b719da771e05f7c9e2`; protected baseline `92e698aea81b1be5b9bc7de77dd99a3c0e9e10a7`. Client (including dist), server, contracts, mock and supplied checker match the protected baseline. Preparation changes are uncommitted. No integrated PA5 candidate was available. This is Tiến’s input to Thuý, not a final score or a final replay record.

## HARNESS §5 — self-review draft

| Incident | Assistant output and actual detection | Fix, rule, and limits |
|---|---|---|
| **PA2: campaign’s sample-applications CTA retained the old filename** | The [campaign AI log](../../archive/pa2/checks/campaign-ai-log.md) and `de677ab:index.html` trace the assistant-built campaign page. The CTA still linked to `review.html` after integration made `applications.html` the actual page. The user flagged `review.html` in the [Nov 9 integration corrections entry](../../AI-LOG.md#integration-corrections---november-9-2026); the [integration review](../../archive/pa2/checks/integration-review.md) names the CTA and records the post-fix browser relative-link check. | `520e5cd` changes the CTA to `applications.html`, removes stale pending-integration text and updates the relative-anchor instruction in `520e5cd:AGENTS.md:26`. This was user detection and browser retest, not an automated historical RED. `77cce5a` fixes the separate sidebar links and is not the fix cited here. |
| **PA4: conflict detail appeared in the wrong response field** | The [Dec 7 scheduling and integration entries](../../AI-LOG.md) trace the assistant’s schedule implementation and integration. The default checker recorded a value note; the new HTTP regression at `e248eb5` then [failed on the exact value](../pa4/thuy-schedule-value-red.txt): the assignment’s `reason` contained an explanation instead of `null`. The detailed reason belonged to `conflicts`. | `9921838` changes `server/src/features/scheduling/model.mjs` to preserve `reason: null` on conflict rows. The regression file is unchanged from `e248eb5`; the historical passing suite is linked in the [merged acceptance record](../pa4/THUY-MERGED-ACCEPTANCE.md). No new rule needed: the contract already separated conflict and assignment fields. The automated failure was local; the default checker note itself did not fail CI. |
| **PA4: assistant implementation refused valid PDF bytes based on upload metadata** | The [assessment probes and remediation record](../pa4/THUY-REMEDIATION-ACCEPTANCE.md) show an allowed normal-name control and refusals of valid PDF bytes with other names or declared types. The [automated RED](../pa4/thuy-remediation-red.txt) recorded three PDF failures and two separate JSON-validation failures. The [Dec 7 assessment and remediation entries](../../AI-LOG.md) identify the assistant work and user approval. | `7539e47` records the actual PA4 requirement correction and new tests; `77d9988` removes filename/MIME rejection from `server/src/features/applications/multipart.mjs` while preserving signature and size checks. [GREEN](../pa4/thuy-remediation-green.txt) is historical. `3abe167:AGENTS.md` records the authorized exception; the standing rule from `f0672ff:AGENTS.md:48` already required authorization and a record for genuine requirement corrections. No new prohibition was needed. |

This supports three records across PA2 and PA4 with an automated detector. The PA3 mock lead stays out: `b1c99a3` changes several response paths; the [PA3 log](../../archive/pa3/AI-LOG.md) mentions 87/88 and the [final report](../../archive/pa3/checks/FULL-CHECK.md) gives 88/88, but this audit did not bind the exact failed example to one repair. P07/P09/P12 initial REDs were missing-feature checkpoints and are not assistant defects.

## Rules timeline, authorship, and log cross-check

Thuý can use these pointers for the exact-line timeline. The reason is not assumed when the only evidence is a contemporaneous diff or commit message.

| Date | Commit | Change reviewed / rationale source |
|---|---|---|
| Nov 8 | `ce08a64` | Initial PA2 static/relative-link and verification rules; repository setup. |
| Nov 9 | `df4eba6` | Campaign and team-integration rules; campaign prompt/log record. |
| Nov 9 | `c64bff4` | Screen 2 filename convention edited alongside Tiến’s PA2 Screen 2 log. |
| Nov 9 | `520e5cd` | Relative-link targets and integration state updated; trace the exact navigation line to the PA2 CTA incident above. |
| Nov 28 | `a3307b5` | Replaced static-only rules with React/API/mock work order for PA3; milestone transition. |
| Nov 29 | `f1f9173` | Added member onboarding and shared-file boundaries. `f1f9173:AGENTS.md:26` says “Do not overwrite another owner's work or introduce a second auth/session system to bypass missing shared infrastructure.” Trace to the Nov 29 AI-log entry “Common instructions for teammates' agents,” which records the user request. |
| Nov 29 | `4721057` | Replaced the missing-handoff note with links to the new My/Tiến resource drafts; PA3 draft-contract log entry. |
| Dec 6 | `4514d83` | Required exact dated `## Changes` entries including prerequisites (`AGENTS.md:63` at that commit); diff and commit message support the change, no separate precipitating incident verified. |
| Dec 6 | `f0672ff` | PA4 backend stack/never-list/test-first rewrite, including the no-test-weakening rule; see the explicitly retrospective foundation entry. |
| Dec 7 | `5eeac4d` | Allowed P06/P08 continuation and clarified the prior logging exclusion; companion domain-continuation entry. |
| Dec 7 | `7ba52be` | Recorded local integration authorization and approved multipart dependency; companion merge/completion entry. |
| Dec 7 | `3abe167` | Recorded the authorized S5 contract/test correction and provenance policy; remediation and request-retention entries. |
| Dec 7 | `0fc8c56` | Added PA5 scope, narrow branch-publication authorization, and whole-project log restoration rules; PA5 planning/publication entries. |

The current rules file still contains lengthy PA4 context. For Criterion 1, Thuý should make the active commands match the integrated HARNESS and keep the active rules short while leaving this history inspectable.

Attribution cross-check: [BACKEND](../../BACKEND.md) and the [PA3 team table](../../archive/pa3/docs/planning/TEAM-WORK.md) agree on My (24127086; shared frontend and scheduling), Thuý (24127248; campaign/applicant slice, later shared backend/integration), and Tiến (24127308; setup, screening/CV, assessments and Executive results). Spot-check the attribution and Changed/Rejected records against `c64bff4`/`e33c518` (PA2 Screen 2), `af3c81a` (PA3 routes/screens) and `9dc8147`/`1e72bfb` (PA4 tests and implementation). The P12 record correctly limits fixture-based evidence; it does not claim live confirmation or full applicant read verification.

The local `_94.zip` contains a root log matching the preserved `92e698a` log after CRLF normalization (SHA-256 `03a5a7a…`). Its embedded PA2/PA3 logs match the corresponding repository archives after the same normalization. `git diff 92e698a 1ca7cb8 -- AI-LOG.md` shows 54 insertions, zero deletions. The ZIP’s actual submission receipt and separate PA2/PA3 submitted ZIPs were unavailable; embedded archives cannot establish what was turned in for those milestones.

## Test and gate audit

| Range / check | Result |
|---|---|
| `fffaf7a..f0672ff`, `e40ab40..5eeac4d`, `05e6ea4..2a35454` | No test-file changes in the checked ranges (foundation, P06, scheduling). Earlier `ee2709e..f0672ff` only adds later foundation test files. |
| `685bcdc..b351b78`, `af5f9f5..2f16c2e`, `9dc8147..1e72bfb` | No `server/test` changes from Tiến’s P07/P09/P12 checkpoints to implementations. |
| `5d3caf0..9921838`, `e248eb5..9921838` | First range adds the later schedule-value regression only; second range has no test-file changes. |
| `6c15a20..7539e47^`, `7539e47^..7539e47`, `7539e47..77d9988` | First range leaves `applications.test.mjs` unchanged. The checkpoint replaces three metadata-refusal expectations with three positive cases checking generated storage key, stored and served bytes, authorization boundary and stable existing records. Other S5 byte/size/cleanup assertions remain. After the checkpoint only `nul-resource-ids.test.mjs` is added; that test is unchanged across `bb9e09b..77d9988`. |
| `77d9988..1ca7cb8` | No test or test-helper changes. Marker scan of tracked server/client source and tests found no focused/skipped/todo test calls or lint/CI suppression markers in the selected paths. This complements the diff review. |

`server/package.json` runs the built-in test runner with optional `.env`/`.env.test` and `--test-concurrency=1`. The historical [84/84 run](../pa4/thuy-remediation-clean-tests.txt) and the incident REDs establish historical execution and meaningful failure. The current static checker was run and passed 27 endpoints/118 pairs. The HTTP suite was not rerun by Tiến in this documentation audit.

On December 7, `gh api repos/tranhkmy/wad-clubflow/actions/runs` returned `total_count: 0` for the visible repository runs, and `git log --all -- .github/workflows` returned no local history. No candidate formatter/linter/workflow was found. Recheck [Actions](https://github.com/tranhkmy/wad-clubflow/actions) after gates are published; a new PA5 red-to-green sequence will not establish earlier-milestone Actions history. Thuý must supply the exact local/CI commands, inventory, and genuine per-gate failure evidence; My owns final replay and release checks.

## Redacted secrets and HARNESS §6 — human gates draft

The existing scanner would overwrite a PA4 audit JSON and contains a fixed historical date. For this December 7 check, executed its scan logic in memory with the file-write line omitted. It covered 112 reachable commits, 835 selected history objects and 495 nonignored working files. No tracked private environment path was found. The two output hits were historical/working-tree views of the same `server/test/foundation.test.mjs` fixture assignment, where a loop sets configuration to exercise missing/blank input; no real service credential was confirmed. Pattern checks do not prove the absence of all secret formats; ignored local files and final ZIP contents were not audited by this scan. `server/.env.example` names all five fields used by `server/src/config/env.mjs`: `DATABASE_URL`, `JWT_SECRET`, `PORT`, `APP_TODAY`, `UPLOAD_DIR`. The DB URL uses placeholders and the JWT secret is blank; the rest are nonsecret local defaults. The rubric’s top band says list variables without values; Thuý should reconcile the local defaults with the final template and put working demo defaults in the run guide if needed.

| Gate | Observed evidence and proposed PA5 handling |
|---|---|
| Database reset/migration | [BACKEND](../../BACKEND.md) and [P04 seed checkpoint](../pa4/THUY-P04-SEED-CHECKPOINT.md) document explicit disposable reseeds and migrations, distinct from normal startup. No human operator for a shared database was established. Require the operator to confirm target and scope before any irreversible reset or shared migration. |
| Merge/push to shared repository | GitHub’s PR API reports [#18](https://github.com/tranhkmy/wad-clubflow/pull/18) and [#19](https://github.com/tranhkmy/wad-clubflow/pull/19) were merged by account `jsapalebluedot`; the merge SHAs are `47aff6c` and `1ca7cb8`. This identifies the account, not the person at the keyboard or whether a tool performed the click. The PA5 branch-publication entry records the limited user approval, not blanket release approval. |
| Schedule confirmation | The [scheduling evidence](../pa4/MY-P10-P11-GREEN.md) supports the read-only transition in a controlled workflow. No separately recorded human confirmation of a live schedule was found. Keep confirmation with the responsible Executive after checking assignments and blockers. |
| Result publication | [Tiến’s P12 evidence](../pa4/TIEN-P12-GREEN.md) and the [integrated remediation record](../pa4/THUY-REMEDIATION-ACCEPTANCE.md) support transactional publication and test coverage. They do not name a human who published real results. Keep the actual release decision with the responsible Executive. |
| Real CV handling | Existing evidence uses synthetic PDFs and controlled storage. No real-student CV upload or operator was found in the reviewed evidence. Keep real CV handling outside the assistant, logs, screenshots, and seed. |

No verified nondelegated action with a matching `Tool: none` or qualifying `Rejected` entry is claimed yet. The PA4 scheduling log records that the user would make the Git commits and subsequent commits exist under My’s contributor identity, but that does not establish who invoked Git. Before claiming the top band, obtain first-person confirmation of an actual retained task, its reason, and its evidence; log it honestly once performed.

## Six-row provisional assessment for Thuý

These are band recommendations on available evidence; do not sum them or reuse the PA4 score. Reassess against the frozen candidate.

| Criterion | Max | Provisional evidence and deduction |
|---|---:|---|
| Rules and timeline | 15 | **8–12 working band.** Real changes and two traceable examples above; confirm a short active rules file and command parity before 13–15. |
| Gates that run and can fail | 25 | **7–14 working band.** Historical server test evidence only; formatter/linter/final replay and CI evidence await the candidate. Do not claim multi-milestone CI. |
| Self-review | 25 | **22–25 eligible on content** if Thuý retains all three complete records and My confirms cites. Two milestones and automated detection are supported; PA3 alternative is unverified. |
| Whole-project AI log | 20 | **11–17 working band.** Dated actual entries/restoration and sample claims are supported; exact prior submission comparison, chronology normalization and missing contemporaneous material remain limitations. |
| Human gates | 10 | **5–8 working band.** Policies and several operations are evidenced; the individual operator/nondelegated-work record and final packaging check remain open. |
| Harness commit history | 5 | **2–4 working band.** Real history and contributors, but e.g. `f0672ff` mixes rules and foundation implementation. Preserve `.git`; do not backfill or rewrite history to claim 5. |

**Handoff:** Thuý can copy §§5–6 drafts and the references, reconcile the open items above, and send a frozen dossier/gate candidate with its commit and exact check outputs. Tiến then checks the candidate refs, gate diffs, invocation parity and preliminary scoring before My’s independent final review. The added PA5 entries in [AI-LOG.md](../../AI-LOG.md) supply Tiến’s task record. No direct teammate delivery or sign-off is inferred from this local packet.

## Post-merge review addendum — 2026-12-07

Reviewed the merged candidate at `5ecfaaa`. The earlier zero-run and candidate-availability findings above describe the original audit. The [updated Actions inventory](actions-post-merge.md) records three green PA5 runs and successful formatter, lint, test and build steps at the merge. The root gate commands match [HARNESS](../../HARNESS.md#3-how-to-run-them) and CI. The workflow triggers on push and pull request and contains no failure override. `git diff 1ca7cb8 5ecfaaa -- server/test docs/api mock contract-check.mjs` is empty. The [combined assessment](../../SELF_ASSESSMENT_REPORT.md) awards five more Self-review points for the integrated PA2 case. The redacted scan above predates the merge; the final package scan and My’s independent replay remain open.
