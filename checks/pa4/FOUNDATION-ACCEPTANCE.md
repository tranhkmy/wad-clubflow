# P00–P05 Foundation Acceptance and Commit Review

Date: December 6, 2026, Asia/Saigon. Foundation implemented and locally verified. The user authorized separate preparation/implementation commits and a push excluding the personal execution prompt; publication is verified from the actual remote, not assumed here. Scope ends before P06. Only production endpoint: POST /api/auth/login.

## Verified result

| Check | Actual evidence/result |
|---|---|
| Full original suite | [25/25 PASS](thuy-p05-green.txt), no skips/only/todo, original committed assertions unchanged |
| Node22 clean copy | [25/25 PASS](thuy-foundation-node22-clean.txt); npm ci --offline --ignore-scripts; no .env/upload/private files copied |
| Host clean copy | [25/25 PASS](thuy-p05-clean-copy.txt) under Node24 |
| Live auth contract | [3/3 PASS, exit 0](thuy-p05-live-auth.txt), [JSON](thuy-p05-live-auth.json); fresh seed before the selected file, original checker unchanged |
| Seed/reseed/PDF | [CLI seed twice and independent PDF opening](thuy-p04-demo-seed-pdf.txt); valid 1,024-byte fixtures; logical repeat/reset/persistence in original tests |
| Normal startup | [Node22 startup](thuy-foundation-node22-startup.txt); configured PORT/all interfaces; no harness/debug/reset routes; missing-secret refusal; restart preserves data/clock |
| History/source audit | [Raw findings](thuy-foundation-secret-audit.json); All reachable commits (exact count in JSON), no private env path in history; candidate review below |
| Current contract/source preservation | No resource example or mock/client/checker changed for foundation; pre-existing API README archive-link diff retained |
| Prior archive preservation | 45/45 manifest hashes matched at foundation review; historical contents preserved |

Runtime: PostgreSQL 17.12, Node 22.23.5 Windows, Node24.17.0/npm11.13.0. Node22 tool was downloaded temporarily from the official distribution and SHA256-verified. It is ignored and is not a dependency/runtime download requirement. Linux node:22-slim and marking resource/network caps were not reproduced. Offline npm install used the cache; tests use only local PostgreSQL/loopback HTTP and local temp files.

The default auth checker prints expected token-value notes because the contract has illustrative mock tokens. Retained text/JSON redact the entire actual-token note while preserving status/field comparison and exit result. No real bearer token/JWT key/password URL is retained. PowerShell UTF-16 test-output files were normalized to UTF-8/EOL and blank-line whitespace for readable Git review; every nonblank output line and all original failure/pass results are preserved.

## What these checks establish

Express bootstrap/config/errors, parameterized DB/transaction behavior, schema/seed/hash/PDF fixtures, default/shifted workflow seed clock, ordinary restart persistence, five-account login and signed short-lived JWTs, verified role/owner helper behavior through real harness HTTP, missing-secret startup and no attacker CORS grant.

S1 login is tested with allowed successful controls and injection/operator requests. S4 helper tests do not prove privacy/access on future resource endpoints. Seed PDF tests do not prove S5 production upload handling. No full R1–R8, all-contract, private CV/note, browser integration or final PA4 pass/score is claimed.

Archive publication preserves the exact original bytes through .gitattributes, including historical line endings. All 45 indexed archive blobs were verified against the original SHA-256 manifest before preparation commit d35f473.

## History is reported as it happened

Authorized test-only commits:
1. ee2709e — server/test/foundation.test.mjs.
2. 597d2cd — server/test/database.test.mjs.
3. be3f170 — server/test/seed.test.mjs.
4. fffaf7a — server/test/auth.test.mjs, security.test.mjs and server/test-support/fixture.mjs.

Initial missing-module/absent-endpoint failures were setup/feature failures, not meaningful vulnerability RED. No insecure default was introduced to fabricate RED. [P04 first run](thuy-p04-first-run.txt) caught an overly strict NOT NULL note constraint; implementation accepted the specified absent-note state, then [13/13 passed](thuy-p04-green.txt) without test/contract edits.

The first live checker on Node24 Windows reported 3/3 but aborted on exit with a libuv assertion; [that failed process result](thuy-p05-live-auth-node24-first.txt) is retained. The final Node22 invocation completed with exit 0. A later Python stdout display failed on cp1252 after successful evidence had already been saved; reading it as UTF-8 confirmed the success. A Windows PowerShell network-introspection timeout was replaced by reading server.address() from the exported production listener. These tool failures were not hidden or claimed as security failures.

## Secret audit review

The reproducible script is audit-secrets.py (run from repo root). It scans reachable blobs/commit messages from every local branch and the nonignored current tree for private key/provider patterns, credentialed PostgreSQL URLs, JWT assignments/fallbacks and bearer JWT strings; it also checks all-history private env paths. It prints/stores metadata only, never matched values. BOM-marked UTF-16 text is decoded before pattern matching.

Two candidates identify the same existing foundation-test statement in history/current source: a local variable is assigned to env.JWT_SECRET while testing undefined/blank input. Manual review confirms this is a variable reference, not a hardcoded credential. The nearby clearly labelled test-only literal is public test data. No unresolved actual secret was identified by this audit. Pattern scanning is not a proof against every unknown credential format, and ignored local .env files are intentionally outside its output.

The first recorded scan counted 506 history objects and 280 current files; final re-run may include the new report/navigation files. No .env/.env.test/marking.env was tracked in history. No fallback JWT key is present.

## Implementation review group

Pre-publication review inventory: [foundation-working-tree.txt](foundation-working-tree.txt). This includes earlier preparation changes; preserve the separate groups below. This is a point-in-time inventory, not a claim about the index after publication.

Source/dependencies in the implementation review group:
- server/package.json, server/package-lock.json, server/.env.example
- server/src/app.mjs, start.mjs
- server/src/config/env.mjs
- server/src/db/database.mjs, namespace.mjs
- server/src/shared/errors.mjs, validation.mjs, passwords.mjs
- server/src/features/auth/router.mjs, repository.mjs
- server/src/middleware/auth.mjs
- server/db/seed.mjs, synthetic-pdf.mjs, migrations/001-foundation.sql

Documentation/evidence:
- BACKEND.md; docs/handoffs/pa4/FOUNDATION-HANDOFF.md
- Relevant AGENTS/README/docs/checks navigation and evidence-backed self-assessment status updates; scores remain unassessed.
- New foundation checks/pa4 reports/output/audit script.
- Necessary .gitignore configuration/example/upload exclusions, already present in the preparation draft.

Existing PA4 preparation/archive changes form a separate review group. They include preserved archive/pa3 contents and old-path deletions, assignment sources, planning prompts, root brief/AI-log changes from earlier tasks, frontend status/navigation and the API README archive-evidence link. Do not blindly stage all files or describe those as new implementation. Review their existing diffs and archive hashes separately; links in the handoff depend on relevant prerequisite documents being available in the published checkout.

Excluded: all .env/.env.test/marking.env, node_modules, uploads, raw checker token notes and temporary/runtime/clean-copy tools. No new brief.md/AI-LOG.md entry was written for this excluded exchange. Historical assessment/log formats and archives are retained; no score increase is asserted.

## Authorized publication and teammate readiness

The user approved publishing the prepared code and necessary documents, excluding docs/planning/PA4-THUY-FOUNDATION-PROMPT.md. That file is retained locally and ignored; published navigation points to the master plan and handoff. Its historical plain-text mentions are preserved.

Keep earlier preparation/archive work separate from the implementation commit. Preserve the four real test-only checkpoints and all original assertions. The authorized push targets origin/feat-thuy-campaign-applicant without force; confirm remote HEAD matches the final local commit before reporting success.

After a successful push, My/Tien can pull this shared foundation and implement their owned domains. Foundation acceptance does not bypass their own test/contract/commit gates. Implementation commit hashes and push outcomes must come from actual Git results, not placeholders.
