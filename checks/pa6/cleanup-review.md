# PA6 local cleanup review

Date: December 15, 2026 (Asia/Saigon). Source: working-tree reorganization above `01324b62b5b9612060eea6bd90290f10133b531f` plus pre-existing local PA5 corrections. This is not a new commit, final-tag replay, remote CI run, contribution claim, or course submission.

## Organization and removal

- Kept React/Vite/BrowserRouter/plain CSS, Express/PostgreSQL 17, existing lockfiles and node:test/assert/fetch.
- Organized backend as routes, controllers, repositories, services and validators, retaining the one config/env reader, existing middleware/db/shared modules and server/db migrations/seed.
- Organized frontend as pages, components, context, api, styles and utils while retaining router/resource adapters in app/.
- Removed six re-export-only client index.js files and eight empty .gitkeep placeholders. The former feature directories disappear through moves, not loss of implementations.
- Moved historical root summary.md into docs/planning/PA5-TIEN-SUMMARY.md, retaining its contents with relocated links. Historical AI-log paths are preserved and remain inspectable in Git.
- Replaced stale root/documentation navigation, updated current guides and added the supplied PA6 PDF unchanged plus a reading guide. Pre-existing uncommitted changes remain retained.
- Generated one complete docs/api-architecture.md reading entry from all nine canonical docs/api sources. PA3 requires README plus a file per resource; the original checker also uses those files with independent seed state. They remain the canonical contract. The generated document is not an executable concatenated checker sequence.
- Added npm run docs:api and npm run docs:api:check, with the latter also in CI. No dependency was added. The original three gate commands and assertions remain enforced.

## References and retained requirements

Structural references inspected through the public GitHub tree/raw API: [FitLife](https://github.com/htham-eituc/ADBS_FitLife) and [Tutor Assistant](https://github.com/htham-eituc/Wecamp-Meomeo-Tutor-Assistant). The GitHub web viewer was unavailable. Only folder/documentation conventions were adopted; SQL Server, Supabase/Prisma, different Node versions and example authentication/storage policies were not adopted.

PA3 rubric pages 1, 3-4 require client/, React/Vite/router, API-first work and per-resource docs/api. PA4 pages 1, 4, 8 require server/, Express, module separation, persistent database, schema/seed and one environment module. The supplied PA6 rubric pages 5-8 uses historical workflow/commits and author evidence. Archives, mock, tests, checker and old evidence therefore remain retained.

## Verification

Runtime: Node v22.23.5 on Windows; existing local PostgreSQL 17 through the verified separate disposable clubflow_thuy_test database. Tests create and dispose their own schemas. Browser replay explicitly checks localhost/127.0.0.1 and the test database name before any seed; the demo database was not seeded.

| Check | Result | Evidence |
| --- | --- | --- |
| Pre-refactor baseline | Formatter/lint PASS; 84/84 original tests PASS | Tool-session output; not fabricated as a historical committed run |
| Formatter | PASS | [cleanup-format.txt](cleanup-format.txt) |
| Linter | PASS | [cleanup-lint.txt](cleanup-lint.txt) |
| Original suite | 84/84 PASS, 0 skipped | [cleanup-tests.txt](cleanup-tests.txt) |
| Production build | PASS | [cleanup-build.txt](cleanup-build.txt) |
| Combined-document synchronization | PASS | [cleanup-docs.txt](cleanup-docs.txt) |
| Documentation drift demonstration | RED exit 1; restored GREEN exit 0 | [RED](cleanup-docs-demo-red.txt), [GREEN](cleanup-docs-demo-green.txt) |
| Built-client browser regression | 41/41 PASS; no captured runtime exceptions or external origins | [JSON](cleanup-browser.json), [output](cleanup-browser.txt), screenshots/ |
| Preservation | 379 protected file hashes unchanged; 27 handlers and middleware equivalent; 27 moved module ASTs equivalent; two moved CSS files unchanged | [cleanup-preservation.json](cleanup-preservation.json) |
| Contract examples | All 236 HTTP/shell fenced blocks retained in the generated document | Same preservation record |
| Protected Git diff | Empty for tests, contracts, mock, archive, PA4 checks, schema/seed and supplied checker | [diff check](cleanup-git-diff-check.txt) |

The browser regression reuses the existing candidate checks through an isolated local copy, with PA6 output/temp paths and different ports. It exercises the built client against Express, including C1-C11, uploads, refusal reasons and session/restart handling. It is a regression run, not proof that the PA6 live-demo requirement to create both example applications from scratch has been rehearsed. Do not relabel it as a fresh-final-tag or official demo pass.

The build retains upstream React Router use-client bundler warnings; the build exits successfully. The new documentation drift RED is a deliberate local PA6 demonstration, not an old assistant incident or CI failure.

## Remaining PA6 preparation

- Arrange/rehearse creation of both example applications through the UI during the demo, while retaining the PA4 seed contract. Seeded A01/A02 alone do not satisfy that demonstration requirement.
- Prepare the lecturer's PA6 self-assessment PDF template, slides, recording and the one-per-team form. The template and examiner/team list have not been supplied.
- After actual operator review/authorization, publish the chosen demo commit, run evidence against that exact commit, and ensure no uncommitted code at the slot. This cleanup does not perform those release steps.
- Select actual W1-W4 evidence and genuine contribution shares without inventing historical checkpoints, human approvals or Tool: none tasks.

The source snapshot and verification helper scripts used for comparison remain ignored local scratch files; no private env, uploads or internal recovery snapshots were added to the product or evidence.
