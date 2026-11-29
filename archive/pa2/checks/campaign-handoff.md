# Screen 1 handoff

Open index.html directly. No network, build or frontend dependency is required. For enhancements, enable JavaScript. Data belongs only to campaign-local storage key clubflow.campaign.CF-2026-01.v1; remove that key to reset to the initial sample. Navigation does not generate applications.

Files created: index.html, js/campaign.js, campaign-prefixed checks and screenshots. Modified: styles.css (shared foundation, preserving spacing tokens), AGENTS.md, brief.md (actual supplied prompt and source summary). Other screens and README.md, PROTOTYPE.md, AI-LOG.md, SELF_ASSESSMENT_REPORT.md were not modified.

Integration: merge this branch's shared styles and add review.html/interview.html independently; reuse .app-shell, .sidebar, .main-content, .card, .button, .badge, .field, .two-columns, .notice. Active nav uses aria-current=page. Keep campaign CF-2026-01, club, dates and position quotas aligned with AGENTS.md. Shared selectors affect controls globally, so test teammate pages after merge.

Team follow-up: consolidate checks/campaign-ai-log.md into central AI-LOG.md; update PROTOTYPE.md with team identities and real screen behavior; complete self-assessment only after all three screens and nine screenshots exist; rename/copy campaign screenshots to rubric-required index-360.png, index-768.png, index-1280.png for final assembly; rename/copy campaign-validator-index.txt to validator-index.txt. Recheck all pages after integration. Keep screenshot evidence honest. No whole-team score or submission zip is produced in this scoped task.

Git: feature/campaign; base 4ef8163eb625653ea9c79ee7a2ec8dc7b34c2e2e. Changes left uncommitted; no push or invented history. Suggested reviewable commits: shared layout and campaign page; campaign actions; responsive/encoding checks and evidence; brief and rules. Since implementation is already complete in the working tree, do not claim these occurred earlier; stage deliberately and use actual authorship.

Pending human checks: review code and actual page, manual Accessibility pane and keyboard/screen reader review, physical-device inspection, teammate navigation and confirmed-state integration. Current tests cover only Screen 1. Backend publication, accounts and actual submission are outside this local prototype.
