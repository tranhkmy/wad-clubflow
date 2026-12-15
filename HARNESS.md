# ClubFlow harness and AI dossier - PA5

Combined review candidate, December 7, 2026. Thuý's package was committed as `7da6f28` and merged into main at `5ecfaaa`. This dossier integrates [Tiến's evidence audit](checks/pa5/tien-evidence-packet.md); My's independent source replay is recorded below; My subsequently ran the clean committed-source gates on her Mac; the final tag replay remains pending. See the [plan](plan.md) and [pre-publication candidate evidence](checks/pa5/THUY-HANDOFF.md).

## 1. Team

| Member | Student ID | Responsibility |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Scheduling/confirmation and shared frontend auth/API/router |
| Nguyễn Trần Phương Thuý | 24127248 | Shared backend/schema/auth/test and integration lead; campaigns, submission, own views and notifications |
| Nguyễn Hoàng Tiến | 24127308 | Setup, screening/private notes/CV reads, assessments and Executive results/publication |

Product attribution follows BACKEND and actual commits. Thuý prepared the gates and candidate evidence; Tiến's work package contributes the incident, assertion and credential-history audit. My's independent replay and current first-person confirmation are recorded in section 6 and the final verification addendum.

## 2. The gates

All three commands run from the root, locally and in .github/workflows/gates.yml on every push and pull request. No hook or on-save gate is installed. Install all three lockfiles first.

| What | Tool | Command | Where | Introducing commit | Real RED reference |
|---|---|---|---|---|---|
| Active JS/JSX/CSS/HTML/JSON/YAML formatting | Prettier 3.10.2 | `npm run format:check` | Local and CI workflow | `7da6f28` | [Isolated formatter RED](checks/pa5/format-demo-red.txt), [restored GREEN](checks/pa5/format-demo-green.txt) |
| JS/JSX correctness, undefined/unused names, JSX references | ESLint 9.39.5, @eslint/js, globals, eslint-plugin-react | `npm run lint` | Local and CI workflow | `7da6f28` | [Initial actual findings](checks/pa5/lint-initial.txt), [isolated undefined-name RED](checks/pa5/lint-demo-red.txt), [GREEN](checks/pa5/lint-demo-green.txt) |
| Original real HTTP/database/security/seed tests | Node node:test/assert/fetch | `npm test` | Local and CI workflow, sequential files | Server script `f0672ff`; root wrapper and CI `7da6f28` | Historical [PA4 RED](checks/pa4/thuy-remediation-red.txt); isolated [refusal mutation RED](checks/pa5/test-demo-red.txt), [restored GREEN](checks/pa5/test-demo-green.txt) |

Prettier covers client/src, client entry/config/package, server src/db/test-support/package, root configuration, scripts and workflow. Original server/test files remain byte-preserved and are checked by ESLint and the test runner. Markdown, historical evidence, archives, SQL, dist, mock and the supplied checker are outside the formatter. ESLint excludes historical/generated/temp/evidence files; active source, tests and harness scripts remain checked. JSX reference rules account for React imports; ignoreRestSiblings supports intentional removal of private fields from projections. No existing lint rule was disabled, no assertions changed, no failure swallowed. Two intentional C0/DEL regex expressions were rewritten equivalently using character codes; [review](checks/pa5/source-change-review.json). Other source changes are formatter output. ESLint 9 emitted an upstream unsupported-version warning during install; it is pinned for React plugin compatibility, with no reported install audit vulnerabilities. This is a maintenance limitation, not a runtime dependency.

The initial formatter artifact includes an empty scripts-directory setup error as well as real formatting findings; it is not used as semantic formatter RED. The deliberate formatter demo explicitly overrides ignore files so its scratch input is actually checked. All three demos are new PA5 local demonstrations, not earlier incidents or CI history. Reproduce with the documented environment: `node scripts/demonstrate-gates.mjs` (or `node --env-file=server/.env.test scripts/demonstrate-gates.mjs` if configuration is in that local file). It mutates copies only, verifies failing exits and restored passes, and retains scratch files under ignored .tmp.

[Actions page](https://github.com/tranhkmy/wad-clubflow/actions). The [post-merge inventory](checks/pa5/actions-post-merge.md) records three successful PA5 runs, including the [main push at `5ecfaaa`](https://github.com/tranhkmy/wad-clubflow/actions/runs/47824746906). The older [zero-run inventory](checks/pa5/actions-inventory.json) is the pre-publication snapshot. No red Actions run or earlier-milestone Actions history was visible. The [current Actions capture](checks/ci-runs.png) and [inventory](checks/pa5/my-actions-replay.json) show six successful PA5 runs, including PR #21 and its main merge. The capture cannot establish missing historical runs.

## 3. How to run them

For a fresh Windows clone of older commits, use `git clone --config core.autocrlf=false <repository-url> <folder>` before checkout. The current proposed .gitattributes fixes LF for formatter-owned paths even with Windows autocrlf enabled; archives and original tests retain their policies. See [actual Windows RED and proposed-fix verification](checks/pa5/score91-line-ending-review.txt). This change is uncommitted, not a historical checkpoint.

Use Node 22.12+ (verified 22.23.5), npm (record actual version in replay), PostgreSQL 17 (candidate server reports its exact version in handoff evidence), and Chrome only for optional browser checks. From a fresh copy, install all locked dependencies without install scripts:

```sh
npm ci --ignore-scripts
npm --prefix client ci --ignore-scripts
npm --prefix server ci --ignore-scripts
```

Create your own disposable PostgreSQL database and owner, never a teammate's database. For example, with PostgreSQL administrative access: `createuser --pwprompt clubflow_pa5`, then `createdb --owner=clubflow_pa5 clubflow_pa5`. This does not grant superuser or require a cloud service. The owner must be able to create/drop schemas in that database. Copy server/.env.example to server/.env and set every listed variable locally using the table below. The example intentionally contains names without values; copying it alone is not a runnable configuration. Use a separate server/.env.test if demo/test databases differ. Node loads .env.test after .env; exported environment values take precedence. Tests create/drop randomized schemas and use temporary upload folders. The shared suite does not require seeding the main clubflow schema first.

| Variable | Required configuration |
|---|---|
| DATABASE_URL | PostgreSQL URL for this disposable owner/database only |
| JWT_SECRET | Generate locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`; never save its output in evidence |
| PORT | Set `3001` for the normal listener; tests use ephemeral listeners |
| APP_TODAY | Set `2026-11-29T09:00:00+07:00`; workflow clock only, not JWT wall time |
| UPLOAD_DIR | Private path outside server/src, e.g. ./uploads/pa5-demo, resolved relative to server/ |

Then run these exact gate commands:

```sh
npm run format:check
npm run lint
npm test
```

On Windows, use npm.cmd if PowerShell policy blocks npm.ps1. Runtime code reads environment only through server/src/config/env.mjs. CI uses a fresh postgres:17 service, owner database, generated ephemeral signing key and runner-local uploads, and the same three commands. CI requires no secret configuration or external service at runtime. All three offline installs succeeded in the clean candidate; a genuinely uncached fresh installation requires registry access.

For the candidate build use `npm run build`. Demo only: from the configured disposable database run `npm --prefix server run seed`, then `npm --prefix server start`; separately `npm --prefix client run preview -- --port 5173`. Seed deliberately resets demo state and uploads; ordinary start never resets. Vite proxies /api to port 3001. Consult BACKEND and FRONTEND for accounts, routes and contract-specific reseeding. Browser replay requires Chrome and an otherwise unused 5198/9246: `node --env-file=server/.env checks/pa5/run-candidate-browser.mjs`; it seeds the configured database, runs the built client and intercepts external browser traffic. It is preparation verification, not a gate or proof of OS network isolation.

Candidate logs under `checks/pa5` report 84/84 tests, build and browser results from Thuý's pre-publication clean-file candidate. The merged CI run is separate evidence. My independently replayed the gate commands on 80f226e; see [output](checks/pa5/my-gates-replay.txt). The final tag replay remains to be performed; record the release source, versions, actual outputs and exits in checks/gates-final.txt.

## 4. Rules file timeline

[Revision table](checks/pa5/rules-timeline.md) covers the 13 pre-publication rules revisions and the concise entry point committed in `7da6f28`. The [original exact-diff snapshot](checks/pa5/rules-history.json) covers the first 13; the [updated exact inventory](checks/pa5/score91-rules-history.json) covers all 14 committed changes. The current local correction has no invented introducing commit. The two current CV rules trace to I1/I3 and the merge/remediation log entries; the PA2 navigation wording traces to I4.

## 5. Self-review

Four incidents span PA2 and PA4. The [PA4 reference review](checks/pa5/incident-reference-review.json) and [Tiến's audit](checks/pa5/tien-evidence-packet.md) trace the fix and test commits. The PA4 detection includes automated local checks; the PA2 detection was a user review followed by a browser retest. The [current citation audit](checks/pa5/score91-incident-review.md) independently resolves all four trails against exact source diffs, detector artifacts and unchanged checkpoint tests; [machine details](checks/pa5/score91-incident-review.json).

| Incident | Assistant-produced defect | Detection and control | Fix and test integrity | Rule response |
|---|---|---|---|---|
| I1 - PA4 private CV key | New generated private key resolved from wrong storage base, returning 404 | [HTTP RED](checks/pa4/thuy-integration-red.txt), legacy seeded-key authorized read succeeded; checkpoint 5d3caf0 | 9921838 supports both key forms after authorization; checkpointed thuy-integration test unchanged | Existing generated-key/private-read requirements were sufficient; current AGENTS makes both key forms explicit. See timeline and merge/completion log. |
| I2 - PA4 schedule response | Conflict assignment returned reason text where contract required null; detailed conflict already carried the explanation | [Checker note](checks/pa4/thuy-merged-05-initial.txt), [semantic RED](checks/pa4/thuy-schedule-value-red.txt), checkpoint e248eb5 | 9921838 fixes projection; schedule-contract-values test unchanged from checkpoint | Existing preserve-contract rule sufficed; no separate new historical rule invented. Existing integration log records the correction. |
| I3 - PA4 input/PDF policy | NUL input reached PostgreSQL and returned 500; valid PDFs were refused based on metadata | [Independent probes](checks/pa4/thuy-self-assessment-probes.json), [RED](checks/pa4/thuy-remediation-red.txt), successful ordinary login/campaign/PDF controls | Official S5 correction explicitly authorized and checkpointed in 7539e47; 77d9988 validates NUL and actual PDF bytes; original size/signature/cleanup controls retained; applications checkpoint unchanged | Current AGENTS byte-based acceptance trace; historical contract Changes and approved-remediation log. This was an authorized requirement correction, not quiet test weakening. |
| I4 - PA2 campaign link | The assistant-built campaign CTA in `de677ab:index.html` still linked to `review.html` after integration made `applications.html` the actual page | User flagged the stale filename in the [Nov 9 integration log](AI-LOG.md#integration-corrections---november-9-2026); [browser retest](archive/pa2/checks/integration-review.md) records the CTA repair and relative-link checks | `520e5cd` fixes the CTA and updates the integration record. `77cce5a` fixed separate sidebar links. | `520e5cd:AGENTS.md:26` updates the rule to name the actual relative link targets. |

The additional malformed-ID trail `bb9e09b` → `77d9988` is in the PA4 reference review. The PA3 mock-check lead is excluded because the exact failing example was not tied to a single fix. Deliberate PA5 gate demonstrations are separate evidence.

## 6. Human gates

Keep authorization, execution and product access roles distinct. These rows describe actual recorded work and current boundaries; they do not invent real-world product operations.

| Action and reason for control | Who authorized / who actually executed | Repository evidence and status |
|---|---|---|
| Destructive seed/reset: a mistaken target can erase existing applications/files | User authorized local verification; assistants ran synthetic fixtures against disposable DBs. No human-only execution is claimed. | BACKEND and AGENTS require checking the disposable target before seed. Schema-isolated tests and the current replay avoid production resets. No production migration/reset is evidenced. |
| Requirement correction: tests must follow the official rule rather than convenient implementation | User explicitly approved the S5 requirement/test checkpoint; assistant implemented the repair | PA4 remediation log, 7539e47 before 77d9988, and incident I3. No silent test weakening or human implementation attribution. |
| Manual acceptance and Git publication: retain control of what is accepted/published | My chose patches/instructions only, personally ran PA4 RED/GREEN and the six commits/push; confirmed first-person on December 7 | Dated Tool: none and Rejected entries in AI-LOG; 16d5969, f34ce4a, 05e6ea4, 2a35454, 018cc20, e0e819c; MY-FINAL-REVIEW.md. The reason is acceptance/publication control, not an invented need to avoid assistants. |
| Independent PA5 release acceptance | My personally ran the committed-copy gates and inspected environment paths/rule/log history on her machine; assistant supplied the script | Existing Tool: none entry and checks/gates-final.txt source 3fd097a. Dist remained unchanged. Earlier Linux replay was assistant-operated and is kept separate. This is not an exact-final-tag run. |
| Remote merge/publication records | Existing user approval and Git/PR records establish branch actions; metadata alone cannot establish the person at keyboard | 7da6f28, PR #20/5ecfaaa, later main merges. No new commit/push/PR is authorized by the current documentation request. |
| Schedule confirmation and result publication: irreversible workflow visibility/locks | Only the responsible Executive role may act. Controlled tests/rehearsals were assistant-run | R7/R8 tests and existing PA4 evidence. No production operator or real schedule/result decision is asserted; real decisions remain with the responsible human. |
| Real CV handling | No real-student CV operation is recorded in this synthetic course verification | AGENTS prohibits real CV/data in prompts and seed; private S5 access/cleanup checks remain. Do not invent a real upload or operator to earn points. |
| Final tag, archive inspection and submission | Proposed operator My; no action is claimed complete or newly authorized here | Exact-tag replay, safe ZIP with .git and upload are explicit release items. Earlier manual acceptance is evidence of actual nondelegated work, not permission for an assistant to submit. |

[Current redacted history/source audit](checks/pa5/score91-secret-review.json) covers the reachable repository and nonignored working files. The only candidates are reviewed test assignments and the disposable CI database fixture; no real-service credential was confirmed. It does not cover ignored local env/uploads or a future ZIP and cannot guarantee all possible credential formats. server/.env.example now lists all five variable names without values; section 3 supplies nonsecret setup defaults separately. This is a template correction, not a new runtime environment variable or dependency. No historical secret-audit output was overwritten.

## 7. What we would change

Set up formatter, lint and real HTTP tests with disposable PostgreSQL in CI at the first milestone, and retain the actual red/green run links alongside each fix. The PA5 local demos show these gates detect formatting, undefined names and a semantic refusal regression, but the late green Actions runs cannot supply semester-long CI history. Keep log entries and human decisions with the work and collect independent replay evidence before release. This reflection is presented for team review.


Publication provenance: `7da6f28` is Thuý's published package and `5ecfaaa` is its merge commit. Earlier candidate manifests describe their own verification snapshot. The merged run is separate from My's independent replay and the final-tag release.


### Human gate confirmation — December 7, 2026

My confirms that she ran the PA4 R5–R7 RED/GREEN checks and the six commits/push herself on her machine. She had explicitly asked the assistant to provide files, patches and commands only, retaining control of Git publication and the test-first review. The chronology is visible at 16d5969, f34ce4a, 05e6ea4, 2a35454, 018cc20 and e0e819c on feat/my-pa4. The matching dated confirmation is in AI-LOG.md. No claim is made about human execution of production confirmation, publication or real CV uploads.

### Independent verification addendum — December 7, 2026

[My's review](checks/pa5/MY-FINAL-REVIEW.md) records the clean 80f226e source replay: formatter, lint, 84/84 tests and build passed; 41/41 built-client checks passed with no runtime exceptions. The final production dist reproduced without tracked changes. The live Actions screenshot is included. Final release actions (commit, tag final, replay exact-tag gates, inspect ZIP and submit) remain with the user. Do not report an exact-final-tag run until actually performed.

### My's manual release verification — December 7, 2026

My personally ran the fresh committed-copy replay on her Mac using the supplied script, with PostgreSQL running locally. The terminal screenshot and pasted output show all gates and the build passed, 84 tests / 84 pass / 0 fail / 0 skipped, unchanged client/dist and a clean replay checkout. The actual output is [checks/gates-final.txt](checks/gates-final.txt). My also ran the tracked environment path check (only server/.env.example exists in the current tracked tree), and inspected the AGENTS and AI-LOG histories. The 14 AGENTS revisions and AI-LOG history dating from PA2 agree with the existing timeline. This is a human-operated acceptance check, not the earlier assistant-operated Linux replay. It does not establish the absence of all historical secrets, a red CI run, or an exact final-tag replay. My retains final tagging, packaging and submission; these remain to be completed.

### Current source and dossier correction - December 7, 2026

The user's request to strengthen the assessment prompted a new committed-source replay and exact incident/rules/credential citation checks. See [source replay](checks/pa5/score91-source-replay.txt), [summary](checks/pa5/score91-source-replay.json) and [review record](checks/pa5/score91-review.json). This verification is assistant-operated and is not attributed to My.

A default fresh Windows checkout of 01324b6 genuinely failed formatting on CRLF conversion: [RED](checks/pa5/score91-default-windows-red.txt). The proposed .gitattributes confines LF to formatter-owned paths; the [clone-local attribute verification](checks/pa5/score91-line-ending-review.txt) proves the same gate passes after checkout refresh. Original tests/archive policies are untouched. The current fix is uncommitted; no historical fix hash or CI failure is fabricated. The fresh committed-source replay explicitly persists core.autocrlf=false for older source. Existing final output and CI capture remain historical artifacts with their own source/run IDs, not recaptured final-tag evidence.

## PA6 organization update - December 15, 2026

Local PA6 organization work changes source locations and the gate-demonstration target to the extracted auth controller. Historical PA5 outputs remain tied to their original source. See checks/pa6/cleanup-review.md for this working-tree verification; it is not a final-tag replay, a published demo commit or a new CI run. Tien's former summary.md is retained in docs/planning/PA5-TIEN-SUMMARY.md.

### API documentation review - December 15, 2026

Local working-tree documentation review: [short task table](docs/planning/PA6-TASKS.md), [single API/architecture entry](docs/api-architecture.md), and [verification/limits](checks/pa6/api-docs/review.md). On Node 22.23.5, the unchanged default checker passes 118/118 examples over 27 endpoints using independently seeded disposable fixture schemas; original backend tests pass 84/84 with zero skips. Format/lint/build/docs drift pass. Canonical contracts, tests, mock, archives, PA4 evidence, checker and original migrations remain byte-identical (377 files). The initial Node 24 shutdown failure is retained separately. This is not a clean-source/final-tag replay or new release approval; pending D8 wording remains pending.
