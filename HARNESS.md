# ClubFlow harness and AI dossier - PA5

Prepared December 7, 2026 for Thuy's work package. This is an uncommitted review candidate based on 4b3b83b21b0de6d4b530bdcd37109381e898384c, not a final submission or evidence of independent teammate review. [Plan](plan.md), [candidate evidence and handoff](checks/pa5/THUY-HANDOFF.md).

## 1. Team

| Member | Student ID | Responsibility |
|---|---|---|
| Trần Hoàng Khánh My | 24127086 | Scheduling/confirmation and shared frontend auth/API/router |
| Nguyễn Trần Phương Thuý | 24127248 | Shared backend/schema/auth/test and integration lead; campaigns, submission, own views and notifications |
| Nguyễn Hoàng Tiến | 24127308 | Setup, screening/private notes/CV reads, assessments and Executive results/publication |

Product attribution is inherited from BACKEND and actual commits. The current assistant performs Thuy's PA5 preparation under the user's request. Tien's independent evidence/audit packet and My's final replay are pending; neither is claimed here.

## 2. The gates

All three commands run from the root, locally and in .github/workflows/gates.yml on every push and pull request. No hook or on-save gate is installed. Install all three lockfiles first.

| What | Tool | Command | Where | Introducing commit | Real RED reference |
|---|---|---|---|---|---|
| Active JS/JSX/CSS/HTML/JSON/YAML formatting | Prettier 3.10.2 | `npm run format:check` | Local and CI workflow | Current uncommitted package; no hash invented | [Isolated formatter RED](checks/pa5/format-demo-red.txt), [restored GREEN](checks/pa5/format-demo-green.txt) |
| JS/JSX correctness, undefined/unused names, JSX references | ESLint 9.39.5, @eslint/js, globals, eslint-plugin-react | `npm run lint` | Local and CI workflow | Current uncommitted package | [Initial actual findings](checks/pa5/lint-initial.txt), [isolated undefined-name RED](checks/pa5/lint-demo-red.txt), [GREEN](checks/pa5/lint-demo-green.txt) |
| Original real HTTP/database/security/seed tests | Node node:test/assert/fetch | `npm test` | Local and CI workflow, sequential files | Server test script introduced in f0672ff; root wrapper is uncommitted | Historical [PA4 RED](checks/pa4/thuy-remediation-red.txt); isolated [refusal mutation RED](checks/pa5/test-demo-red.txt), [restored GREEN](checks/pa5/test-demo-green.txt) |

Prettier covers client/src, client entry/config/package, server src/db/test-support/package, root configuration, scripts and workflow. Original server/test files remain byte-preserved and are checked by ESLint and the test runner. Markdown, historical evidence, archives, SQL, dist, mock and the supplied checker are outside the formatter. ESLint excludes historical/generated/temp/evidence files; active source, tests and harness scripts remain checked. JSX reference rules account for React imports; ignoreRestSiblings supports intentional removal of private fields from projections. No existing lint rule was disabled, no assertions changed, no failure swallowed. Two intentional C0/DEL regex expressions were rewritten equivalently using character codes; [review](checks/pa5/source-change-review.json). Other source changes are formatter output. ESLint 9 emitted an upstream unsupported-version warning during install; it is pinned for React plugin compatibility, with no reported install audit vulnerabilities. This is a maintenance limitation, not a runtime dependency.

The initial formatter artifact includes an empty scripts-directory setup error as well as real formatting findings; it is not used as semantic formatter RED. The deliberate formatter demo explicitly overrides ignore files so its scratch input is actually checked. All three demos are new PA5 local demonstrations, not earlier incidents or CI history. Reproduce with the documented environment: `node scripts/demonstrate-gates.mjs` (or `node --env-file=server/.env.test scripts/demonstrate-gates.mjs` if configuration is in that local file). It mutates copies only, verifies failing exits and restored passes, and retains scratch files under ignored .tmp.

[Actions page](https://github.com/tranhkmy/wad-clubflow/actions). Public [API inventory](checks/pa5/actions-inventory.json) returned zero runs on December 7. The workflow has not been pushed/run in this task. No multi-milestone red/green CI history or checks/ci-runs.png is available; a fabricated screenshot would not fill that gap.

## 3. How to run them

Use Node 22.12+ (verified 22.23.5), npm (record actual version in replay), PostgreSQL 17 (candidate server reports its exact version in handoff evidence), and Chrome only for optional browser checks. From a fresh copy, install all locked dependencies without install scripts:

```sh
npm ci --ignore-scripts
npm --prefix client ci --ignore-scripts
npm --prefix server ci --ignore-scripts
```

Create your own disposable PostgreSQL database and owner, never a teammate's database. For example, with PostgreSQL administrative access: `createuser --pwprompt clubflow_pa5`, then `createdb --owner=clubflow_pa5 clubflow_pa5`. This does not grant superuser or require a cloud service. The owner must be able to create/drop schemas in that database. Copy server/.env.example to server/.env and fill its placeholders locally. Use a separate server/.env.test if demo/test databases differ. Node loads .env.test after .env; exported environment values take precedence. Tests create/drop randomized schemas and use temporary upload folders. The shared suite does not require seeding the main clubflow schema first.

| Variable | Required configuration |
|---|---|
| DATABASE_URL | PostgreSQL URL for this disposable owner/database only |
| JWT_SECRET | Generate locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`; never save its output in evidence |
| PORT | 3001 for the normal listener; tests use ephemeral listeners |
| APP_TODAY | 2026-11-29T09:00:00+07:00; workflow clock only, not JWT wall time |
| UPLOAD_DIR | Private path outside server/src, e.g. ./uploads/pa5-demo, resolved relative to server/ |

Then run these exact gate commands:

```sh
npm run format:check
npm run lint
npm test
```

On Windows, use npm.cmd if PowerShell policy blocks npm.ps1. Runtime code reads environment only through server/src/config/env.mjs. CI uses a fresh postgres:17 service, owner database, generated ephemeral signing key and runner-local uploads, and the same three commands. CI requires no secret configuration or external service at runtime. All three offline installs succeeded in the clean candidate; a genuinely uncached fresh installation requires registry access.

For the candidate build use `npm run build`. Demo only: from the configured disposable database run `npm --prefix server run seed`, then `npm --prefix server start`; separately `npm --prefix client run preview -- --port 5173`. Seed deliberately resets demo state and uploads; ordinary start never resets. Vite proxies /api to port 3001. Consult BACKEND and FRONTEND for accounts, routes and contract-specific reseeding. Browser replay requires Chrome and an otherwise unused 5198/9246: `node --env-file=server/.env checks/pa5/run-candidate-browser.mjs`; it seeds the configured database, runs the built client and intercepts external browser traffic. It is preparation verification, not a gate or proof of OS network isolation.

Candidate logs are under checks/pa5; tests 84/84, build and browser results refer to this working source, not a tagged final commit. checks/gates-final.txt is deliberately pending an authorized exact-final fresh checkout and My's replay. Record command, versions, source hash, output and exit for every gate then; do not rename this dirty-candidate evidence to final.

## 4. Rules file timeline

[Complete revision table](checks/pa5/rules-timeline.md) and [every exact historical diff](checks/pa5/rules-history.json) cover all 13 reachable AGENTS revisions since November 8, 2026, including PA2, PA3, PA4 and PA5 preparation. The current uncommitted concise entry point retains detailed binding rules at docs/planning/PA4-AGENT-RULES.md. The two explicit current CV rules trace to I1/I3 and the actual merge/remediation log entries; the timeline distinguishes these new explicit traces from historical wording. No retrospective rule-change commit is fabricated.

## 5. Self-review

These are integrated drafts from existing PA4 records, checked against actual fix/test commits in [reference review](checks/pa5/incident-reference-review.json). They are not Tien's independent packet. All three are PA4: the cross-milestone requirement remains unmet pending his research. Each was detected automatically locally, with no CI detection claimed.

| Incident | Assistant-produced defect | Detection and control | Fix and test integrity | Rule response |
|---|---|---|---|---|
| I1 - PA4 private CV key | New generated private key resolved from wrong storage base, returning 404 | [HTTP RED](checks/pa4/thuy-integration-red.txt), legacy seeded-key authorized read succeeded; checkpoint 5d3caf0 | 9921838 supports both key forms after authorization; checkpointed thuy-integration test unchanged | Existing generated-key/private-read requirements were sufficient; current AGENTS makes both key forms explicit. See timeline and merge/completion log. |
| I2 - PA4 schedule response | Conflict assignment returned reason text where contract required null; detailed conflict already carried the explanation | [Checker note](checks/pa4/thuy-merged-05-initial.txt), [semantic RED](checks/pa4/thuy-schedule-value-red.txt), checkpoint e248eb5 | 9921838 fixes projection; schedule-contract-values test unchanged from checkpoint | Existing preserve-contract rule sufficed; no separate new historical rule invented. Existing integration log records the correction. |
| I3 - PA4 input/PDF policy | NUL input reached PostgreSQL and returned 500; valid PDFs were refused based on metadata | [Independent probes](checks/pa4/thuy-self-assessment-probes.json), [RED](checks/pa4/thuy-remediation-red.txt), successful ordinary login/campaign/PDF controls | Official S5 correction explicitly authorized and checkpointed in 7539e47; 77d9988 validates NUL and actual PDF bytes; original size/signature/cleanup controls retained; applications checkpoint unchanged | Current AGENTS byte-based acceptance trace; historical contract Changes and approved-remediation log. This was an authorized requirement correction, not quiet test weakening. |

Additional malformed-ID trail bb9e09b -> 77d9988 is in the reference review. New isolated gate demos are excluded from the three historical incidents. Earlier PA2/PA3 assistant-error/fix evidence, original assertion/secret-history audit and independent verifier identities remain for Tien; unavailable details are gaps, not invented stories.

## 6. Human gates

| Action | Actual recorded actor/evidence | Current boundary and unresolved detail |
|---|---|---|
| Destructive database seed/reset | Existing PA4/PA5 commands were assistant-operated on local disposable state; this task creates a uniquely named PA5 DB | Database ownership/target must be checked before reset. This is not claimed as Tool: none human work. |
| Remote branch publication | User explicitly requested PA5 planning-branch publication; existing PA5 log records it, and Git records the result | Latest implementation remains uncommitted/unpublished. No new main push, PR or release authorization. A commit author alone does not prove who clicked an action. |
| Requirement/test correction | User approval recorded in PA4 remediation log and 7539e47 contract/test checkpoint before 77d9988 | This is a recorded human decision boundary; assistant executed implementation. No extra human dialogue reconstructed. |
| Schedule confirmation/result publication | Backend R7/R8 checks enforce authorized Executive actions and locks; synthetic rehearsals are assistant-run | No real-life operator action or human-only personal contribution is verified. Obtain actual actor record, not a guessed name. |
| Real CV handling, secrets and final submission | AGENTS forbids real student data in seed/prompts and committed credentials; examples use placeholders. Final operator proposed as My in plan | No real CV uploaded by this task, no final submission performed. Tien's complete secret-history audit, and a real nondelegated work item with rationale/Tool: none record, are pending. |

Earlier PA4 secret-audit artifacts are historical evidence, not a new independent audit. CI's password is an isolated disposable service fixture, not a real-service credential. Human authorizations are distinguished from assistant execution. No teammate confirmation is inferred.

## 7. What we would change

Set up formatter, lint and real HTTP tests with disposable PostgreSQL in CI at the first milestone, and retain the actual red/green run links alongside each fix. The current local demos show that these gates detect formatting, undefined names and a semantic refusal regression, while the zero-run Actions inventory shows why late configuration cannot supply semester-long CI history. Keep log entries, exact requests, ownership and human decisions with the work, and collect independent replay evidence before final release. This is Thuy's draft reflection for teammate review, not invented team consensus.


Publication authorization update - December 7, 2026: the user explicitly requested committing Thuy's PA5 package with message `feat: add thuy part for pa5` and pushing it to the new `pa5-thuy` branch on origin. This supersedes the earlier no-new-commit/push boundary for this package only. Prior uncommitted-candidate descriptions and source manifests record the pre-publication verification state; they are not final-tag replay evidence. This authorizes no main push, PR, final tag, packaging or submission, and does not supply Tien's audit, My's final review or an Actions result.
