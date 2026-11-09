# Campaign functional checks - 2026-11-09

Executed on file URL in installed Microsoft Edge with JavaScript enabled. Isolated browser contexts; no user browser storage changed. See campaign-browser-check.txt for exact executable steps and campaign-browser-results.txt for raw assertions.

| ID | Steps | Expected | Actual | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Change name, save draft, reload | Name retained; state Draft | Assertion satisfied | PASS | campaign-browser-results.txt |
| C02 | Edit name and open Preview Campaign | Preview updated; no publication | Assertion satisfied | PASS | campaign-browser-results.txt |
| C03 | Empty campaign name and publish | Required error; host retained | Assertion satisfied | PASS | campaign-browser-results.txt / campaign-required-error.png |
| C04 | Close September 30 with opening October 1 | Date range blocked | Assertion satisfied | PASS | campaign-browser-results.txt |
| C05 | Set closing to November 10 | Interview cutoff blocked | Assertion satisfied | PASS | campaign-browser-results.txt |
| C06 | Quota 0 and publish | Blocked | Assertion satisfied | PASS | campaign-browser-results.txt |
| C07 | Quota -1 and publish | Blocked | Assertion satisfied | PASS | campaign-browser-results.txt |
| C08 | Quota 1.5 and publish | Blocked | Assertion satisfied | PASS | campaign-browser-results.txt |
| C09 | Restore valid sample, publish | Published local state; no errors | Assertion satisfied | PASS | campaign-browser-results.txt / campaign-published.png |
| C10 | Reload published local campaign | Published restored | Assertion satisfied | PASS | campaign-browser-results.txt |
| C11 | Edit description after publication | Draft state | Assertion satisfied | PASS | campaign-browser-results.txt |
| C12 | Inject storage denial, save draft | Explicit failure; no false save | Assertion satisfied | PASS | campaign-browser-results.txt |

| C13 | Follow Applications navigation | Open teammate review.html | Target absent in this checkout | BLOCKED | git file inventory; integration pending |

No backend or cross-screen synchronization is claimed. Published means locally demonstrated prototype state. Original sample Draft and Screen 2's later published sample are explicitly distinguished. No confirmed schedule scenario is represented, so campaign remains editable; teammates must implement read-only behavior when integrating a confirmed scenario. Invalid input never replaces valid fields.
