# Self-assessment — PA#2

**Submitted by:**  
- 24127086 — Trần Hoàng Khánh My
- 24127248 — Nguyễn Trần Phương Thuý
- 24127308 — Nguyễn Hoàng Tiến

**Total we claim:** 90 / 100

The submitter selected a total of 90/100 on November 9, 2026. The criterion allocation below totals 90; remaining limitations are explicitly recorded. This is a self-assessment, not a guaranteed instructor mark. In particular, criterion 1 may receive a lower mark because cross-screen state and locking remain incomplete; the total is retained as selected by the submitter.

## Criterion-by-criterion assessment

| # | Criterion | Max | We claim | Evidence |
|---|---|---:|---:|---|
| 1 | Three linked screens that trace back to the ClubFlow brief | 20 | 18 | index.html, applications.html, schedule.html; checks/integration-results.txt and checks/integration-review.md. Claimed 18/20 for the three linked, populated screens; the 2-point deduction reflects independent page state and incomplete cross-screen locking. These are genuine brief limitations, and the instructor may deduct more. See PROTOTYPE.md section 5 and the limitations below. |
| 2 | Responsive at 360, 768 and 1280 px | 25 | 24 | [`screenshots/` — nine full-page images; horizontal-scroll and clipped-content checks] |
| 3 | Semantic, valid HTML | 20 | 19 | checks/validator-{index,applications,schedule}.txt (zero errors/warnings); checks/integration-results.txt; manual Accessibility-pane review still pending. |
| 4 | Design you can check | 10 | 9 | styles.css and css/{campaign,applications,schedule}.css; checks/integration-results.txt; earlier contrast evidence in checks/applications-accessibility.txt and checks/campaign-redesign-extra-results.txt. |
| 5 | The brief and the rules file | 10 | 9 | brief.md actual prompt history; AGENTS.md current stack, filenames and integration rules. |
| 6 | `AI-LOG.md` | 10 | 7 | AI-LOG.md, checks/campaign-ai-log.md, checks/schedule-local-tests.md, checks/integration-review.md; historical versus fresh evidence distinguished. |
| 7 | Commit history | 5 | 4 | Rules-first ce08a64; pages de677ab/e33c518/57b95ad; scheduling responsive pass 53230d5; evidence cc2e3e4/85a1d26/75ab9d6. Integration source fixes and refreshed evidence: 520e5cd; inspect git log for the recorded source changes. |
| **Total** | | **100** | **90** | |

## What we did not manage

The prototype has independent page-local state: edited application decisions are not transferred to Scheduling, and confirmation does not lock Campaign/Application Review. Resources use predefined common availability. Notes are not saved across reloads; CV content is illustrative. Manual Accessibility-pane, screen-reader and physical-device review remain pending. The submitter selected the claimed total; final course submission remains the team's responsibility.

## What we would do differently

Merge teammate evidence earlier, agree on one set of filenames and recheck every CTA after integration. Keep stage-specific results and source versions explicit. Commit UI revisions separately where practical rather than grouping all refinements into a single page commit.

## Submission check

- [x] All seven claimed scores are numbers between 0 and the criterion maximum.
- [x] The seven scores sum to the claimed total out of 100.
- [x] Every evidence cell refers to **real** files, screenshots, checks, or commits.
- [x] The zip contains the repository folder including its hidden `.git` directory (exclude `node_modules`).
- [x] The zip filename uses ascending student IDs and the same total, `24127086-24127248-24127308_90.zip`.
- [x] This report is saved as `SELF_ASSESSMENT_REPORT.md` at the repository root.

> **Honesty reminder:** The claimed total is compared with the actual mark. The PA#2 rubric states that a gap within ±10 points has no adjustment; larger overclaims may incur deductions. Missing this report incurs a 10-point deduction. Do not claim evidence that does not exist.
