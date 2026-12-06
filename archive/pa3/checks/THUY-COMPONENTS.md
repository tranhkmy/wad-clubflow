# Thuý component implementation — November 29, 2026

## Authorized scope and actual change

The user chose: `Chỉ viết component Thuý, để My nối auth/mock/router`. Implemented PublicCampaign/CampaignEditor, ApplicationForm/MyApplications/ApplicationDetail/ApplicantNotifications under Thuý's two feature directories, with local validation models and scoped CSS. No changes to src/app, src/shared, src/styles, features/auth, main, Vite config, package dependencies, docs/api or mock. No new role/session or endpoint caller is introduced.

## Checks actually run

- `node --test checks/pa3/thuy-model.test.mjs`: 7 tests passed. Covers incomplete draft versus publish, dates/quotas, request-field serialization and +07 conversion, PDF/5 MiB/300-word boundaries, slot validation, duplicate identity and multipart body fields.
- Chrome headless component harness: 61 assertions passed, including all six screens at 360/768/1280 CSS px, overflow/clipping/labels/44px targets/one-h1/no-skipped-heading checks, loading/retry/empty states, dynamic position removal, saved-response preview, publication errors/locks, duplicate pending mutations, PDF/size/word validation, value/file retention after 400/closed errors, existing-record opening, own-list search and explicit field rendering.
- No runtime exceptions and no /api requests from the harness. Synthetic callbacks exercise component state only; this is not a live mock run or C1–C11 integration test.
- Seven real full-content component screenshots in screenshots/thuy-component-*.png, captured from the test harness. Visual inspection of public mobile and editor desktop screenshots confirmed readable layout. These are component evidence, not final authenticated app-route screenshots.
- Separate Vite ES-library build of both new feature indexes succeeded (13 modules); output remains in ignored client/.tmp/thuy-component-build. This proves new, still-unrouted modules build. Standard npm run build also succeeded with the unchanged React Router use-client warnings; product dist remains the setup page.

## Checking-tool findings and corrections

Initial layout assertions reported 13 failures solely because Windows native vertical scrollbars reduced document.clientWidth by 15px; all overflow/clipping/label/target checks in that run were already clear. Repeated with Chrome's hidden native-scrollbar option to make measured CSS viewport widths exactly 360/768/1280 while still checking document.scrollWidth (no CSS overflow hiding was introduced). A newly added removal-test selector then had a JavaScript quoting error; fixed the test selector and completed the run. Neither issue is presented as an application bug or fictional runtime fix.

During component review, changed error-summary focus to occur on failed submission rather than on every keystroke, and kept the slot Retry button outside a disabled-error state. The final browser tests confirm retained typing focus and operable Retry. No earlier failed browser result is claimed for these review fixes.

## Reproduce

After npm ci in client/, from repository root:

```sh
node --test checks/pa3/thuy-model.test.mjs
node checks/pa3/thuy-components.browser.mjs
```

Browser script uses existing Chrome at its standard Windows path, or CHROME_PATH if set; adds no package. It prepares an ignored client/.tmp harness from checked-in test sources and fixture JSON read from contract examples, starts owned temporary Vite/Chrome processes and stops them afterward. Requires free ports 5181/9228 and existing installed browser/Node. It does not register routes, authenticate or implement a mock.

## Still pending

My's actual shared auth/API/mock/router wiring, cited product decisions, live contract run, C1–C11 integration, direct/reload/Back/role behavior and rendered app W3C checks. Components alone do not establish completed rubric flow steps. No commit/push was authorized or made in this task. Integration interface: docs/handoffs/thuy/COMPONENT-INTEGRATION.md.
