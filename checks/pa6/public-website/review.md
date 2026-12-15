# Public website verification — December 15, 2026

Source: uncommitted working tree based on `01324b62b5b9612060eea6bd90290f10133b531f`, including the pre-existing PA6 source reorganization and PA5 dossier changes. Runtime: Node v24.17.0, installed Vite/React/Express/PostgreSQL dependencies, Microsoft Edge via cached Playwright. This is a local source/build review, not a committed-source replay, final tag, human acceptance, remote CI, package or submission.

## Results

- `npm run format:check`: exit 0, retained in `format.txt`.
- `npm run lint`: exit 0, retained in `lint.txt`.
- `npm test`: exit 0; original 84 tests, 84 pass, 0 fail, 0 skipped, 0 todo; 82.7 seconds. Executed during this task before final frontend-only menu/artwork/metadata refinements. The terminal run was observed directly; a reconstructed raw test transcript is not supplied. No server source or original test was changed by this task.
- `npm run build`: exit 0, retained client/dist rebuilt. Vite emits the existing React Router `use client` module-directive warnings. These warnings do not cause a failed build.
- `npm run docs:api:check`: exit 0, retained in `docs.txt`. Architecture introduction updated through its generator; canonical contracts unchanged.
- `git diff --check`: exit 0. Git also reports existing LF/CRLF checkout advisories on documentation.
- Final built-site review: 20 behavior/layout checks pass; 16 axe-core 4.10.3 scans (four routes × 1440/768/390/320px) report zero WCAG 2 A/AA and 2.1 AA violations. Actual results are in `browser-review.json` and `browser-review.txt`.
- Protected-file comparison: `protected-review.json` records the original tests, contracts, mock, archives, supplied checker and tracked PA4 evidence compared against HEAD, distinguishing line endings from content changes.

## What the browser run proves

The production preview serves the built client. Its browser API requests are forwarded unchanged to the real Express `createFixture` helper's ephemeral listener. That existing helper creates a random `cf_auth_<uuid>` PostgreSQL schema, synthetic accounts/CVs and temporary upload directory, then disposes them in `finally`. The normal application's schema/campaign is not seeded, reset, submitted to or changed. An initial read-only smoke against the ordinary local API also rendered its actual closed campaign correctly.

The final run checks three primary navigation links and a separate sign-in action, the local DM Sans font, desktop header measurement, responsive overflow/headings, mobile menu selection/Escape/focus, published campaign data, real Applicant login and selected-position return, existing own-application route and signed-in workspace access. It does not submit an application.

500/retry, 404/no campaign, a defensive draft response, closed recruitment and delayed loading use explicit synthetic response interception after the real API checks. These are UI state demonstrations, not backend failure incidents. Public requests carry no Authorization header. Reduced-motion disables transitions and no JavaScript exception was captured.

ClubFlow desktop and mobile screenshots are retained under `screenshots/`. They contain synthetic fixture data. Headspace reference screenshots stay in ignored local scratch storage and are not shipped as site assets.

## Reproduction

Run the normal preview (`npm --prefix client run preview`). Supply a local disposable database configuration in the same way as HARNESS. The review uses the existing fixture helper and never calls ordinary server seed. Playwright and axe are verification tools only, not added application dependencies. Point `CLUBFLOW_PLAYWRIGHT` at an installed Playwright module and `CLUBFLOW_AXE` at a local axe-core 4.10.3 script; this session used cached Playwright with Edge and an ignored `.tmp/public-design/axe.min.js` file. From the repository root:

```sh
node --env-file=server/.env --env-file-if-exists=server/.env.test checks/pa6/public-website/browser-review.cjs
```

The script expects preview port 4173 and Edge's `msedge` channel. Results overwrite only this task's browser artifact. Original server tests and historical evidence are not modified.

## Limits and review notes

Automated axe scans are not a complete accessibility certification. No physical-device, Safari/Firefox, screen-reader or human sign-off is claimed. Core desktop/mobile composition was visually inspected against the rendered reference; proprietary Apercu was deliberately replaced by licensed DM Sans, as documented in DESIGN.md. About copy is original proposed editorial content, without invented club history or product-owner approval.

The first scratch browser attempt timed out because its locator searched for “Open menu” after the button correctly changed to “Close menu”. The locator was corrected; it was a review-script problem, not a product incident or a weakened assertion. A subsequent scratch-file encoding setup error was also corrected before successful verification. No RED/checkpoint history or CI incident was invented.

No commit, amend, push, PR, tag, ZIP or submission was performed. Existing teammate/source organization and archival records remain separate from this website work.
