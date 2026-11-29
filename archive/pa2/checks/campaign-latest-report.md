# Latest Screen 1 evidence report

Version: simplified campaign page after removal of the redundant progress row and repeated copy. Sources were not modified during this evidence run. Captured on November 9, 2026 (Asia/Saigon); exact timestamp and SHA-256 source fingerprints are in campaign-latest-manifest.txt.

## Method

Executed checks/campaign-latest-check.txt from the repository root with existing Python Playwright and installed headless Microsoft Edge. Opened index.html directly via file URL. Each responsive screenshot used a fresh browser context with JavaScript disabled, viewport height 900px and full_page=True. Functional tests used isolated JavaScript-enabled storage; no user's regular browser state was changed.

## Responsive and static-content results

| Width | Document / scroll width | Right-edge offenders | Unlabelled fields | Action/nav targets below 44px | Minimum measured text | Screenshot |
| --- | --- | --- | --- | --- | --- | --- |
| 360 | 360 / 360 | 0 | 0 | 0 | 16px | [index-360.png](../screenshots/index-360.png) |
| 768 | 768 / 768 | 0 | 0 | 0 | 16px | [index-768.png](../screenshots/index-768.png) |
| 1280 | 1280 / 1280 | 0 | 0 | 0 | 16px | [index-1280.png](../screenshots/index-1280.png) |

All measured layout checks passed. Each page load has one h1 and visible student-preview position content. These automatic checks do not establish every visual or screen-reader accessibility property.

## Functional retest results

| Test | Result |
| --- | --- |
| Draft persists after reload | PASS |
| Preview reflects current edits without publication | PASS |
| Required field blocks publish and preserves host | PASS |
| Inverted dates blocked | PASS |
| Interview cutoff blocked | PASS |
| Invalid quota 0 | PASS |
| Invalid quota -1 | PASS |
| Invalid quota 1.5 | PASS |
| Valid campaign publishes locally | PASS |
| Published state restored | PASS |
| Editing returns to draft | PASS |
| Storage failure reported honestly | PASS |

Raw assertions: [campaign-latest-results.txt](campaign-latest-results.txt). Genuine functional screenshots: [required-field error](campaign-latest-required-error.png), [local Published state](campaign-latest-published.png). These functional screenshots use JavaScript enabled and are separate from the three required static screenshots.

## HTML validation

Submitted the current index.html to the official W3C Nu endpoint as text/html with UTF-8. Response: version 26.11.9; messages empty: **0 errors, 0 warnings**. Saved original response: [validator-index.txt](validator-index.txt).

## Limits

This report covers Screen 1 only. Screens 2/3 and end-to-end navigation await teammate integration. No whole-team completion, human review, manual Accessibility-pane inspection, physical-device test or new commit is claimed. Existing historical redesign evidence was preserved. No AI log was changed by this evidence task. If any source fingerprint changes, rerun the checks and refresh this evidence.
