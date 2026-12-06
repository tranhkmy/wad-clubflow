# P03 HTTP/configuration unit — actual evidence

Date: December 6, 2026, Asia/Saigon.

## Checkpoint and scope

The user explicitly answered "ok" to the request to commit only server/test/foundation.test.mjs. Commit **ee2709e** contains that file alone, before implementation. No implementation, archive, documentation, evidence, local configuration or upload file was included. Git's existing author configuration was used without an identity override. No push was performed.

Original setup evidence: [thuy-p03-test-setup.txt](thuy-p03-test-setup.txt). The four tests initially could not import src/config/env.mjs. This is a bootstrap failure, not a meaningful S1/S2/S3 vulnerability RED. Secure defaults were never weakened to manufacture a failure.

This unit implements the four reviewed test scenarios and the normal listener only. It does not finish P03's database helpers/harness work and does not begin P04/P05. No domain endpoints exist.

## Files ready for implementation review

- server/package.json and server/package-lock.json — Express 5.3.0 only; Node >=22; install scripts unnecessary.
- server/.env.example — placeholder-only inventory for the five variables actually read.
- server/src/config/env.mjs — one environment-reading module, validated configuration and safe errors.
- server/src/shared/errors.mjs — shared HTTP envelope, generic 404/500 and JSON errors.
- server/src/app.mjs — injectable app factory, limited JSON parser, no CORS grants or production routes.
- server/src/start.mjs — listener separate from factory; PORT on all interfaces; normal startup never resets data.

Documentation/evidence is a separate review group: BACKEND.md contains prior work plus this unit's appended run/interface notes; this report and thuy-p03-green.txt, thuy-p03-startup.txt and thuy-p03-clean-copy.txt capture actual results. Do not assume the entire existing BACKEND.md diff belongs to this unit.

The test file is already committed and was not edited after the checkpoint. Local .env/.env.test, node_modules and disposable clean copies are ignored and excluded. The user asked not to record this exchange in brief.md/AI-LOG.md; neither is edited by this unit.

## Commands and results

| Check | Actual outcome |
|---|---|
| npm view express version engines --json | 5.3.0; Node >=18 requirement, compatible with the selected Node 22 target |
| npm install --package-lock-only --ignore-scripts --no-audit --no-fund | Success; lockfile generated |
| npm ci --ignore-scripts --no-audit --no-fund | Success; 65 packages installed |
| npm test | 4 passed, zero failed/skipped/todo; 882 ms on the original workspace run |
| Normal src/start.mjs process | Answers in 0.67 seconds; observed listen address :: (all interfaces) |
| GET /api/unknown-resource | Exact 404 {error:{code:"NOT_FOUND",message:"Resource not found.",fields:{}}} |
| POST /__test__/echo on normal listener | 404, proving harness echo route is not registered there |
| Start without JWT_SECRET | Exit 1 with "Configuration error: JWT_SECRET is required."; no listening message |
| Disposable clean copy, npm ci --offline --ignore-scripts --no-audit --no-fund | Success from npm cache; no .env or local credentials copied |
| Same clean copy, npm test | All four original tests pass without DB access |

Full command output: [workspace tests](thuy-p03-green.txt), [startup](thuy-p03-startup.txt), [clean copy](thuy-p03-clean-copy.txt). Only install was explicitly forced offline; tests perform local loopback HTTP and use no database or external runtime service. Network blocking and Node 22 slim/resource-limit rehearsal were not performed. The verified host is Node 24.17.0/npm 11.13.0.

## Original tests preserved

1. S2 configuration accepts an explicit secret and refuses absent or blank JWT_SECRET
2. S1 foundation parses valid JSON and returns field errors for malformed JSON
3. S2 HTTP errors hide internal diagnostics and use the contract envelope
4. S3 attacker Origin receives no wildcard or reflected CORS permission on a successful request

The HTTP cases include successful controls rather than accepting a missing-route failure as a security pass. The S1-prefixed case tests JSON parsing only; there is no SQL query or injection proof yet. S2 is partial: missing-secret startup and error output are covered, not the full history audit/JWT implementation. The S3 assertion passes with Express's secure no-CORS default; no rule-specific security RED is claimed.

## Remaining checkpoint

Review the implementation file group and genuine GREEN evidence. An implementation commit requires a new explicit user request; the approval for ee2709e does not authorize it. Database/transaction helpers, broader config tests and DB-isolation harness need their own tests and reviewed checkpoints before implementation. P04 schema/seed and P05 login/JWT follow later. No seed, login example, CV, browser flow or R1–R8 acceptance result is claimed.
