# API documentation review — December 15, 2026

Scope: local, uncommitted workspace. Simplify the team task table and consolidate the reading experience using the user-linked [FitLife reference](https://github.com/htham-eituc/ADBS_FitLife/blob/main/docs/module-01-api-architecture.md). This review is not a tagged-source replay, release or human approval.

## Findings and changes

- The existing combined document was a long concatenation with duplicate headings/indexes and historical PA3/PA4 status lines. Those lines still said live verification was deferred, conflicting with later implementation evidence. The generated view now separates current implementation verification from historical notes; canonical files and historical entries remain intact.
- The single reading entry is `docs/api-architecture.md`: architecture/layers/domain map, shared conventions/errors, eight module tables, expandable complete DTO/workflow/examples, and scenario/execution rules. Generate with `npm run docs:api`; detect drift with `npm run docs:api:check`. Do not edit the generated file directly.
- `docs/planning/PA6-TASKS.md` reduces the split to three rows, preserves shared backend/frontend ownership and distinguishes independent test fixtures from the real workflow dependencies. It makes no completion or contribution-share claim.
- The 27 indexed method/path pairs match the mounted literal backend routes in both directions. The combined view retains all 236 executable HTTP/curl fences byte-for-byte after newline normalization and exposes 27 endpoint rows. No contract semantics, original checker, mock, original test or SQL migration changed.

## Live contract replay

Command: `.tmp/node22-tool/node.exe --env-file=server/.env --env-file-if-exists=server/.env.test checks/pa6/api-docs/replay.mjs`.

The unchanged default checker passes 118/118 examples across all 27 endpoints on Node 22.23.5. Each resource runs against its own randomized `cf_auth_<uuid>` schema, generated JWT secret and temporary synthetic PDFs; the fixture disposes them afterward. The configured demo schema and normal upload root are not reset.

Per-file totals: auth 3, campaigns 9, setup 14, applications 26, schedule 10, interviews 19, results 24, notifications 13. All eight checker exits are zero. Outputs and raw JSON are alongside this review; `replay.json` summarizes them.

There are only three default-checker value notes: two real JWTs differ from illustrative static tokens; the PDF response contains actual bytes where the example has no text body. Default mode checks statuses and JSON field shapes; this is not a strict-values run or proof of every unlisted authorization/concurrency edge case.

An initial Node 24.17.0 run answered 3/3 authentication examples but exited with code 3221226505 and `UV_HANDLE_CLOSING` during Windows process shutdown. `node24-shutdown-failure.txt` preserves it. The Node 22 rerun retains the same checker and assertions; the failed runtime attempt is not counted as a pass.

## Verification and limits

Final local format, lint, build and generated-document drift checks pass (format.txt, lint.txt, build.txt, docs.txt). The unchanged original backend suite passes 84/84 with zero failures/skips (tests.txt), on Node 22.23.5. Existing React Router bundler directive warnings remain visible. No new browser run is claimed for this documentation-only task.

The first link audit found this review link before the file existed. The final rerun passes with zero broken local links. preservation.json records 377 protected files unchanged, all 236 executable fences identical, 27 endpoint rows and no undocumented/unimplemented route pair. git diff -- server/test docs/api mock is empty; targeted git diff --check passes with the existing AI-log line-ending advisory. The source is a dirty local workspace containing earlier authorized work, not a clean committed snapshot.

The historical D8 product-owner wording/clarification remains unresolved. No approval, incident, contribution share, commit, push, tag, package or submission was invented. Canonical resource status notes remain historical; changing their contract semantics would require a separate authorized checkpoint. Backend/frontend behavior is unchanged by this documentation task.
