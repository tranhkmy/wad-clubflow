# Campaign responsive checks - 2026-11-09

Executed in headless installed Microsoft Edge via existing Python Playwright, opening index.html directly via file URL with JavaScript disabled. No dependencies installed.

| Width | Document width / scroll width | Right-edge offenders | Targets below 44px | Minimum measured text | Result | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 360 | 360 / 360 | None | None | 16px | PASS | screenshots/campaign-360.png |
| 768 | 768 / 768 | None | None | 16px | PASS | screenshots/campaign-768.png |
| 1280 | 1280 / 1280 | None | None | 16px | PASS | screenshots/campaign-1280.png |

Layout changes from stacked mobile navigation/fields/cards, to three-column navigation/stages and paired fields at 768, to a left sidebar and main/overview grid at 1280. No overflow hiding is used. The long Vietnamese title is present and wraps. Initial screenshot exposed corrupted characters, corrected and retested (campaign-bug-fixes.md).

Raw output: campaign-browser-results.txt. Reproduce from repository root: python -X utf8 checks/campaign-browser-check.txt. Script uses the installed Edge executable path; adapt only that path on other machines. Outputs are genuine full-page screenshots and test logs. Visual inspection performed on the 360px and 1280px screenshots; 768px geometry checked automatically. Manual physical-device testing remains pending.
