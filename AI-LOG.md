# ClubFlow - Team AI Usage Log

Course: CSC13008. Repository: https://github.com/tranhkmy/wad-clubflow.

PA2 and PA3 entries below were restored on December 7, 2026 from the preserved archive/pa3/AI-LOG.md snapshot, which already includes the PA2 contributions. Their recorded text and historical limits remain unchanged. Archive files are preserved; their original dates do not become new test or implementation claims. PA4 tasks follow under ## PA#4. The current foundation completion record identifies its actual recording date and source evidence.

## PA#2

## Campaign implementation and revisions

Tool: Codex. Actual requests and executed implementation checks are preserved in [checks/campaign-ai-log.md](archive/pa2/checks/campaign-ai-log.md) and brief.md. Files: index.html, styles.css, css/campaign.css, js/campaign.js, assigned brief/rules and campaign evidence. Changed: static campaign form, browser-local draft/publication, preview, responsive dashboard; later user-requested compaction and removal of redundant progress cards. Found/corrected: Unicode corruption caught visually; error-summary focus outline; exact evidence and limitations are in the linked campaign record. User's separate personal revision log is not included in this repository upload.

## Scheduling implementation

Scheduling history is in commits 57b95ad, 53230d5 and 85a1d26. Supplied Screen 3 instructions are in brief.md; actual recorded tests are in checks/schedule-local-tests.md. Files: schedule.html, css/schedule.css, js/schedule.js and scheduling evidence. This summary references existing records and does not invent a missing tool identity or human review.

## Original Application Review contribution

The following entry is preserved from the teammate's supplied log. Its evidence was subsequently integrated from origin/feature/application (75ab9d6, de6b8c8). Historical results refer to that checkpoint; later changes have fresh integration evidence below.

### Log #03 – Screen 2: Application Review

**Date:** 2026-11-09
**Team Member:** Nguyễn Hoàng Tiến
**AI Tool:** OpenCode coding agent (model claude-haiku-5-5)
**Feature:** Application Review (applications.html, css/applications.css, js/applications.js)

**Purpose:**

Build Screen 2 from the team's prompt2.md, which combines the ClubFlow brief, the PA#2 rubric and the repository rules.

**Prompt Used:**
Build applications.html for ClubFlow, screen 2 of 3: Application Review. Build only this page, its CSS and its JavaScript. Do not build index.html or schedule.html. Link to them only.

CONTEXT
ClubFlow is a club recruitment prototype for CSC13008 PA#2. The main flow is index.html (Create Recruitment Campaign) -> applications.html (Application Review) -> schedule.html (Interview Scheduling). The Club Executive reviews the applications for one campaign, marks each one Shortlisted or Rejected, and continues to scheduling with the shortlisted applications.
Read ClubFlow-final-project-brief.pdf and PA2-rubric-responsive-prototype.pdf before implementation.

STACK AND FILES
- Plain HTML5, plain CSS, and one JavaScript file: js/applications.js. No framework, no npm, no build step, no CDN, no external fonts, no new dependency. No other JavaScript framework.
- Load styles.css first (the shared design system in the repository root), then css/applications.css (this page only). This follows AGENTS.md. Do not create css/common.css.
- Put all page-specific rules under a page class on <body>: class="applications-page". Do not use generic selectors that could affect the other screens.
- Add any CSS setting not in styles.css to css/applications.css.
- No inline style attributes. No onclick attributes.
- Static pages must open without a build step.

PA#2 RULES (strict, from the PA#2 rubric)
- Static page: every page must show all its content with JavaScript turned off. Summary counts, all 8 applications, all 8 detail blocks, all statuses and all notes are plain HTML. JavaScript only adds behaviour; it never creates or renders the content. Do not generate the page or its rows with JavaScript.
- Every link or button that moves along the main flow opens the next page. Links to other pages are <a href> to a relative file name (applications.html, not /applications.html, not a folder). No href="#" on the main flow.
- An action is a <button type="button">. Going to another page is an <a href>. A button with onclick does nothing when JavaScript is off, so none is used.
- Links and buttons must not lead to a missing file or to #.
- Relative links only.

DESIGN TOKENS (already defined in the :root block of styles.css; use these names, do not redefine them or add a second :root block)
- --color-accent: #2563eb (primary; white text on it passes 4.5:1).
- --color-bg: #f8fafc (page background); --color-surface: #ffffff (cards, table, detail blocks).
- --color-text: #111827 (body text).
- --color-muted: #43556a (secondary text; passes 4.5:1 on white and on --color-bg).
- --color-success: #166534 (text on white; passes 4.5:1). Use it for the Shortlisted status text only.
- --color-border: #c8d0da (borders).
- Disabled buttons and controls: use the existing rule in styles.css (button:disabled: background #eef2f6, text #43556a). Do not restyle it.
- Existing button rules in styles.css (button, .button, button.button-primary) are reused. Do not restyle them. The "Continue to Interview Scheduling" link uses the .button class plus one rule in css/applications.css that sets its background to var(--color-accent) and its text to white.
- Font: Arial, sans-serif (already set on body in styles.css).
- Spacing: use only the existing custom properties --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-6: 24px; --space-8: 32px; --space-12: 48px. No other spacing values.
- Body text 16px or larger, including table text. Text and button contrast at least 4.5:1.
- Mobile first. Base styles are for 360px wide, one column. Use @media (min-width: 48rem) for 768px and @media (min-width: 80rem) for 1280px.
- No fixed widths on layout containers; use max-width and percentages.
- No !important in your CSS.
- Do not use overflow: hidden or overflow-x: hidden on html, body or any wrapper to hide overflow. The only allowed scroll container is the table wrapper, which uses overflow-x: auto.
- img and svg: max-width: 100%; height: auto.
- Every button and every standalone link is at least 44px tall at 360px. Links inside a sentence are exempt.
- One most important element: the "Continue to Interview Scheduling" link is the only filled, primary-coloured control on the page. Shortlist, Reject and the other controls are secondary (outlined or plain).

SEMANTICS AND VALIDITY
- <!DOCTYPE html>, <html lang="en">, <meta charset="UTF-8">, <meta name="viewport" content="width=device-width, initial-scale=1">.
- <title>Application Review · ClubFlow</title>.
- The top bar says "Application Review". It must NOT say "Create Recruitment Campaign" and must NOT say "DRAFT" or "DRAFT MODE".
- Landmarks: <header> (site name and nav), <nav aria-label="Main">, <main>, <footer>.
- Exactly one <h1>: "Application Review". Use <h2> for sections. Use <h3> for each application's heading inside the detail blocks. Never skip a heading level.
- Navigation: "Create Recruitment Campaign" -> href="index.html"; "Application Review" is the current page and has aria-current="page"; "Interview Scheduling" -> href="schedule.html".
- Every input and select has a visible <label> with a for attribute that matches its id.
- The applications table has a <caption> and <th scope="col"> headers.
- Do NOT include Dashboard, Settings, Help, Log out, or any other link outside the three screens.
- Do NOT use these words anywhere on the page: "verified", "Verified", "100%", "credentials", "lorem ipsum", "DRAFT", "© 2025", "Privacy Policy", "Terms of Service", "Support Center".
- The footer reads only: "ClubFlow · Tech & Media Club · Recruitment 2026".

DATA (use exactly; do not change names, IDs, numbers or statuses)
- Campaign: ClubFlow Recruitment 2026 (CF-2026-01), host Tech & Media Club.
- Application period: October 1-30, 2026. The period is closed.
- Interview date: November 10, 2026, 09:00-12:00, 20-minute interviews. Show this as one campaign detail line in the header, and nowhere else. Do not show any other interview date.
- Applications are sample submissions received during the published campaign. The page must not say or imply that opening it creates applications.
- Summary cards: Total applications 8; Unique applicants 7; Shortlisted 5; Rejected 3; Pending 0.
- Positions and quotas: Content Member 3; Graphic Designer 2; Event Coordinator 3.
- Applications:
  A001 | Nguyễn Minh Anh | Content Member | Shortlisted
  A002 | Trần Quốc Bảo | Graphic Designer | Shortlisted
  A003 | Lê Hoàng Nam | Event Coordinator | Shortlisted
  A004 | Phạm Ngọc Hà | Content Member | Shortlisted
  A005 | Võ Thanh Tùng | Graphic Designer | Shortlisted
  A006 | Đặng Mỹ Linh | Event Coordinator | Rejected
  A007 | Bùi Gia Hân | Content Member | Rejected
  A008 | Nguyễn Minh Anh | Graphic Designer | Rejected
- A001 and A008 are the same student applying for two different positions. A decision on one does not change the other.
- Interviewers are not shown on this page, so no interviewer name appears here.

LONG ITEMS (the page must not break with long text; the rubric asks for at least one long Vietnamese name or title)
- Long Vietnamese title: the <p> under the h1 reads exactly "Xét duyệt hồ sơ ứng tuyển cho chiến dịch ClubFlow Recruitment 2026 của Câu lạc bộ Tech & Media, gồm các vị trí Content Member, Graphic Designer và Event Coordinator." It wraps on every width.
- Long CV file name: CV_NguyenThiPhuongThaoHoangNgocAnh_A001_Final_2026.pdf for A001. It has no spaces and must wrap, not overflow, at 360px (overflow-wrap: anywhere).
- A001's motivation statement is about 250 words.
- Applicant names stay exactly as in the data.

DETAIL BLOCK FOR EACH APPLICATION (all 8 visible with JavaScript off)
- Each block has id="a001" to id="a008" (lowercase of the application ID).
- Application ID, applicant name, position, and a status text (Shortlisted or Rejected). The status is plain text in the HTML.
- CV: plain text with the file name and size, for example CV_NguyenMinhAnh_A001.pdf, 1.2 MB. It is not a link.
- Motivation statement: realistic English text. A001's is about 250 words. The other seven are 60 to 120 words. No statement is over 300 words. Do not show a word count.
- Internal reviewer note, visible to the Executive: for example "Strong writing sample. Recommended for interview."
- Two buttons: "Shortlist" and "Reject". Each is <button type="button" disabled> with JavaScript off. Under the buttons, one <p class="js-note"> reads: "Shortlist and Reject need JavaScript. With JavaScript off, the status shown is the status in this page's sample data, and no decision is recorded."
- "Continue to Interview Scheduling" is a link <a href="schedule.html"> styled as the primary button. Place it once, under the table, outside the detail blocks.

LIST CONTROLS (search, filter, sort, pagination, CSV export; these are features the brief gives Screen 2)
- Search: <label for="search">Search by name or ID</label> and <input id="search" type="search">.
- Status filter: <label for="status-filter">Status</label> and <select id="status-filter"> with options All, Shortlisted, Rejected.
- Sort: <label for="sort">Sort by</label> and <select id="sort"> with options ID, Name.
- Pagination: with JavaScript off, the text reads "Showing all 8 applications" and the Previous and Next buttons are <button type="button" id="prev"> and <button type="button" id="next">, both disabled. With JavaScript on, the text updates to "Page 1 of 2" (5 rows per page).
- Export CSV: <button type="button" id="export">Export CSV</button>.
- With JavaScript off, every list control is disabled, and one <p class="js-note"> reads: "Search, filter, sort, pagination and CSV export need JavaScript. With JavaScript off, all 8 applications are shown." With JavaScript on, the note is hidden and the controls are enabled.
- No control on this page leads outside the three screens. None of them navigates.

LAYOUT
- 360px: one column. Summary cards wrap. The table sits inside a wrapper with overflow-x: auto. Long text wraps with overflow-wrap: anywhere. Detail blocks stack below the table.
- 768px: summary cards in one row of up to five.
- 1280px: table on the left, the detail blocks on the right. Both stay visible. No drawer that hides content.
- Each table row links to its detail block with <a href="#a001"> (and the same for each ID). Each target id exists. Use scroll-margin-top so the heading is not hidden under the top bar.

JAVASCRIPT (js/applications.js, only adds behaviour)
- On load, remove the disabled attribute from every Shortlist, Reject and list control, and set the hidden attribute on every .js-note.
- Shortlist sets that application's status text to Shortlisted. Reject sets it to Rejected. Each change affects only that application. Both update the summary counts (Shortlisted, Rejected, Pending) on the page. Show a feedback line (aria-live="polite") such as "A001 set to Shortlisted for this page only. It is not saved."
- Search matches the name or ID. Status filter shows All, Shortlisted or Rejected. Sort orders the rows by ID or name. Pagination shows 5 rows per page with JavaScript on. The page-number text updates.
- Export CSV downloads the currently visible rows as a CSV file generated in the browser. No network request.
- Use addEventListener. Do not use onclick attributes.
- Nothing is saved across reloads. Do not use localStorage. Do not write to any key used by another screen.

CONSTRAINTS (from the Prompt 1 brief, the repository rules and the rubric)
- Work only on this page: applications.html, css/applications.css, js/applications.js, applications evidence and the Screen 2 part of the documentation.
- Do not modify index.html, schedule.html, css/campaign.css, css/schedule.css, js/campaign.js, js/schedule.js, SELF_ASSESSMENT_REPORT.md, or any other teammate's file or evidence.
- Do not modify styles.css. Do not change its token values or its button rules. If a shared change is needed, stop and report it in the final message. Do not apply it.
- Before changing any existing file, read it and check its contents.
- Check git status and the current branch before any change. Work on the branch the team assigned to this screen (for example feature/applications), not on another member's branch. Do not force-push or overwrite remote work.
- Do not fabricate. Do not invent prompts, screenshots, test results, bugs, fixes, Git commits or validator results. Do not claim a check passed unless you ran it on this page.
- Do not create placeholder pages for index.html or schedule.html. If schedule.html does not exist yet, keep the link and mark the end-to-end navigation test BLOCKED until the team merges.
- Record the actual prompt you were given, the tool and the date in AI-LOG.md (Screen 2 section). Record generated and modified files, the human review, bugs and fixes, and the checks you ran.
- Motivation statements are AI-generated. A human must count each one with a word counter (300 words maximum) and check the text is realistic. Record the result.

CHECKPOINTS (run in order; save evidence as you go)
A. Before coding:
  1. Run git status, git branch and git log --oneline -5. Record the branch and commit hash.
  2. Write the implementation plan to checks/applications-implementation-plan.md.
  3. Start the Screen 2 section of AI-LOG.md with the prompt, tool and date.
B. After the first build (JavaScript off, 1280px): capture checks/applications-initial-1280.png. Record files created, features implemented, known limitations and early observations in checks/applications-implementation-plan.md. If browser tools are unavailable, record PENDING MANUAL CAPTURE and give instructions. Do not invent a screenshot.
C. Responsive testing: test at 360, 768 and 1280 px, JavaScript off. Save the nine full-page screenshots in screenshots/ (applications-360.png, applications-768.png, applications-1280.png, and the same names for the rest, as in VERIFICATION). Save the actual results in checks/applications-responsive-tests.md. Never mark PASS without running the test.
D. Functional testing (JavaScript on). Save in checks/applications-functional-tests.md. For each test record: test ID, steps, expected result, actual result, PASS / FAIL / NOT TESTED / BLOCKED, and evidence path. Required tests: Shortlist A001 changes only A001; Reject A008 leaves A001 unchanged; counts update after each decision; search by name and by ID; status filter; sort by ID and by name; pagination 5 rows per page and page text; Export CSV contents match visible rows; Continue link (BLOCKED until schedule.html exists); nothing persists after reload.
E. HTML and JavaScript-disabled testing: upload applications.html to the W3C checker using File upload (not Text input). Save the result as checks/validator-applications.txt or validator-applications.png. Disable JavaScript and reload. Verify all 8 applications, 8 detail blocks, statuses, notes and the Not wired controls are visible, and the page is not an empty shell. Save results in checks/applications-no-js-test.md. Do not claim zero errors unless the validator actually ran.
F. Bug fixes: for each genuine bug, before fixing record the reproduction steps, capture the issue if visible, and record the AI fix prompt. After fixing, retest and capture the result. Record in checks/applications-bug-fixes.md with files like checks/applications-bug-001-before.png and checks/applications-bug-001-after.png. Do not fabricate bugs or evidence.
G. Commits: one commit for the page, one for the responsive pass, one for tests and evidence. Each commit message says what changed. Use your own git user.name and user.email. Record real commit hashes only.

VERIFICATION (run each check and report only the results you actually ran)
- JavaScript off: all 8 applications, 8 detail blocks, statuses, notes and list controls are visible. Continue link is present.
- JavaScript on: search, filter, sort, pagination, CSV export, Shortlist and Reject each work.
- At 360, 768 and 1280 px, in the browser console:
  document.documentElement.scrollWidth > document.documentElement.clientWidth must print false.
  document.documentElement.clientWidth must print the width you set.
  [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth) must print []. Elements inside the table's scrolling wrapper are the only allowed exception.
- At 360 px, every standalone button and link is at least 44px tall.
- Screenshots: DevTools device toolbar, set the width, JavaScript off, then the three-dot menu and "Capture full size screenshot". Save as screenshots/applications-360.png, screenshots/applications-768.png, screenshots/applications-1280.png.
- W3C validator: upload applications.html using the File upload option. Result must be 0 errors. Save the result as checks/validator-applications.txt or validator-applications.png. Do not use Text input for this static page.
- Accessibility pane: one h1; landmarks header, nav, main, footer present; every input and select has a label.
- Final review: list every deliverable and confirm it exists. Check no file outside this page's scope was changed (git diff --stat).

OUTPUT
- The full applications.html, css/applications.css and js/applications.js.
- Any change you made to styles.css, or a statement that none was made. If a shared change is needed, describe it and do not apply it.
- The exact text for PROTOTYPE.md sections 4 (Design choices) and 5 (Not wired yet) for this page. Write it as text to paste. Do not write PROTOTYPE.md. Section 4 must include the drawer decision: the brief asks for a drawer beside the list; this page uses a side column at 1280 px and stacked blocks below, with all details visible, because a drawer that hides content would break the rule that every page shows its content with JavaScript turned off. Section 5 must list the list controls and the Shortlist and Reject buttons as wired with JavaScript only.
- The filenames and results of every checkpoint.
- A list of anything you could not verify, and any BLOCKED items (for example the schedule.html link until the team merges).
- Do not claim a check passed unless you ran it.
**AI Response Summary:**

Created applications.html, css/applications.css and js/applications.js. Did not change styles.css, index.html, css/campaign.css or js/campaign.js.

**Actions Taken:**

- Accepted: the page structure, the sample data from prompt2.md, the disabled Shortlist/Reject buttons with the JavaScript notes, the disabled list controls, and the side-column layout at 1280 px.
- Changed after a failed check: the ID cells wrapped as "A00 / 1" at 360 px. Set white-space: nowrap on the ID cells.
- Changed to meet the word count: A001's statement was 196 words against the prompt's "about 250". Added two sentences; the count is now 253. The other seven are 61 to 109 words.
- Changed to meet the forbidden-word rule: the page contained the word "draft" in four applicant statements. Reworded all four.
- Rejected: nothing was rejected. The prompt's rules were followed as written.

**Testing and Verification:**

- W3C Nu validator, run on the final applications.html as a multipart file upload (file= field) to validator.w3.org/nu, the endpoint the web upload form uses. Result: 0 errors. Saved as checks/validator-applications.txt. The browser upload form UI was not used.
- Headless Edge with DevTools Protocol, 360 / 768 / 1280 px, JavaScript off and on: no horizontal scroll, no content past the right edge outside the table wrapper, no standalone control under 44 px, smallest text 16 px, viewport meta present. Results: checks/applications-responsive-tests.md.
- 16 functional tests, JavaScript on, 1280 px: all PASS (includes Reject A001 and Shortlist A001 checking that A008 does not change). Results: checks/applications-functional-tests.md.
- JavaScript-off check: all 8 applications and 8 detail blocks visible. Results: checks/applications-no-js-test.md.
- One earlier attempt to take JavaScript-off screenshots with a command-line flag was invalid: JavaScript still ran. This was a checking-tool problem, not a page problem. Redone with DevTools script execution disabled.

**Evidence:**

- Screenshots: screenshots/applications-360.png, applications-768.png, applications-1280.png (JavaScript off, full page).
- Validator: checks/validator-applications.txt.
- Related files: applications.html, css/applications.css, js/applications.js.
- Accessibility tree and contrast: checks/applications-accessibility.txt. CSV export downloaded and saved as checks/applications-export-page1.csv. Initial 1280 px screenshot: checks/applications-initial-1280.png (current version, not a first-build capture).

**Final Outcome:**

Screen 2 is built and passes the automated checks above.

---


## Integration corrections - November 9, 2026

Tool: Codex. User request (English translation): "index.html still has review.html and README line 15; pull the latest code and fix the remaining errors you identified."

Changed: pulled remote branches and fast-forwarded the local checkout to de6b8c8 to integrate the missing Applications evidence. Corrected Campaign CTA and README/rules filenames; restored complete three-screen PROTOTYPE.md after the newer branch had reinstated scaffold sections; added sample submission timestamps, readable illustrative CV disclosures and editable Executive notes; blocked scheduling continuation for zero shortlisted applications; raised Scheduling helper/ID text to 16px. Source functionality remains a static prototype with documented page-local state boundaries.

Rejected: fabricating real student CVs, claiming server persistence or cross-page synchronization, rewriting historical prompts/test results, or claiming the self-assessment has team approval. New CV/timestamp content is explicitly illustrative. Personal Thuy_AI-LOG.md was not edited.

Verification: nine full-page no-JavaScript screenshots refreshed; viewport/overflow/link/label/target checks passed. Browser assertions passed for CV disclosure, note editing, zero-shortlist block and restored navigation. Official W3C Nu returned zero errors/warnings on all three updated pages. Evidence: checks/integration-results.txt, checks/integration-review.md and current validator files/screenshots. Remaining manual review and cross-screen state limitations are listed in PROTOTYPE.md. No human review or commit/push is claimed for these uncommitted integration edits.

## PA#3

### 2026-11-29 — Repository preparation and plan review

Tool: Codex. Request: exact user prompt is recorded in `brief.md`, PA3 section.

Changed: preserved the original PA2 self-assessment byte-for-byte in `docs/pa2/`; replaced the root report with an unscored PA3 draft; created a pending-decision FRONTEND.md; updated README and the stale static-only .gitignore comment; annotated the implementation plan with the observed baseline, missing source files, decision status and current scheduling caveat. Preserved PA2 source and earlier log/prompt history. Added the PA3 setup review and evidence reading guide.

Rejected: carrying PA2's 90/100 or checked archive claims into PA3; inventing rubric weights, approvals, credentials, test results or missing course files; installing libraries or implementing contracts/mock/client during this documentation setup. No commit, push or PR was made. The requested work is kept as a reviewable diff under the rule requiring explicit Git authorization; no historical checkpoint was fabricated.

Checks: inspected Git status/history, repository files, .gitignore, plan, README, PROTOTYPE, self-assessment and prompt/log records. Initial shell calls did not enter the repository due to access denial; subsequent reads used explicit authorized repository access. These were tooling failures, not application test results. Final document and preservation checks are recorded in `checks/PA3-SETUP-REVIEW.md`. PA3 runtime, contract, build, browser and validator checks remain untested because their implementation/tool inputs are absent.


### 2026-11-29 — Cross-check the plan against supplied assignment sources

Tool: Codex. Request: source cross-check prompt and four file paths in `brief.md`.

Changed: read the rubric and final brief via pdftotext, and the checker README/source; reported mismatches in brief replacement, exact PA#3 log heading, product-owner citation authority, checker prerequisites, example lifecycle ordering, scheduling rules, endpoint inventory and C9 checks. This review turn changed no files.

Rejected: beginning app implementation before the requested cross-check; treating a checker PASS as browser-flow proof; treating team product proposals as approved owner answers. No runtime or checker PASS claimed.

Checks: compared the plan and setup drafts with rubric sections What you hand in, FRONTEND, criteria 1–9, and final brief sections 3–6. Source inspection confirmed the checker has no offline-only mode, sends examples in one stateful run, reads the actual Demo accounts table, and reports value differences as notes by default. Contract/mock are absent, so live verification was not run.

### 2026-11-29 — Apply cross-check corrections to setup documentation

Tool: Codex. Request: user replied `ok` to the cross-check findings; actual request sequence in `brief.md`.

Changed: revised the plan against official sources, added confirmed criterion maxima and deadline, replaced the expired timetable with dependency gates, clarified unresolved lifecycle/endpoint decisions, first-available scheduling fixtures and C9 prerequisites. Replaced root brief with PA3 requests, preserved the committed PA2 brief unchanged under docs/pa2, and used the exact `## PA#3` log heading. Updated README, FRONTEND, self-assessment and setup review to distinguish external source availability from files still absent in the repo.

Rejected: the previous setup's choice to append PA3 to a PA2 root brief, its `## PA3` heading, and the plan's pre-mock checker gate; these were caught by the supplied rubric and checker source. Corrected documentation does not invent runtime failures, implementation commits, product-owner answers or passing app checks. Kept technical choices pending and claimed scores unassessed.

Checks: documentation/preservation/diff checks recorded in checks/PA3-SETUP-REVIEW.md. No contract, mock, client, dependencies or Git history were changed. Runtime, contract execution, browser, build and rendered HTML checks remain untested.

Preservation follow-up: byte comparison caught CRLF/LF differences between the copied PA2 report and its Git blob. Verified identical text after newline normalization and saved the exact HEAD blob; the repeated byte comparison passed. This is an archive verification fix, not a PA3 application test.


### 2026-11-29 — Runnable scaffold and three-member work allocation

Tool: Codex. Actual requests and user-selected BrowserRouter/plain CSS are recorded in brief.md.

Changed: created a buildable Vite/React client without endpoint callers; selected router and locally bundled CSS; added both proxies, package-lock and dist. Copied original checker/README and official PDFs. Added planning-only API/mock workspaces and docs/TEAM-WORK.md with named steps, contracts/fixtures, feature folders and handoffs for all three members. Updated setup status and run instructions.

Rejected: inventing approved demo accounts/product answers, implementing a mock before contract review/commit, showing fake campaign/role data, treating empty folders as finished features, adding optional libraries, creating commits without request or claiming that build/HTTP tests validate the C1–C11 flow.

Checks: npm metadata/Node compatibility; npm install, clean npm ci and production builds succeeded. Build warnings about React Router use-client directives retained. Eleven actual dev/preview/proxy/preservation checks passed with temporary services stopped afterward; checker syntax and byte-copy checks passed. Evidence: checks/PA3-SCAFFOLD.md and checks/pa3-scaffold-checks.json. Browser/main-flow/contract execution/validator tests remain untested. No human approval of member ownership, Git commit, push or PR is claimed.


### 2026-11-29 — Thuý campaign/applicant contract-first slice

Tool: Codex. Request: user identified themself as Thuý, asked to do their part, and accepted the proposed demo accounts/error envelope for this review; exact text in brief.md.

Changed: added eight draft endpoints across campaign, submission/own applications and notifications; defined fields/types/limits, roles, success/error shapes, 14 scenario-labelled request/answer blocks, draft account table and handoff/state ledger. Updated partial-contract status without claiming other owners' agreement or implementation.

Rejected: treating the startup published/A01/A02 scenario and draft-save examples as an already valid global sequence; overlooking new-vs-duplicate precedence in the closed example; hard-coding auth/availability/CV endpoints before the other owners define them; inventing product-owner wording or a test-only reset API. Contract-design review caught these issues before any caller/mock implementation. They remain explicit shared decisions rather than fabricated runtime fixes.

Checks: official parser functions in an isolated temporary static audit parsed 8 indexed endpoints/14 pairs, JSON, curl/account references, error envelopes and limited applicant-safe response checks; rerun issues:[]. A custom escape predicate initially produced false positives and was corrected after inspecting actual backslash counts. Generator length/newline failures were also corrected; none is presented as a browser bug. Preservation and link checks in checks/PA3-THUY-CONTRACT.md passed. Official checker file unchanged. No live checker/build/browser/validator rerun or commit/push/PR. API Changes entries describe all actual draft changes; mock untouched.


### 2026-11-29 — Organize folders for PA3

Tool: Codex. Request: exact user prompt in brief.md, `ê tổ chức folder lại theo pa3 đi`.

Changed: moved static prototype/assets and PA2 checks/screenshots/docs into archive/pa2; moved current plans to docs/planning, Thuý handoff/ledger to docs/handoffs/thuy, and PA3 evidence to checks/pa3. Updated current relative links, documentation map and root README; kept required submission files/checker/client/API/mock paths. Added relocation manifest and checks. Historical paths in retained transcript text refer to their original checkpoint; PA2 files are now resolved from archive/pa2.

Rejected: deleting PA2 evidence, rewriting historical results, leaving root index.html that could be mistaken for the React app, moving required submission documents away from root, or changing API behavior during organization. API Changes records link-only edits. No commit/push/PR.

Checks: pre/post-move SHA256 matches for all 81 archived PA2 files; HTML resource/navigation and current Markdown-link checks, required-path/ignore/checker preservation checks. Initial link scan ran before this report existed and was repeated after writing it. Build and final results are recorded in checks/pa3/PA3-FOLDER-REORGANIZATION.md and adjacent JSON; no new browser or live-contract PASS claimed.


### 2026-11-29 — Common instructions for teammates' agents

Tool: Codex. Request: user asked to put the agent reading/assignment guidance in one file; actual prompt in brief.md.

Changed: added Agent entry point near the top of root AGENTS.md: reading order with real document links, developer-member identity rules, My/Thuý/Tiến steps/folders, shared-file coordination, contract/mock/client gates and current archive/evidence locations. Kept the existing rules below intact. Appended the required actual-prompt/task log records.

Rejected: guessing member authorization from a Git account, claiming the proposed split has every member's approval, claiming My/Tiến handoff files already exist, or treating a draft/static check as working API/UI. No new dependency, app, contract/mock behavior or commit/push/PR.

Checks: all onboarding Markdown links/folder targets exist; member steps match docs/planning/TEAM-WORK.md; removing the added section reproduces the prior AGENTS.md content; git diff --check. Documentation-only change, so build/browser/API tests were not repeated.


### 2026-11-29 — Authorized setup/Thuý-contract branch publication

Tool: Codex. Request: user approved the branch/message and explicitly requested push; actual authorization in brief.md.

Changed: prepared the accumulated setup, folder organization, agent instructions and Thuý review-draft contracts for branch feat-pa3-setup-and-thuy-contract using message `feat: setup PA3 and add Thuy contract`. Actual Git identity remains jsapalebluedot. This is the current checkpoint, not invented earlier history.

Rejected: including ignored node_modules/.tmp/env files, force-pushing, changing the approved message, or presenting the draft contract/scaffold as completed C1–C11. No merge or PR requested.

Checks before commit: whitespace check, empty initial index, dist inclusion and excluded temporary/dependency files. Existing build/static/preservation results remain recorded in checks/pa3. Staged file inspection and push outcomes are verified during publication and reported to the user; this entry does not pre-claim a successful remote push.


### 2026-11-29 — Draft My/Tiến contracts and integrate all resources

Tool: Codex. Request: `tạo contract luon cho 2 đứa này đi`; exact context in brief.md. Push was paused by the user's preceding message and remains on hold.

Changed: added 01-auth, 03-interview-setup, 05-schedule, 06-interviews and 07-results; extended 04-applications with Executive review/protected CV; aligned 08 Applicant final reads and shared errors/index. Full resource review draft now covers 27 endpoints in 8 files with 43 scenario examples. Added My/Tiến handoff documents and an all-member integration review; updated agent entry, current docs and self-assessment gaps. All resource edits have Changes entries.

Rejected: crediting generated contracts as My/Tiến-authored or approved; leaking private review/draft-result data into own/Interviewer projections; labelling same-student adjacent slots as a conflict; blocking C10/C11 with the source-data lock; silently inventing a clock/reset endpoint or product-owner policy to declare the stateful sequence solved. Proposed completion/retry/edit policies remain explicitly reviewable rather than asserted owner decisions.

Checks: original parser functions used only statically: 27 endpoints/8 resources/43 pairs, JSON/curl/account/index/errors/privacy projections/Changes with issues:[]. Static cross-resource checks verify sample slot/date/duration/room/interviewer agreement, real conflict and adjacent non-overlap. Preservation/link/HEAD checks passed; original checker and client/mock unchanged. Evidence: checks/pa3/PA3-ALL-CONTRACTS.md and adjacent JSON. No live API/browser/validator/build rerun, no new commit/push/PR. All live lifecycle acceptance remains pending.


### 2026-11-29 — Publish short PA3 setup/contracts branch

Tool: Codex. Request: user explicitly requested push with a simple PA3 setup/contracts branch and message; exact text in brief.md.

Changed: prepared remaining all-member contract drafts/documentation on feat-pa3-setup-contract for commit `feat: PA3 setup and contracts`. Existing setup checkpoint f1f9173 is preserved. No claim that My/Tiến or Thuý business UI/mock is implemented.

Rejected: rewriting/amending the earlier setup commit, force-pushing, adding node_modules/.tmp/env files, or describing resource drafts/static coverage as completed runtime features. No merge/PR requested.

Checks before publication: static parser recheck found 27 endpoints, 8 resources and 43 examples with no issues; whitespace check passed. Staged path exclusion/dist checks and remote push are verified during execution and reported separately; this log does not pre-claim remote success.


### 2026-11-29 — Implement Thuý campaign/applicant components only

Tool: Codex. Actual request and chosen boundary in brief.md: user asked to do Thuý's part, then selected `Chỉ viết component Thuý, để My nối auth/mock/router`. Used the Sites skill's local-only workflow in the existing requested Vite/React checkout; no registration, hosting, publication or app integration.

Changed: implemented PublicCampaign/CampaignEditor and ApplicationForm/MyApplications/ApplicationDetail/ApplicantNotifications, scoped CSS and local models under Thuý's two feature folders. Components accept API-derived props/callbacks, never issue endpoint calls or create another auth/session. Implemented dynamic rows, draft versus publish checks, canonical-response preview, error mapping/input/file retention, synchronous duplicate-submit guards, PDF/5 MiB/300-word checks, duplicate record opening, own-list search/pagination and explicit own-result/notification fields. Added My integration guide and reproducible model/browser harness checks.

Rejected: extending My's auth/API/mock/router after the user chose component-only work; writing sample entities/counts/tokens in product components; calling draft APIs before the mock/integration gate; claiming the unchanged setup app now has routed C1–C11. Published-edit policy remains an adapter gate, not an invented product-owner decision.

Checks: 7 meaningful model tests passed; 61 Chrome harness assertions passed for six screens at 360/768/1280, labels/headings/targets, loading/error/empty and async validation/retention/duplicate cases. Initial viewport assertions counted Windows native scrollbar width (13 false failures); changed only the browser test's scrollbar rendering to test exact CSS widths. A removal-test selector quoting error was fixed, then final run passed. During code review, fixed focus-on-every-edit and disabled-slot-Retry risks; final tests confirm typing focus/Retry. These are distinguished from fabricated earlier app failures. Evidence: checks/pa3/THUY-COMPONENTS.md, thuy-components-browser.json and screenshots. Separate feature-entry Vite bundle and unchanged scaffold build passed; existing React Router use-client warnings remain.

No production route/API/auth/mock code, contract or dependency changed. Final scope/diff/link/process checks accompany the evidence. No live checker, full-flow/role/reload/Back or W3C app validation claimed; no new commit/push/PR.


### 2026-11-29 — Publish Thuý campaign/applicant components

Tool: Codex. Request: user explicitly asked to push Thuý's named feature branch; actual prompt in brief.md.

Changed: prepared the existing component-only changes and integration/evidence documents for feat-thuy-campaign-applicant, message `feat: Thuy campaign and applicant components`, under the existing contributor identity. Existing setup/contract commits are preserved.

Rejected: a colon in the Git branch name, force-push/amend, inclusion of ignored harness fixtures/dependencies, or claiming shared auth/mock/router/live flow completion. No merge/PR requested.

Checks before commit: whitespace, clean initial index, 61 recorded passing browser component assertions and no changes to protected API/mock/shared infrastructure. Staged path checks and remote verification are performed during publication and reported separately; this entry does not pre-claim push success.

### 2026-11-29 — Integrate My's PA3 work after Thuý's merge

Tool: Codex. Request: update My's implementation on the merged branch and prepare the commit and push instructions. See the request summary in brief.md.

Changed: integrated C2 auth and role routing, C8–C9 scheduling and confirmation, and Thuý's campaign and applicant screens through shared router and API adapters. Added fixture-backed applicant reads for existing applications, interview slots and notifications. Preserved the merged contract and Thuý's component source.

Rejected: treating the component harness or fixture-based checks as evidence that campaign writes, new applications, live C4/C7 data or result publication are complete.

Checks: Vite build passed. Chromium verified the public campaign, protected sign-in, automatic redirect to the existing A01 application, empty notifications, browser Back, CSV export and the schedule editor at 360/768/1280 px. The course checker passed 12/43 examples. Evidence: checks/pa3/MY-C2-C8-C9.md.

### 2026-11-29 — Add error examples and PUT rules to Tien contract files

Tool: opencode, opencode-go/claude-haiku-5-5
Request: add applicable 400/401/403/404 http examples to the 03, 06 and 07 contract files, state the PUT interview-setup 400 rules in 03, and add a proposed (labelled) notes limit in 06; edit only those three files, no commit.
Changed: docs/api/03-interview-setup.md (error examples for GET/PUT interview-setup and GET interview-slots, PUT field-rule sentence, dated Changes line); docs/api/06-interviews.md (401/403 for mine and detail, 400/401/403/404 for assessment, proposed notes limit 1 to 1000 characters after trimming, dated Changes line); docs/api/07-results.md (401/403/404 for results read and publish, 400/401/403/404 for result PATCH, dated Changes line). No mock or client files changed.
Rejected: the 200 empty-list example for GET interviews/mine (true only before confirmation, which would fail on the single ordered mock run); the optional 409 RESULTS_NOT_READY example (depends on the unresolved publication policy); changes to completion rule, idempotency, publication policy and A03 examples.
Checks: git diff --stat -- docs/api mock showed only the three files; counted error examples per file (03: 11, 06: 9, 07: 10); line ranges listed. Not run: contract-check.mjs, because no mock/server.mjs existed when this entry was written; no live PASS is claimed.

### 2026-11-30 — Finalize Tiến contracts and shared decisions

Tool: opencode, opencode/deepseek-v4.1-flash-free
Request: settle the PA3 shared decisions and finalize only Tiến's contract resources
Changed: docs/api/03-interview-setup.md (D4 slot-change 409, setup lock, executable CONFLICT and labelled locked shape); docs/api/04-applications.md Executive/CV sections (400/401/403/404 examples, labelled locked shape, CV-403 clarification); docs/api/06-interviews.md (D6 completion/notes/idempotency, identical-retry, ASSESSMENT_EXISTS, labelled INTERVIEW_NOT_COMPLETED); docs/api/07-results.md (D7 policy, RESULTS_NOT_READY, identical republish, RESULTS_PUBLISHED, labelled schedule/completion shapes); docs/api/README.md (D2–D8 status, D3 precedence); docs/planning/CONTRACT-INTEGRATION.md (resolved decisions and cross-file list); docs/handoffs/thuy/EXAMPLE-LEDGER.md (integrated one-run target ledger); FRONTEND.md section 5 and its not-done line. Added dated Changes lines to every edited file. No mock or client files changed.
Rejected: editing 02-campaigns.md, 05-schedule.md or 08-notifications.md; inventing a D8 product-owner citation or link; inventing a test-clock/reset endpoint; marking the cross-file 02/05/04/08 edits as done; running the live checker without a mock.
Checks: custom static parser over docs/api found 27 indexed endpoints, 0 missing examples, 0 unlisted example endpoints and 0 request/answer pairing problems. mock/ and client/ are unchanged. Not run: contract-check.mjs live (no mock/server.mjs yet), Vite build and browser tests.

### 2026-11-30 - Closure note in 02, progression notes in 05, settle decisions

Tool: opencode, opencode-go/claude-haiku-5-5
Request: write the closure-on-generate note into 02, add the D2 mock progression note and the after-confirm note to 05, resolve the D5 tie-order wording in 05, and record decisions B, C and D as team assumptions in FRONTEND and CONTRACT-INTEGRATION.
Changed: docs/api/02-campaigns.md (acceptingApplications definition, closure note under the fields, dated Changes line); docs/api/05-schedule.md (D5 tie-order wording, closure-on-generate sentence replacing "closure is not needed to generate", D2 mock progression note, after-confirm note, dated Changes line stating the remaining D2 inconsistencies); docs/planning/CONTRACT-INTEGRATION.md (dated Changes line recording B, C, D); FRONTEND.md (three section 5 rows for B, C, D, and a dated Changes line). No mock or client files changed.
Rejected: changing the CAMPAIGN_OPEN blocker examples and the ALREADY_CONFIRMED shape in 05 (they contradict D2, but were outside the requested edits; left for My and listed in the 05 Changes line); changing the publish example in 02 for decision C (recorded only); editing 03, 04, 06, 07 or 08 (not requested in this step).
Checks: git status and git diff --stat showed only docs/api/02-campaigns.md, docs/api/05-schedule.md, docs/planning/CONTRACT-INTEGRATION.md, FRONTEND.md, brief.md and AI-LOG.md changed; git diff -- mock was empty; every edited file has CRLF on every line (0 lone LF) and no U+FFFD characters; each anchor edit matched exactly once. Not run: contract-check.mjs and the 27-endpoint static parser over docs/api (not run in this step), because no mock/server.mjs exists yet and the parser run is a separate step; no live PASS is claimed. Known remaining inconsistency: 3 examples still use {{token:studenta}} in 04 (outside this step) and the 05 CAMPAIGN_OPEN blockers remain.

### 2026-11-30 - Blocker fix in 05 and setup 409 moved to 05

Tool: opencode, opencode-go/claude-haiku-5-5
Request: fix the pre-generate and post-generate CAMPAIGN_OPEN and ALREADY_CONFIRMED blocker text in 05 to match D2, and move the executable SETUP-SAVE-409-SLOT-CHANGE example from 03 to 05 after generate, leaving a labelled non-executable shape in 03.
Changed: docs/api/05-schedule.md (pre-generate read keeps CAMPAIGN_OPEN with text "generate the schedule to close them"; generate and save answers canConfirm true and blockers []; validate answer keeps only APPLICANT_OVERLAP; confirm answer blockers []; confirm-open field message reworded; executable SETUP-SAVE-409-SLOT-CHANGE added after generate; dated Changes line); docs/api/03-interview-setup.md (executable 409 replaced by a labelled non-executable json shape pointing to 05; dated Changes line). No mock, client, FRONTEND or commit changes.
Rejected: reordering the 05 examples (CONFIRM-OPEN still sits after GENERATE, so a single fresh-mock run would not produce its 409) because the request covered blocker text and step 2 only; changing the 04 token names (outside step 2); changing 02 (not requested).
Checks: all http answers in 03 (14) and 05 (7) parse as JSON; no CAMPAIGN_OPEN blocker remains after generate; no ALREADY_CONFIRMED blocker remains. Incident: a first attempt used a helper named Rd, which PowerShell resolves to the Remove-Item alias, deleting docs/api/03-interview-setup.md from disk. It was restored from HEAD with git checkout (the file had no local changes before that, as git status showed) and the edit was re-run with a different helper name. Git HEAD had already moved to 6c1d704 (step 1 committed under the Tien identity on docs/pa3-tien-branch) before this step; this step did not commit. Not run: contract-check.mjs and the 27-endpoint parser (no mock/server.mjs exists yet).

### 2026-11-30 - Fix 05 example order and 04 Executive token names

Tool: opencode, opencode-go/claude-haiku-5-5
Request: reorder the schedule examples to the one-run order (confirm-open 409 before generate, read after generate), remove the stale pre-generate CAMPAIGN_OPEN from the read, and correct the three {{token:studenta}} wrong-role examples in the Executive section of 04.
Changed: docs/api/05-schedule.md (order is now CONFIRM-OPEN, GENERATE, READ, SETUP-SAVE-409, VALIDATE, SAVE, CONFIRM; READ shows canConfirm true with empty blockers; dated Changes line); docs/api/04-applications.md (three tokens in the Executive section changed to studentA; dated Changes line). No mock, client, FRONTEND or 02 changes.
Rejected: changing 02 startup state and decision C (Thuy's file, awaiting approval); moving APP-CLOSED from 04 into 05 (Thuy's submission section, awaiting approval); changing the example order of the confirm 200 example's canConfirm false (left as stated in the answer, not a defect for this step).
Checks: all http JSON answers in 04 (25) and 05 (7) parse; no CAMPAIGN_OPEN blocker code remains in 05; the Executive section of 04 has no lowercase studenta token. One regex attempt in this step cut a blockers array mid-way; the broken fragment was detected by the JSON parse and corrected before the log was written. Not run: contract-check.mjs and the 27-endpoint parser (no mock/server.mjs exists yet).

### 2026-11-30 - 06/07 contract alignment, static contract check, 04/02 verification

Tool: opencode, opencode-go/claude-haiku-5-5
Request: finish 06 (interviews) and 07 (results), verify the Executive 04 section and the 02 closure note, and record a static contract check.
Changed: docs/api/06-interviews.md (defined the after-interviews clock 2026-12-01T10:00:00+07:00 and the interview IDs created at confirmation; stated that request validation runs before the ASSESSMENT_EXISTS check; three assessment submittedAt values moved from 12:00 to 10:00; dated Changes line); docs/api/07-results.md (assessment submittedAt 10:00 in RESULTS-READ; publishedAt 10:05 in RESULTS-PUBLISH and PUBLISH-REPEAT, previously 14:00; sentence tying publication to the clock; dated Changes line); checks/pa3/static-contract-check.mjs (new static parser, Node built-ins only); checks/pa3/static-contract-2026-11-30.txt (its output). No edits to 02, 03, 04, 05, 08, README, mock or client in this step.
Rejected: changing the 02 draft-start examples and decision C (Thuy's file; not approved); moving APP-CLOSED out of 04 (Thuy's file); editing the README POST applications role, which still says Executive but should say Applicant (My's file; reported only); adding notifications to 07 (08 is Thuy's file); running the live checker (no mock exists yet).
Checks: static parser over docs/api: 27 indexed endpoints, 0 missing examples, 0 unlisted example requests, 0 request/answer pairing problems, 89 executable pairs, every token name is a FRONTEND demo account, every answer JSON parses, every error code appears in the README table; output saved to checks/pa3/static-contract-2026-11-30.txt. git diff -- mock is empty; 06 and 07 have CRLF on every line and no replacement characters. Not run: contract-check.mjs and any fresh-mock run, because no mock/server.mjs exists yet. The parser is a local check and is not the grader's checker; no live PASS is claimed.

### 2026-11-30 — Connect setup and review to scheduling

Tool: ChatGPT (Codex). Request: implement the next integration step for C4/C7 and C8–C9.

Changed: connected setup and review updates to scheduling and enforced read-only behavior after confirmation.

Rejected: treating passing API checks as proof that the C4/C7 React screens are integrated.

Checks: the targeted HTTP walkthrough passed on the patch baseline. The full contract checker passed 38/89 examples. See checks/pa3/MY-C4-C7-INTEGRATION.md.

### 2026-11-30 — Step 4: mock for Tiến endpoints

Tool: opencode, opencode-go/claude-haiku-5-5
Request: implement the mock for the Tiến endpoints (CV, interviews, assessment, results, result PATCH, publish, applicant notifications) with the four MOCK_MODE values, without changing the contract.
Changed: mock/tiene.mjs (new handlers and in-memory state: assessments, decisions, publication, notifications); mock/data/tiene.json (A03 screened out, no interview); mock/server.mjs (one dispatch hook before the other routes, raw CV response with Content-Type application/pdf, applicant own-read takes interview and result from the module, A03 listed only after publication, the old hard-coded notifications answer removed); mock/README.md (Changes line). Interview IDs follow confirmation (I01 for A01, I02 for A02); the clock advances to 2026-12-01T10:05 on publish when MOCK_NOW is unset.
Rejected: listing A03 in the applicant's own list before publication, because 04 APP-MINE expects only A01 and A02 at startup; a fixture-only fix for A03 in the review handler, because review is out of this step; changing any contract example to match the mock.
Checks: node --check on mock/server.mjs and mock/tiene.mjs. Fresh mock on port 3002 (normal) with node contract-check.mjs --repo . --base http://localhost:3002: 73 of 87 examples answered as written; 03 14/14, 06 15/15, 07 18/18, 08 2/2, 04 21/25. Remaining failures outside this step: 04 POST applications x3 (Thuy, not mocked), 04 PATCH review A03 (review handler), 05 x8 (schedule fields and CAMPAIGN_CLOSED path), 02 x2 (campaign draft routes). Modes: normal, slow (2.0 s), error (500 envelope), empty (lists []) checked on GET interviews/mine and GET results. git diff -- docs/api unchanged by this step. Not run: W3C and browser checks; contract-check.mjs is not the grader's run.

### 2026-11-30 — Step 5: client plumbing for Tiến features

Tool: opencode, opencode-go/claude-haiku-5-5
Request: add the route components and screen shells for Tiến's five screens, reusing shared/api.js, useAuth, DataState and FeatureUi, without registering the routes in App.jsx.
Changed: client/src/app/FeatureRoutes.jsx (useCampaignResource helper; InterviewSetupRoute, ApplicationReviewRoute, ResultsRoute, InterviewListRoute, InterviewDetailRoute); new shells InterviewSetupScreen.jsx, ApplicationReviewScreen.jsx, InterviewerScreens.jsx (list and detail), ResultsScreen.jsx, each with an index.js. Shells render an h1, loading/Retry/empty through DataState, and counts computed from API rows. Routes are exported but NOT registered in client/src/app/App.jsx, so their paths still show the placeholder.
Rejected: registering the routes in App.jsx, because the user asked for registration only after agreement with My; moving DataState/Field/ErrorSummary to shared/ (the user chose import from FeatureUi.jsx); building any screen content beyond shells (C4, C7, C10, C11 are steps 6 to 9).
Checks: npm.cmd run build in client/ exits 0 (existing "use client" directive warnings from react-router are unchanged). client/dist is byte-identical to the committed build, which is expected because the new exports are unregistered and tree-shaken. Not run: direct-open and reload of the new screens (not registered, so they cannot be reached), the four MOCK_MODE checks, three-width checks, W3C validation.


### 2026-11-30 — C4 setup, C7 review, C10 interviewer, C11 results

Tool: opencode, opencode-go/claude-haiku-5-5
Request: build all four Tiến screens (C10, C11, C4, C7) with the five routes registered in App.jsx after My's agreement.
Changed: client/src/app/App.jsx (five routes added to the screens map and imports); client/src/app/FeatureRoutes.jsx (useCampaignResource now also returns the campaign, so C4 gets positions; ResultsRoute and review get campaignId; import of features/tiene.css); client/src/features/tiene.css (new, responsive layout, 44 px targets, scroll wrappers); client/src/features/review/ApplicationReviewScreen.jsx (C7: counts from rows, search without requests, status filter, sort, pagination, CSV of the filtered rows, drawer beside the list with protected CV iframe, motivation, internal note, Shortlist Candidate and Reject via PATCH, filters kept when the drawer closes, Continue to Interview Scheduling once one shortlisted); client/src/features/review/cvUrl.js (new, bearer CV fetch to an object URL); client/src/features/interview-setup/InterviewSetupScreen.jsx (C4: date, window, 15/20/30 duration, rooms from the API list, interviewers with positions and slots, client validation, 400 field mapping, read-only when confirmed, pending guard); client/src/features/interviewer/InterviewerScreens.jsx (C10: assigned list, detail with CV, one assessment form with 400/409 handling, saved assessment shown after submit); client/src/features/results/ResultsScreen.jsx (C11: per-application decision, publish with per-application field messages, read-only after publish).
Rejected: moving DataState/Field/ErrorSummary to shared/ (import kept); reviewer-note and assessment limits beyond the contract; a second session or local role check (useAuth and api only); editing the mock to make A03 appear in the review list (mock gap, see Checks).
Checks: npm.cmd run build in client/ exits 0 (existing "use client" warnings only). Fresh mock on port 3002, normal mode, driven with the same request bodies the screens send: C4 PUT 200; C7 list 200 (2 rows), shortlist A01 and A02 200, note 200, CV 200; C8 generate 200; C9 confirm 200 (a first run returned 409 only because my test setup omitted the Communications interviewer, which the blocker correctly reports); C10 list per interviewer (I01 content, I02 communications), other interviewer's detail 404, CV 200, assessment 201, different second assessment 409, blank notes 400; C11 publish before decisions 409, decisions 200, publish 200, republish 200, edit after publish 409; applicant notifications 3. Not run: browser checks (direct open, reload, Back, three widths, W3C) and the four MOCK_MODE runs through the UI. Port 3001 is held by PID 38440 and the Vite proxy is fixed to 3001, so the UI cannot reach a fresh mock.
Known gaps: the mock review list (GET /api/campaigns/:id/applications) and PATCH review omit the screened-out A03, so C7 shows A01 and A02 only; results rows have no applicant names, so C11 shows application IDs.

### 2026-11-30 — Complete PA3 verification and address contract failures

Tool: ChatGPT (Codex). Request: run the rubric checks and resolve the failing contract examples.

Changed: added mock multipart application submission, including duplicate and closed-campaign handling. Matched schedule and review response fields to the contract, added Executive campaign reads and date validation, and documented the unknown-campaign publish response.

Rejected: treating fixture-based publication coverage as proof that a new campaign draft can be created and published. The remaining review response mismatch was corrected after the intermediate run reached 87/88.

Checks: the default checker passed 88/88 examples on a fresh mock. The production preview passed smoke checks in four mock modes and opened A03 after a new PDF application. Direct routes were audited at 360, 768 and 1280 px in normal mode. Evidence: checks/pa3/FULL-CHECK.md.

## PA#4

Requests are recorded in English with their intent, technical constraints, dates and contributor attribution preserved. Separate original-request copies were removed at the user's direction. Foundation completion was documented on December 7 using planning documents, actual commits and recorded checks; its work date and recording date are distinguished.

### 2026-12-04 — Revise the PA4 API contracts

Tool: OpenCode, openai/gpt-6.2-sol
Request: Assess whether the PA4 rubric requires a separate state matrix. If it does not, remove only the latest matrix-related brief/log entries and proceed with Step 2 of the contract revision, preserving the remaining request history and distinguishing static consistency from live API verification.
Changed: Removed the prior standalone matrix entries from brief.md and AI-LOG.md at the user's request. Updated docs/api/ and FRONTEND.md for fresh-seed execution, campaign draft and publication examples, R3, studentB/A03 and studentA/A04, and result/notification examples.
Rejected: Treating the optional matrix as a submission requirement or treating a static PASS as live PA4 verification.
Checks: node checks/pa4/static-contract-check.mjs --repo . passed (118 pairs, 27 endpoints); git diff --exit-code -- mock server/test showed no changes. No live checker run.

### 2026-12-06 — Specify the PA4 schema and seed

Tool: OpenCode, openai/gpt-6.2-sol
Request: Develop a PostgreSQL 17 data-model and reproducible-seed specification aligned with the current contracts. Define record ownership, relationships, deterministic fixtures and deliberate reset behavior; keep this design task separate from implementation.
Changed: Added BACKEND.md with proposed relationships, demo accounts, exact seed state, clock progression, and future verification steps for reseeding and ordinary restarts.
Rejected: Kept backend scaffolding, database setup, and live PA4 checks out of this documentation step.
Checks: Cross-checked the seed against the committed API examples; the static checker passed 118 pairs across 27 endpoints. No live API or database verification was run.

### 2026-12-06 — Prepare the repository for PA4

Tool: Codex.
Request: Read the supplied PA4 material, archive obsolete previous-milestone records, include the PA4 sources, and retain documentation formats. The user subsequently confirmed that the root log should contain PA4 only. Actual requests are in brief.md.
Changed: Preserved byte-identical snapshots and moved PA3-only plans, handoffs, rubric and checks into archive/pa3 with a SHA-256 manifest. Added the supplied PA4 rubric, latest final brief and requirements guide. Retained current client/dist, API contracts, mock reference, BACKEND design and existing PA4 evidence/requests/log entries. Updated active document links and repository rules; reset self-assessment content to a ten-row unscored PA4 template while retaining its format.
Rejected: Archiving shared React/current API resources or losing the existing PA4 contract/schema preparation. No backend implementation, tests-first history, teammate approval, PA5 requirements, final score, commit or push was invented. The explicit PA4-only root-log choice is recorded as a deviation from the rubric rather than described as compliant. No assertion, seed or endpoint example was weakened. The initial archive hash check caught an original-README/archive-guide naming collision; separated the filenames and recovered the original bytes, then verified 45/45 hashes.
Checks: Read the supplied rubric/brief and checker instructions; compared supplied checker hashes with root copies (identical) and detected the final-brief revision. Archive hash, source-preservation, active-link, static contract and diff checks are recorded in checks/pa4/REPOSITORY-PREPARATION.md with actual outcomes. No server/database/browser acceptance run was performed.

### 2026-12-06 — Create the PA4 planning prompt

Tool: Codex.
Request: Develop an incremental PA4 execution plan for all three members, making domain ownership, shared interfaces, dependencies, review gates and measurable completion criteria explicit. Record planned checks as requirements rather than completed evidence; the planning request is restated in brief.md.
Changed: Added docs/planning/PA4-PLAN-PROMPT.md with a scoped reusable prompt, inherited member split, allocation of all 27 endpoints, proposed choices, P00–P16 dependencies/exit gates, R1–R8/S1–S5 tests-first mapping, clean-copy rehearsal, submission and conditional PA4-to-PA5 archive transition. Added navigation and current-task context.
Rejected: No backend code, approvals, selected optional libraries, RED results, live passes, commits or PA5 requirements invented. Existing cleanup changes preserved; already-secure behavior must not be weakened to manufacture RED.
Checks: Read status, rules, current API index, frontend configuration, backend schema/seed design, old allocation and marking requirements. Checked plan links, 27-endpoint allocation, 13 R/S coverage rows, P00–P16 sequence, Markdown fences and diff whitespace. No server/database/browser tests run for this planning-only task.

### 2026-12-06 — Assign Thuý the shared backend lead

Tool: Codex.
Request: Assign Thuy primary responsibility for the shared backend foundation and integration while preserving My's scheduling/shared frontend ownership and Tien's setup/review/interview/results responsibilities. Record this as the user's allocation decision, without implying separate teammate approval.
Changed: Updated PA4 plan and AGENTS.md to assign Thuý backend package/config/errors/auth/JWT, database/schema/seed/test foundation, shared security coordination, integration, rehearsal and documentation coordination. Transferred the login endpoint and S1 coordination/S2/S3 ownership consistently. Kept My's schedule/confirmation and inherited shared frontend files, and Tiến's feature responsibilities.
Rejected: No separate teammate approval or implementation claimed; no change to historical PA3 allocations, API definitions, tests, seed, client/mock code, commits or pushes.
Checks: Reviewed status and ownership references; checked step ownership, all 27 allocated endpoints, all 13 R/S rows, active document links and git diff whitespace. No runtime tests needed for this allocation edit.

### 2026-12-06 — Extract Thuý foundation sub-prompt

Tool: Codex.
Request: Extract a self-contained P00-P05 foundation instruction with explicit scope, prerequisite decisions, test/commit checkpoints, evidence requirements and handoff boundaries. Creating the instruction does not itself authorize its execution or publication of the local personal prompt.
Changed: Added docs/planning/PA4-THUY-FOUNDATION-PROMPT.md covering P00–P05 only, review/choices, Express/DB/schema/seed/auth/tests, meaningful RED/checkpoint/GREEN workflow, actual acceptance and a future teammate handoff. Linked it from the master plan and documentation map.
Rejected: No foundation code, domain endpoints, frontend/mock edits, automatic commits/pushes or fabricated execution logs. Test-only guarded routes are explicitly excluded from production; deferred endpoint/security checks are not claimed complete.
Checks: Reviewed current status/rules and P00–P05 allocation. Checked document links, scope/checkpoint boundaries, Markdown fences and diff whitespace. No implementation or runtime tests run for this prompt-writing task.

### 2026-12-06 — Begin Thuý's foundation execution: review and decision checkpoint

Tool: Codex.
Request: Execute P00–P05 from docs/planning/PA4-THUY-FOUNDATION-PROMPT.md as Thuý and document all actual requirements with polished, critical wording. The invocation and clarification decisions are described in the brief.md entry. The user approved pg, crypto.scrypt, jsonwebtoken, node:test/assert/fetch, manual validation and local UPLOAD_DIR seed storage, and confirmed no disposable test database is ready.
Changed: Recorded approved foundation choices and remaining prerequisites in BACKEND.md; appended the verbatim request, polished English interpretation and actual follow-ups to brief.md. Added checks/pa4/THUY-FOUNDATION-REVIEW.md and fresh static-check JSON with archive verification, current Git/environment findings, contract/seed boundaries, proposed file layout, safe DB setup instructions and the next test-first checkpoint.
Rejected: Did not infer package installation, DB credentials, teammate approval or commit permission from the approved choices. Preserved all pre-existing archive/planning changes, API examples, mock/client and historical evidence. Did not weaken PostgreSQL authentication, reset an existing DB, fabricate a RED result from absent infrastructure, or describe static coverage as a live Express/security pass.
Checks: Read repository rules, foundation/master prompts, supplied PDFs, current contracts, backend/frontend/checker documentation and historical ownership/integration records. Fresh static contract check PASS: 9 files, 118 pairs, 27 endpoints; 45/45 archive hashes match. PostgreSQL 17.12 responds to pg_isready on localhost:5432; psql read-only connection failed with "no password supplied", so DB access remains unverified. Node v24.17.0/npm 11.13.0 detected; Node 22 marking runtime not verified. Git source/test/contract and whitespace checks are recorded in the checkpoint report. No npm install/test, seed, live Express request, browser walk, full secret-history audit, commit or push was performed. Work stops at the P01 database prerequisite; no P03 RED/test-commit checkpoint is claimed.

### 2026-12-06 — Refine the PA4 brief into consistent English

Tool: Codex.
Request: Revise the brief into a coherent professional English account that makes each request's purpose, constraints and decision rationale clear. Preserve chronology and authorization limits, and keep the recorded meaning and scope intact. The earlier separate-source retention policy was subsequently superseded by the user.
Changed: Reworked the full brief into chronological English requests with consistent purpose, scope and decision language. Initially created a separate pre-edit request record; the user subsequently requested its removal in favor of the current English records. Added the language-refinement request and kept the request dates and authorization limits. The retained request record is the brief and AI log.
Rejected: Did not present rewritten prose as verbatim historical prompts, add approvals, revise technical requirements, or claim implementation progress. The explicit all-English revision supersedes the earlier verbatim-at-root convention for this brief; the later user instruction retains the current English records only.
Checks: Reviewed current Git status and relevant diffs; checked the brief's chronology, request coverage, local links, Markdown structure and whitespace. Reviewed server/test, docs/api and mock diffs; no changes to their content were made by this task. Documentation-only edit; no runtime tests, commits or pushes.

### 2026-12-06 — Start P07 test-first work

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Begin Tien's P07 work on `feat/tien-pa4` using the reviewed decisions and lecture specifications. Establish a real HTTP baseline and test-first checkpoint for setup and public slots; the user permits proceeding without an additional team-approval step, not inventing teammate sign-off.
Changed: Added real HTTP setup/slot tests in `server/test/interview-setup.test.mjs`, clarified room availability for new slots in `docs/api/03-interview-setup.md`, and recorded baseline and RED evidence in `checks/pa4/TIEN-P07-RED.md`.
Rejected: Did not count a missing local configuration as a feature failure or treat confirmation fixtures as live P11 evidence. Implementation awaits the separately authorized RED checkpoint.
Checks: Verified branch/status and baseline diff. Static contract check passed before and after the changes (27 endpoints, 118 pairs). On disposable PostgreSQL 17.12 with Node 24.21.0, the configured baseline passed 25/25; after adding tests, the same 25 passed and all seven P07 tests failed on the expected missing-route 404. No commit or push.

### 2026-12-06 — Verify P07 and start P09 test-first work

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Advance to P09 by preparing real HTTP tests for independent screening and protected CV access. Include authorized Executive/owner/assigned-interviewer controls and privacy refusals, while distinguishing prepared confirmation fixtures from an integrated confirmation flow.
Changed: Prepared seven real HTTP tests in `server/test/review-cv.test.mjs`. Recorded the baseline and RED results in `checks/pa4/TIEN-P09-RED.md`.
Rejected: Did not count missing-route failures as proof of privacy or marker-rule coverage. Schedule fixtures do not substitute for P11 confirmation, and seed PDFs do not substitute for P08 upload verification. P09 implementation awaits the authorized RED commit.
Checks: The P07 tests are unchanged since `685bcdc`. On disposable PostgreSQL 17.12 with Node 24.21.0, the baseline passed 32/32; after adding P09 tests, 32 passed and seven failed on the expected missing-route 404, with no skips or todos.

### 2026-12-06 — Commit the P09 checkpoint and implement screening and CV reads

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Implement the reviewed P09 screening and protected-CV routes after the authorized test checkpoint. Enforce role-specific projections, independent application updates and authorization before file access; verify the original assertions and disclose dependencies on later upload/confirmation work.
Changed: Implemented and mounted the four P09 routes, updated BACKEND.md, and recorded the verification in checks/pa4/TIEN-P09-GREEN.md.
Rejected: Did not count fixture confirmation or the seed PDF reads as integrated P11 or P08 upload coverage.
Checks: All 39 server tests passed with the checkpoint tests unchanged. The static checker passed. The live 04-applications checker passed 19/26 in default mode; the seven failures depend on P08 routes or the A04 record they create.

### 2026-12-06 — Test and implement P12 interviews and results

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Deliver P12 through test-first development against the interview/results contracts. Use stored interview identities and persisted workflow time, preserve independent decisions and atomic result/notification publication, label fixture-backed evidence accurately and defer the handoff as requested.
Changed: Added four real HTTP tests in `server/test/interviews-results.test.mjs` and committed RED as `9dc8147`. Implemented six Express routes for assigned interviews, assessments and Executive results, using stored interview IDs and the persisted workflow clock. Publication writes notifications atomically. Recorded the scope and results in `checks/pa4/TIEN-P12-RED.md` and `checks/pa4/TIEN-P12-GREEN.md`.
Rejected: Fixture-backed checks do not establish live P11 confirmation or Applicant-facing verification. The handoff was deferred.
Checks: On disposable PostgreSQL 17.12, `npm.cmd test` went from 39 passes and four expected missing-route failures to 43/43 passing with the checkpoint tests unchanged, no skips or todos. The static checker passed at 27 endpoints and 118 executable pairs.

### 2026-12-07 — Prepare scheduling tests and implementation

Tool: ChatGPT (Codex).
Request: Deliver My's scheduling and confirmation responsibilities using the shared PostgreSQL foundation, with meaningful HTTP checks and shared-client session handling. Provide separate test/implementation patches and manual commit instructions, preserving the existing contracts, seeds and inherited work.

Changed: wrote real HTTP R5/R6/R7 tests against independent PostgreSQL schemas, ran them before writing the schedule implementation, then implemented the five scheduling routes, database-backed draft/confirmation and atomic interview creation under the existing campaign lock. Reused the existing API response shape and updated the shared client to clear an invalid JWT session, including protected CV fetches.

Rejected: counting the initial 404 RED run as proof of specific overlap defects; modifying seed, contract or old tests to make the scheduling checker pass; claiming the unrelated APP-CLOSED example works before P08 is implemented.

Checks: 4 new RED tests failed on absent routes, 47/47 tests passed after implementation. Fresh-seed contract files 05, 06 and 07 passed 9/10, 19/19 and 24/24 respectively. Production build and JWT rotation/restart Chromium check passed. Verified no edits to existing tests, contract, schema or mock; evidence under checks/pa4/MY-P10-P11-GREEN.md. The user will create the actual Git commits.


### 2026-12-07 — Begin Thuý's domain continuation: P06 review and test checkpoint

Tool: Codex.
Request: Continue Thuý's remaining domain work after the published foundation: P06 campaigns; P08 submissions/uploads/own views; her locks and own result/notification projections in P11/P12; coordinated P13–P15 after dependencies. Start with P06 REVIEW and preserve the test-commit/GREEN gates and member ownership. The new request expressly resumes logging domain work while excluding earlier setup/foundation chat. The request is recorded in brief.md.
Changed: Updated AGENTS.md to reflect the newly authorized scope. Added 14 real HTTP campaign tests and a frozen JSON oracle copied from four current contract examples. Added review/coverage boundaries and actual pre-implementation/baseline evidence under checks/pa4. Appended the new request in polished English to brief.md; no earlier excluded conversation was backfilled.
Rejected: Did not implement handlers before the required test commit; did not change contracts, canonical seed, released migration, foundation assertions, client/mock or other members' domains. Did not bypass draft/date constraints to manufacture a publication failure or classify missing-route failures as security proof. No new dependency, teammate approval, commit, push or completed future step was invented.
Checks: Entry worktree/index clean at f0672ff. Read rubric/brief, current campaign/shared contracts, plan/handoff and foundation limitations. Node22 syntax passed. Original foundation baseline: 25/25 PASS, exit 0. Campaign candidate: 14 FAIL, exit 1 because campaign routes are absent; successful campaign controls are not yet available, so no meaningful rule/security RED is claimed. The final candidate adds route-level tampered/expired JWT and reference-deletion coverage; original committed tests remain unchanged. The initial oracle-preparation regex error was corrected before running the actual candidate. Static contract check PASS: 9 files, 118 pairs, 27 endpoints (documentation only). Original test/helper and production/API/mock/client diffs are unchanged; candidate files were explicitly reviewed and the index is empty. Details are in checks/pa4/THUY-P06-CAMPAIGNS-CHECKPOINT.md. No live campaign checker or GREEN implementation run.

### 2026-12-07 — Authorized P06 implementation and P08 test review

Tool: Codex.
Request: Authorize the focused two-file P06 test/oracle commit before implementation, then continue the agreed domain scope under its existing ownership and test gates. The subsequent approval selects busboy for P08; it does not retrospectively broaden the original checkpoint authorization.
Changed: Created test-only commit e40ab40, then added campaign routes/repository/validation, app registration and migration 002 for editable ordering. Seed applies the new migration while retaining established fixtures. Updated BACKEND/handoff and retained actual verification in checks/pa4/THUY-P06-CAMPAIGNS-GREEN.md. The busboy approval is recorded; no multipart package is installed yet.
Rejected: No test/contract/checker weakening, released migration edit, teammate-domain implementation, implementation commit or push. Initial missing-route failures remain feature failures, not meaningful security RED. Prepared confirmation fixtures do not establish My's confirmation workflow. No earlier excluded foundation exchange was backfilled.
Checks: Campaign tests 14/14 PASS; full suite 39/39 PASS; clean npm ci --offline --ignore-scripts exit 0 and clean-copy Node22 suite 39/39 PASS. Fresh-seed 02 checker with strict values 9/9 PASS, exit 0. First checker launcher had the wrong tools/ path and is retained; corrected launcher reseeded. A validation-message difference observed on the first non-strict run was corrected in implementation. Original test/oracle, docs/api, mock/client and package/lockfile diffs remain empty. No complete PA4/integration pass claimed.

P08 continuation within this task: Prepared thirteen HTTP tests and a frozen current-contract oracle, plus a proposed CV storage handoff for Tien. Inspected busboy 1.6.0/streamsearch metadata without installing. Final candidate run: 13 FAIL, exit 1 at the missing own-read positive control; this is absent-feature evidence, not semantic security RED. Preserved the initial eleven-case run; completed additional lock/disconnect assertions and corrected a copied fixture variable before requesting the test commit. No P08 handler/dependency/contract or original assertion was changed. Details: checks/pa4/THUY-P08-SUBMISSION-CHECKPOINT.md.


### 2026-12-07 — Merge teammate work and complete local PA4 integration

Tool: Codex.
Request: Complete the authorized work autonomously, retrieve both teammates' latest code, implement remaining functionality and merge the application. The request is recorded in brief.md. This authorization covers necessary local test/implementation commits and merge, not remote publication or submission.
Changed: Preserved P06 as 5eeac4d, committed P08 tests at 6c15a20, fetched origin and merged main 3026872 (already containing both teammate tips) as dc26771. Preserved contributor records while resolving three document conflicts. Added P08 multipart/own views and caller-only confirmed result/notification projections using existing writers. Added real integration RED checkpoint 5d3caf0 and R6 value checkpoint e248eb5 before their corrections. Implementation 9921838 adds generated CV-key interoperability, common duplicate ID, frontend integration and rebuilt dist. Updated nine-section BACKEND, handoffs, README, rules, evidence and the unscored self-assessment.
Rejected: No test/contract/checker/seed weakening, teammate impersonation, duplicate writer/auth system, secret publication, history rewrite, remote push/PR or P16/PA5 packaging. Kept genuine rule RED distinct from missing-route failures. Did not claim hard resource caps, Linux, OS-level network isolation, strict PDF-body equality, product-owner wording approval or complete historical log compliance.
Checks: P08 13/13; first merged 77/77; final source-matched clean Node22 suite 78/78 in 140.8 seconds with one file worker and explicit concurrent-request coverage. npm ci --offline --ignore-scripts and client build passed. Eight independently seeded default contracts 118/118; final mode-aware run uses strict values except auth and binary-containing 04. Strict 04 retains its one bodyless-example/PDF-byte mismatch. Chromium built-client C1-C11/restart/session/layout 30/30, zero runtime exceptions; screenshot samples inspected. Preserved failed parallel clean run (76/78), missing-env invocation, browser harness retries and genuine integration/value REDs. Corrected unintended client Unicode decoding before final build. Original assertions/contracts/mock/checker unchanged; pattern audit found only existing test-variable candidates. Full commands/results/limits: checks/pa4/THUY-MERGED-ACCEPTANCE.md.

### 2026-12-07 - Retrospective foundation record: P00-P05 work completed December 6

Tool: Codex.
Request: Establish the shared backend that enables My and Tien to implement their domains against one consistent application, database, authentication system and test infrastructure. This entry is added now at the user's explicit request, superseding the earlier exclusion for the foundation requirements and verified delivery. It reconstructs scope from the public planning documents and results from actual commits/evidence; it does not reproduce an unrecorded conversation or publish the excluded personal prompt.

The complete applicable foundation scope from PA4-PLAN-PROMPT.md is recorded below. CONTRACT-INTEGRATION.md supplies historical interface/decision context; its older My-led auth allocation, A03 example and single-mock clock/rehearsal instructions are superseded by the current PA4 plan, seed and contracts.

1. P00 - Preserve and verify the baseline. Inspect Git status/diffs and the supplied rubric, final brief, current API/checker and existing evidence. Preserve active React source/dist, current contracts and PA4 design; verify the 45-file archive manifest and links without repeating completed moves. Separate existing uncommitted preparation from future implementation. Keep the user-directed PA4-only root log policy visible as a rubric deviation. Do not invent a pre-task commit or reinterpret historical mock/static checks as live Express evidence.
2. P01 - Resolve choices, ownership and interfaces. Retain PostgreSQL 17 through DATABASE_URL, Express with JavaScript ESM, React/BrowserRouter/plain CSS, relative /api and the existing session. Evaluate optional libraries/storage rather than treating proposals as approval. Actual approved foundation choices were pg with bound SQL, crypto.scrypt, jsonwebtoken, node:test/assert/fetch, manual validation and private local UPLOAD_DIR seed storage; multipart remained deferred until P08. Thuy owns shared package/lockfile, app registration, config/errors/auth, migrations/schema/seed/tests and integration; My retains scheduling/confirmation and shared frontend, Tien retains setup/review/CV reads/assessments/Executive results. Agree principal/error shapes, separate own/Executive projections, safe CV key/name/MIME/size boundaries, setup slot references, confirmed interview IDs and atomic publication/notification interfaces. Use separate disposable databases/upload folders. No teammate approval or product-owner answer may be inferred.
3. P02 - Review the contract and seed before coding. Audit all 27 endpoints and 118 paired examples for fields/types/limits, roles/ownership, errors and independent fresh-seed prerequisites. Reconcile studentA's distinct A01/A02, studentB's rejected A03, next A04, exact private note and persisted clock. Treat D2-D8 as documented technical choices or open questions, not owner decisions. A genuine requirement correction requires explicit authorization, a dated Changes entry and its own checkpoint; do not alter examples or seed to mask an implementation defect. A static pass proves structure only.
4. P03 - Build shared runtime and test infrastructure. Separate createApp from the all-interface PORT listener. Use one environment-reading module and safe .env.example listing every actual variable: DATABASE_URL, JWT_SECRET, PORT, APP_TODAY and UPLOAD_DIR; CORS/object-store settings only if actually selected. Require JWT_SECRET without fallback. Provide the documented error envelope, typed body/path/query validation, malformed-JSON 400, unknown-resource 404 and safe unexpected-error 500 without stack disclosure. Use parameterized queries and allowlisted internal identifiers, with one-client transaction commit/rollback/release. Build real HTTP tests on ephemeral ports with isolated schema/storage and cleanup. Keep domain/debug/reset routes out of the foundation. Verify npm ci --ignore-scripts and offline runtime without native/install-script/downloaded-engine requirements. Start within 30 seconds on Node22 slim with one CPU, 1 GB and 256 processes; these are marking requirements, not conditions reproduced by the Windows checks. Local Windows evidence must not be represented as reproducing them.
5. P04 - Implement schema and repeatable seed. Test empty/repeated seed, relationship/uniqueness constraints, hash-only credentials, PDF metadata and restart persistence. Seed five distinct-role accounts; one published/open campaign with Content/Communications/Design, complete rooms/qualification/availability and 20-minute slots; submitted A01/A02, rejected A03 and next A04/cv-A04. Preserve A01's exact Executive-only note, Relevant writing experience. Create usable 1,024-byte synthetic PDFs, with no initial schedule/interview/assessment/decision/publication/notification. Permit incomplete drafts and stored draft conflicts for later API diagnosis. Reset only app-owned fixture data/files when explicitly seeding, never on startup or in unrelated storage. Derive and persist workflow time from APP_TODAY separately from actual JWT time; preserve state across ordinary restarts. Schema constraints alone do not establish API R3/R7/R8 or production-upload S5.
6. P05 - Implement login and reusable security. Support all five valid logins, salted password hashes and identical unknown-account/wrong-password responses. Issue signed HS256 tokens with expiry at most 24 hours (implemented: one hour); verify signature, algorithm, expiry and valid claims. Derive principal/role only from the verified token, never body fields. Exercise absent, expired, tampered, unsigned and wrong-key/algorithm tokens through actual protected HTTP harness controls that also succeed when authorized. Test login injection/operator input, missing-secret startup, role/owner helpers and attacker Origin without wildcard/reflected CORS. Preserve already-secure foundation behavior rather than weakening it to manufacture RED; continue per-resource security checks when domain routes become available.

Cross-cutting delivery requirements: use the prescribed REVIEW/RED/authorized-test-commit/GREEN gates, retain original assertions without skip/only/todo, inspect original-test/API/mock/untracked diffs, preserve truthful failures and approvals, and exclude secrets/environment files/uploads. Contract/rule/security requirements remain applicable to later domains, not foundation completion claims. Supply run/environment/account documentation, principal/error/transaction/namespace/CV-seed interfaces and a reproducible handoff so My and Tien can build independently. Rehearse clean installation, seed/reseed, actual HTTP auth, listener/config and restart behavior. At the foundation boundary stop before P06 and reserve domain routes, multipart, full C1-C11 and packaging/PA5 for later authorization. Later domain/integration entries record that separate authorization and its outcomes.

Changed: Actual implementation was published as f0672ff, following preparation d35f473 and four authorized test-only commits: ee2709e (HTTP/config), 597d2cd (database bindings/transactions), be3f170 (schema/seed), and fffaf7a (login/JWT/security/helper). Delivered server package/lockfile, app/listener/config/shared errors/validation/passwords, database/namespace helpers, migration 001/seed/PDF generator, login router/repository, JWT role/owner middleware and isolated test fixture. At this boundary POST /api/auth/login was the sole production endpoint. The handoff made the shared principal, DB and storage conventions available to the teammates; it did not implement their domains. Approved environment choices, accounts and actual limits were documented. Public source/preparation were pushed to origin/feat-thuy-campaign-applicant at f0672ff4e09b4af6defb2be0b3eb5448db2e873c; the personal execution prompt remained local and excluded.
Rejected: No fabricated contemporaneous foundation log, full chat reconstruction, retroactive checkpoint, teammate sign-off, meaningful security RED from missing imports/routes, blanket R1-R8/S1-S5 pass, production upload/CV authorization claim or future domain implementation. Preserved the actual strict-note constraint failure and unchanged-test correction; did not weaken seed/tests. No secret or fallback key, duplicate auth system, unrestricted CORS, request-interpolated SQL or startup reset was introduced. Historical mock instructions and proposals were not executed as new requirements.
Checks: Existing foundation evidence records 25/25 tests, no skips/only/todo; Node22 clean-copy npm ci --offline --ignore-scripts and 25/25, plus a Node24 clean run; fresh-seed original auth checker 3/3 with Node22 exit 0; explicit repeated seed, independently opened 1,024-byte PDFs, configured listener/missing-secret behavior, ordinary restart persistence and 45/45 archived-byte hashes. Actual runtime: PostgreSQL 17.12 and Node22.23.5 Windows; Linux slim/resource caps were not reproduced. The first Node24 checker reported 3/3 then aborted on exit and is retained as a failed process. Initial missing-module/route failures remain setup/feature failures; helper security does not establish future endpoint privacy. Source/history pattern review found only documented test-variable candidates, not a guarantee against all secret formats. These are historical results read from FOUNDATION-ACCEPTANCE.md and its linked artifacts, not tests rerun by this documentation task. Full scope/evidence mapping: checks/pa4/FOUNDATION-PLANNING-COVERAGE.md.

### 2026-12-07 - Document the foundation retrospectively and refine request wording

Tool: Codex.
Request: Bring the complete shared-foundation requirements from planning into the AI log and revise terse or conversational requests in the brief/log into clear, critical professional English. Preserve meaning and member attribution; separate authorization, planned obligations, verified outcomes and unresolved limitations.
Changed: Added the explicitly dated P00-P05 retrospective, including the applicable master requirements, decisions, interface/ownership boundaries, actual four test checkpoints, foundation implementation/publication and scoped evidence. Added FOUNDATION-PLANNING-COVERAGE.md and initially created a pre-edit source snapshot, subsequently removed at the user's request. Refined existing Request wording and brief labels without changing historical results; repaired known damaged punctuation/name fragments. Updated AGENTS.md to record the user's new exception to the former foundation exclusion. Preserved the user's existing local deletion of the prior integration-request section.
Rejected: No invented contemporaneous log, missing dialogue, teammate approval, product-owner answer, checkpoint or test result. No publication of the excluded personal prompt, no conversion of planned later steps into foundation accomplishments, and no change to test assertions, contracts, mock, runtime or self-assessment scores. No commit or push performed by this documentation task.
Checks: Read the public master plan including P00-P05 and applicable shared constraints, historical integration decisions, actual foundation acceptance/handoff and Git history. Verified every pre-existing log heading and historical Checks text is retained, each entry has Tool/Request/Changed/Rejected/Checks, all six foundation steps are covered, document links/fences and the then-existing source snapshot were valid, and protected implementation/test/contract/mock/assessment diffs are empty. Initial document reading hit the Windows console encoding limit and was repeated with explicit UTF-8; a final blank-line whitespace warning was corrected. Historical 25/25 and 3/3 are cited from existing evidence; no runtime suite was rerun for this documentation-only change.

### 2026-12-07 - Retain request records only

Tool: Codex.
Request: Remove separately stored original-request copies and retain only the English requests in the brief and AI log, preserving their meaning, chronology, authorization limits and contributor attribution.
Changed: Removed the four separately stored original-request/source-snapshot files. Updated brief, AI-log, repository rules and coverage/acceptance references to reflect the request-retention policy and eliminate links to deleted files. Preserved the foundation requirements and evidence-based retrospective, existing member entries and the user's prior local brief deletion.
Rejected: Did not erase implementation/test evidence, change assessment scores, alter source/contracts/tests, or rewrite Git history.
Checks: Verified all four source-copy files are absent, active Markdown references to those files are removed, retained documentation links and log fields are valid, and git diff --check passes. Documentation-only change; no runtime tests, commit or push performed.

### 2026-12-07 - Score the current PA4 self-assessment against the official rubric

Tool: Codex.
Request: Evaluate the current implementation against the supplied PA4 rubric and replace the unscored self-assessment with defensible criterion-by-criterion marks, evidence and explicit deductions.
Changed: Updated SELF_ASSESSMENT_REPORT.md to 84/100, preserving all submitted-by lines, ten criterion rows and reflection sections. Read the official PDF scoring anchors and security table. Added isolated current-behavior probes with allowed controls: NUL-bearing campaign/login input returns 500; a real PDF with the rubric's traversal filename is rejected, while an ordinary-name control succeeds. Recorded those defects, the contract/test mismatch, documentation/history deviations and unverified environment/UI permutations instead of equating existing green checks with full compliance.
Rejected: No fabricated lecturer grade, new full-suite/browser pass, missing RED history, secret finding, human correction or test result. Did not alter source, contracts, seed or original assertions to raise the score; did not silently repair the discovered rubric/contract conflict or restore removed original-request copies. No commit, push, packaging or submission performed.
Checks: Parsed the actual rubric PDF and inspected existing 78/78 clean tests, per-file 118/118 default checker, 30/30 browser evidence and commit history. Assessment-only HTTP probes used an isolated schema/storage fixture, authenticated success controls and deterministic synthetic bytes, then cleaned up. Verified score totals (84/100; security 13/15), submitted-by lines, ten-row structure, evidence links and whitespace. Existing full suites were not rerun for this documentation assessment; source/test/contract/mock diffs remain unchanged.

### 2026-12-07 - Prepare corrections for confirmed assessment defects

Tool: Codex.
Request: Correct the actual validation, upload-policy and verification deficiencies identified by the assessment. The additional request to present rewritten records as original text is declined; records retain concise, accurate provenance and no missing history is invented.
Changed: Prepared the contract 04 correction to the official S5 byte-based acceptance rule and the corresponding test-only checkpoint. Replaced only the three incorrect filename/MIME refusal cases with stronger accepted-byte/storage/authorized-read assertions; HTML, empty-file, limit/limit-plus-one, cleanup, rollback and concurrency checks remain intact. Added NUL-bearing login and campaign/nested-field regression tests with real successful controls. No production implementation has changed at this point.
Rejected: No provenance falsification, invented contemporaneous log, hidden test relaxation or retroactive commit. The automatic approval review rejected an attempted baseline commit because it found no explicit new commit authorization. No workaround or indirect commit was attempted; preparation and real RED verification continue independently before a concrete approval request.
Checks: Reviewed Git status/diffs, the supplied rubric and official S5 example, current assessment probes, affected validators and original tests. The Windows shell has wsl.exe but no docker/podman command was found; Linux capability is not assumed from an executable alone. Test execution and exact checkpoint review are recorded in checks/pa4/ASSESSMENT-REMEDIATION-CHECKPOINT.md.

Remediation checkpoint result: corrected submission/NUL tests returned 13 PASS and 5 semantic FAILs with successful controls; production source remains unchanged. The additional built-client browser run passed 40/40 checks, including real Unassigned/conflict/refused-confirmation displays, recovery and restart/session checks. Automatic approval review rejected the baseline commit for missing explicit new commit authorization, so no checkpoint or implementation commit was created. The concrete diff/evidence and remaining gate are recorded in checks/pa4/ASSESSMENT-REMEDIATION-CHECKPOINT.md.

### 2026-12-07 - Standardize request labels

Tool: Codex.
Request: Remove repeated wording-status labels from the brief and AI log and use Request consistently, while preserving the recorded task meaning and technical constraints.
Changed: Removed repeated status labels, shortened the document introductions and standardized the affected Request headings. Preserved foundation work/recording dates, member attribution, historical outcomes and current approval boundaries.
Rejected: No change to assessment scores, test results, source, contracts or commit history. The pending remediation checkpoint remains uncommitted as the user directed.
Checks: Reviewed the documentation diff, confirmed the targeted labels are absent from brief/AI log, checked retained links and log fields, and verified that production source and staging remain unchanged. No runtime tests, commit or push performed.

### 2026-12-07 - Reassess the current working tree

Tool: Codex.
Request: Recalculate the self-assessment against the current implementation, test state and latest verification evidence.
Changed: Updated SELF_ASSESSMENT_REPORT.md from 84 to 81. Awarded the previously withheld UI point after the 40/40 browser run proved Unassigned/conflict/refused-confirmation displays. Reduced Tests from 8 to 4 because the current corrected NUL/S5 checkpoint contains five real failures and has no production fix. Kept original-wording/history deductions based on available evidence, regardless of document labels. Distinguished the current working tree from the historical passing baseline.
Rejected: No score increase from renaming labels, no current full-suite pass inferred from historical 78/78, no removal/skip of failing cases or production implementation beyond the declined commit gate. No commit or push.
Checks: Inspected Git status, current assessment, 40/40 browser results and 13-PASS/5-FAIL RED artifact; confirmed production source unchanged. Verified ten criterion rows, 81-point arithmetic, evidence links and whitespace. No runtime rerun was needed for this evidence-only reassessment.

### 2026-12-07 - Implement approved assessment corrections and verify the resulting score

Tool: Codex.
Request: Resolve the actual deficiencies and maximize evidence-supported PA4 marks. The user explicitly approved the prepared contract/test checkpoint and subsequent verified implementation commits, superseding the earlier instruction to leave preparation uncommitted.
Changed: Committed the official S5 contract/test correction as 7539e47 after 13-PASS/5-FAIL RED. Added resource-ID regression checkpoint bb9e09b after a successful authorized control and 500 failure. Implementation 77d9988 adds field-specific JSON NUL rejection, safe authenticated ID handling, PDF acceptance by actual bytes independent of extension/MIME, safe metadata and client byte validation; rebuilt dist. Corrected BACKEND S2/S3 mapping, exact test names and commands. Updated self-assessment to 93/100 only after actual GREEN, clean, checker, probe and browser results.
Rejected: No invented original requests, contemporaneous foundation history, missing pre-task commits, product-owner approval or Linux/resource-cap pass. No removal of HTML/size/cleanup assertions, seed/checker change, new dependency or secret publication. The three prior metadata refusal variants changed only under the explicit rubric correction; byte-identical private acceptance assertions replace them. Seven documentation/history points remain unclaimed. No remote push, PR or packaging.
Checks: Targeted 18/18; ID guard 1/1; final source-matched clean Node22 84/84 in 109.1 seconds; offline npm ci --ignore-scripts and client build exit 0. Fresh seed/listener per contract file: all 118 examples pass in the documented modes. Final browser 41/41, including HTML byte refusal, real PDF named index.js, Unassigned/conflict/refused confirmation, protected CV and restart/session cases; no runtime exceptions. Independent probes confirm corrected statuses and bytes. Actual missing-secret check and reviewed history audit pass. Original tests frozen after approved checkpoints; no later assertion changes. Exact evidence/limits: checks/pa4/THUY-REMEDIATION-ACCEPTANCE.md.

### 2026-12-07 — Restore earlier entries and index PA4 grading evidence

Tool: OpenCode, openai/gpt-6.2-sol.
Request: Restore the earlier AI-log entries, make the existing correction evidence easier to verify, and update the PA4 self-assessment to 94/100.
Changed: Restored the PA2/PA3 entries above `## PA#4` from [the preserved archive](archive/pa3/AI-LOG.md), reversing their removal from the root in `d35f473` while keeping the archive intact. Added a checkpoint-to-implementation index to the self-assessment.
Rejected: Did not reconstruct missing prompts, backdate entries, or rewrite commit history. The foundation entry remains explicitly retrospective.
Checks: Compared restored text against the archived and pre-cleanup versions, reviewed the test changes between each correction's checkpoint and implementation, and checked the assessment arithmetic. No runtime tests were rerun for this documentation change.

Two real correction trails, indexed here from existing evidence:

- **R6 schedule conflict response:** `e248eb5` adds [a real HTTP regression check](server/test/schedule-contract-values.test.mjs) requiring the assignment's `reason` to be `null` while the conflict record carries the explanation. `9921838` fixes the model response. `git diff e248eb5 9921838 -- server/test/schedule-contract-values.test.mjs` is empty.
- **S5 valid PDF refused because of metadata:** the genuine PDF with the rubric's traversal filename was rejected while the ordinary-name control succeeded. The user approved checking the actual bytes instead. `7539e47` updates [contract 04](docs/api/04-applications.md) and adds accepted-byte, generated-key and authorized-read assertions; the size/signature/refusal cleanup assertions were retained. `77d9988` fixes the parser without changing [the checkpointed upload tests](server/test/applications.test.mjs), as shown by `git diff 7539e47 77d9988 -- server/test/applications.test.mjs`.

### 2026-12-07 - Restore available versioned task inputs in the PA4 brief

Tool: Codex.
Request: Recover the available actual brief content from Git and confirm whether PA4 requires brief.md.
Changed: Restored English request blocks directly into brief.md from immutable Git records, including contract/schema requests, Tien's P07/P09/P12 tasks and Thuy's domain continuation. Included the shared master/decision/P00-P05 instructions supplied by reference, explicitly distinguishing proposed choices from approvals. Kept existing scope/delivery notes after the recovered inputs without discarding their meaning or the prior local deletion. Added a source/hash review record without recreating separate original-request files.
Rejected: No invented missing prompt, translation presented as verbatim English, private personal-prompt publication, new runtime task or history rewrite. Recovery is dated now and does not claim a complete conversation archive. No commit or push performed by this brief task.
Checks: Official rubric requires brief.md and awards five points to criterion 8 with the rules file; it asks for the actual instructions supplied to the assistant. Every recovered block matches its identified Git source after newline normalization and remains inspectable with git show. An initial nested-code-fence validation failed; four-backtick outer blocks corrected it before final verification. Eleven exact source/hash comparisons pass. Criterion 8 can now claim 5/5 from the actual supplied inputs and server rules, raising the assessment from 93 to 95; AI-log/history deductions remain. Runtime/tests/contracts unchanged.

### 2026-12-07 - Restore prior milestone logs and cross-reference actual corrections

Tool: Codex.
Request: Restore the existing PA2/PA3 logs above PA4 and cross-check the PA4 record against Git and evidence to improve its auditability without inventing missing dialogue, instructions or history.
Changed: Restored the complete prior-milestone entry bodies from archive/pa3/AI-LOG.md, which already contains the matching PA2 contribution bodies; added explicit PA2/PA3 boundaries without duplication. Preserved all existing PA4 entries and archive files. Added the concrete correction index below, distinguishing recorded user task/approval from the test failures and implementation response. Updated the current log-placement policy and coverage review. The self-assessment now claims 8/10 for the AI log and 96/100 overall; incomplete contemporaneous foundation records still prevent a full claim.

| Existing PA4 task | What went wrong | Actual request/test that caught it | Instruction and correction trace |
|---|---|---|---|
| Merge teammate work and complete local PA4 integration | The private CV reader resolved a newly generated key from the wrong storage base: legacy CV read succeeded, new key returned 404. | S5 protected CV reader opens legacy seed and generated private keys after owner authorization; [RED](checks/pa4/thuy-integration-red.txt); checkpoint 5d3caf0. | The user's real merge/completion task authorized fixing integration. 9921838 added compatibility for the generated private keys; final byte/authorization controls pass. No separate human correction quote is invented. |
| Merge teammate work and complete local PA4 integration | Conflict assignments returned a reason string while the contract example required null; detailed reasons already belonged in conflicts. | [Checker value note](checks/pa4/thuy-merged-05-initial.txt), R6 conflict assignments preserve the documented null reason while conflicts carry refusal details; [RED](checks/pa4/thuy-schedule-value-red.txt), checkpoint e248eb5. | The existing integration task required preserving the contract. Implementation 9921838 matched the documented shape and kept detail on the UI; no test or contract was weakened. |
| Implement approved assessment corrections and verify the resulting score | NUL-bearing campaign/login inputs caused 500; valid PDF bytes were refused because of filename/MIME. | [Independent probes](checks/pa4/thuy-self-assessment-probes.json) and [semantic RED](checks/pa4/thuy-remediation-red.txt): successful controls, then two NUL failures and three valid-PDF refusals. | The user requested fixing deducted behavior and explicitly approved the checkpoint/repair commits. 7539e47 records the official S5 correction and tests; 77d9988 fixes behavior. [Current probes](checks/pa4/thuy-self-assessment-probes-fixed.json) and 84/84 clean tests verify it. |

Rejected: No invented contemporaneous foundation transcript, separate human intervention, original prompt, pre-task commit or new runtime pass. Do not duplicate PA2 entries by copying both archives, erase historical limitations or imply that source restoration supplies every missing conversation message. Existing separate raw-request deletions remain honored.
Checks: Compared PA2 entry bodies between both archives after normalizing link destinations; verified each restored body against the PA3 archive and every pre-existing PA4 entry against its pre-task working copy. Verified archive byte hashes unchanged, one PA2/PA3/PA4 heading in order and no duplicate PA4 archive section. Cross-checked the actual test/correction commits and unchanged test files after their genuine checkpoints. Documentation-only review; no runtime tests, commit or push performed. Detailed source/hash review: checks/pa4/AI-LOG-COVERAGE-REVIEW.json.


## PA#5

### 2026-12-07 ? Pull main and allocate PA5 harness work

Tool: Codex.
Request: Create plan.md allocating PA5 work to My, Thu? and Ti?n from their inherited responsibilities; archive necessary records while retaining required evidence and runnable files. The user then required pulling current main before preparation. Request wording is an English editorial restatement.
Changed: Pulled origin/main from 3abe167 to 92e698a on the existing feature branch. Autostash restoration conflicted in AI-LOG and self-assessment; retained both log additions and main's 94-point PA4 assessment, preserving exact local/main versions and the local 96-point draft under archive/pa4/pull-preservation with hashes. Retained the autostash. Added plan.md with member ownership, reviewers, dependencies, six-criterion targets, seven-section HARNESS allocation, historical evidence limitations and pending final release checks. Copied PA4 root working-tree snapshots with hashes without moving active sources/contracts/evidence/log. Copied the official PA5 PDF unchanged and updated entry-point, assignment and checks navigation plus the current task scope.
Rejected: No overwritten teammate contribution, fabricated approval or author, retrospective CI history, new incident claim, test/gate weakening, private prompt publication or PA5 score. No dependencies installed, runtime/gate implementation, commit/amend/push/PR, final tag, ZIP or submission. PA4 assessment variants remain distinct from a PA5 claim; archived snapshots are not submitted-build evidence.
Checks: Read the supplied PA5 rubric and ClubFlow brief, current team ownership, scripts, Git state/history and relevant PA4 records. Verified origin/main synchronization and resolved autostash conflicts with both exact original variants retained. Preparation verification checks snapshot/PDF hashes, old log-entry retention, links in new active documents, required active-file preservation, no unresolved conflicts and unchanged source/tests/contracts/mock. Results are recorded in checks/pa5/preparation-review.json after those checks run. No runtime, browser, formatter, lint or CI pass is claimed.

### 2026-12-07 - Make My the final PA5 reviewer

Tool: Codex.
Request: Reallocate My's PA5 work so she works last or has minimal task dependencies on teammates.
Changed: Revised plan.md so Thuy prepares client/server gates, CI, build and dossier integration; Tien independently researches historical incidents and audits evidence. Neither preparation package waits for My. Added a complete handoff checklist and assigned My final fresh-copy replay, browser/dossier/score review and release-readiness recommendation. Updated section ownership, shared-file boundaries and execution order. Product ownership remains unchanged. Corrected character loss in member names in the newly created plan using the existing BACKEND team table.
Rejected: No fabricated availability, agreement, personal contribution or completed review; no reassignment of product handlers, gate/runtime changes, historical-log rewrite, new commit/push/tag, ZIP or submission. Final remote/release steps retain their existing authorization boundaries.
Checks: Reviewed the current allocation and Git state; checked the revised plan for early My prerequisites, stale work-package assignments, handoff completeness and links. Verified prior archive hashes, unchanged product/tests/contracts/mock and git diff --check. No runtime/browser/CI checks were run for this documentation change.

### 2026-12-07 - Publish the PA5 planning branch

Tool: Codex.
Request: Push the PA5 plan branch.
Changed: Prepared the existing plan-for-PA5 branch for publication with the reviewed allocation, archive manifests, supplied rubric, preserved request/log evidence and repository navigation. Clarified BACKEND's active PA4 assessment after the main pull: 94/100 on main, with the former local 96/100 draft preserved separately. Recorded the user's explicit commit/push authorization without expanding implementation or release scope.
Rejected: No force push, main push, PR, history rewrite, altered contributor identity, private foundation prompt, environment file, real credential, upload, runtime/gate implementation, final tag, ZIP or submission.
Checks: Reviewed Git status/diffs, configured identity and remote branch availability. Verified archive/source hashes, plan links, original product/test/contract/mock integrity, selected paths and whitespace before committing. Staged snapshot checks report six original Markdown hard-break spaces in historical submitted-by lines; these are preserved intentionally rather than editing archived bytes. Added archive/pa4/** -text so Git line-ending conversion cannot invalidate the snapshot hashes. Active documentation whitespace checks pass. Publication success is established by the actual push result and remote branch hash, not by this pre-publication entry. No runtime tests were needed for the documentation-only publication.


### 2026-12-07 - Execute Thuy's PA5 preparation and integration package

Tool: Codex.
Request: Based on plan.md, perform Thuy's assigned work and document all her plan instructions in AI-LOG.md and brief.md. This is an English editorial restatement of the current direct request.

Instructions supplied by reference: `4b3b83b21b0de6d4b530bdcd37109381e898384c:plan.md`, section 3, "Thuy: preparation and integration work package". The following is the complete versioned package, not a reconstructed conversation:

````text
1. Own client and server formatter/linter proposals, commands, configuration and necessary gate-related fixes. Record dependency choices before installation; preserve React/BrowserRouter/plain CSS, existing tests and npm ci --ignore-scripts/offline compatibility. Coordinate unavoidable product changes through existing ownership; do not duplicate or silently rewrite My's shared handlers.
2. Once implementation is authorized, implement the gates and CI with the same commands on every push and explicit disposable PostgreSQL17 setup. Preserve node:test/assert/fetch, all original assertions and meaningful failing exit codes. No continue-on-error, swallowed failure, skip or misleading setup failure.
3. Capture honest per-gate RED/GREEN. If demonstrating deliberate failure in an isolated copy, label it as a PA5 demonstration and keep it distinct from historical assistant incidents and earlier Actions runs.
4. Build the complete rules timeline and setup guide from actual Git/config. Document Node, database, environment variables, seed/test isolation and exact client/server commands without real credentials.
5. Draft all seven HARNESS sections using verified existing records and integrate Tien's evidence packet when available. Assemble the whole-project AI-log and preliminary six-criterion assessment; mark unconfirmed actor/history claims as unresolved instead of waiting for My or inventing them.
6. Build the candidate client/dist and run preliminary gates, backend startup and basic browser smoke checks before handing over. Preserve exact source/output/version references, archive integrity and limitations.
7. Resolve technical/dossier inconsistencies with Tien and send the complete handoff in section 5 to My. Keep preparation moving without requiring My's early approval. Fix issues returned by My, with relevant verification.

Deliverable: one runnable candidate, gate/CI configuration and evidence, build, complete dossier draft, timeline, preliminary assessment, source/environment details and explicit remaining gaps. Final review belongs to My.
````

Shared instructions applied to Thuy: sections 1/2 retain attribution, starting-state limitations, stack and historical evidence; section 4 assigns her shared gate/CI/rules/plan/HARNESS/log/assessment integration and requires actual personal identity without impersonation or automatic teammate messages. Section 5 B1/C/E requires gate/setup/timeline preparation, combination with Tien's packet, pre-handoff verification and fixes after My's findings. Section 6 requires exact gate tool/command/location/introduction/RED references, incident detector/control/fix/rule/log/verifier/limits, real history and explicitly labelled deliberate demonstrations; no required type migration, optional hook only. Sections 7/8 preserve active source/dist/contracts/tests/run guides, whole-project log, archive hashes and the excluded private prompt; retain the PA4 snapshot before replacing the active report with PA5's six criteria. Release/final evidence needs corresponding authorization; no final score from PA4 and no invented final source hash, CI screenshot, tag or submitter.

The complete handoff required by section 5 is also supplied by reference:

````text
- Exact candidate commit when authorized, plus a list of any uncommitted changes; never call a dirty tree a frozen commit.
- Working client/server gate commands/configuration, lockfiles, real failure/success records, CI workflow/Actions URL and honest history limitations.
- Disposable database and environment setup, current run guides and a matching client/dist build.
- Complete seven-section HARNESS draft, cross-milestone incident packet, rules timeline and whole-project AI-log.
- Preliminary PA5 self-assessment with evidence for every claim, audit findings and an explicit unresolved-items list.
- Results of Thuy/Tien's pre-handoff checks so My performs final independent verification rather than initial setup or evidence collection.
````

My's independent final review and Tien's research/audit remain their work. Preparation continues without requiring My's early approval. Missing peer output is marked pending; final review findings will be fixed when actually provided. This request authorizes Thuy's implementation package and the necessary recorded development-only gate tools, but no new commit/amend/push/PR, final tag, packaging or submission.

Changed: Added root locked development-only formatter/linter tools, exact root format:check/lint/test/build scripts, Prettier/ESLint configuration and every-push/PR PostgreSQL17 workflow using the same three gate commands. Applied formatter output to active source and rewrote only the two C0/DEL regex expressions equivalently; original test files, contracts, seed semantics, checker and mock remain intact. Added reproducible isolated semantic per-gate RED/GREEN demonstrations, clean-candidate offline/gate/test/build/browser evidence and source-integrity checks. Replaced the long active rules with a concise entry point while retaining the exact full prior rules as binding docs/planning/PA4-AGENT-RULES.md; extracted all 13 historical revisions and exact diffs. Drafted the seven-section HARNESS, integrated existing verified PA4 incident references without claiming Tien's audit, prepared the preliminary six-criterion 75/100 assessment, rebuilt client/dist and created checks/pa5/THUY-HANDOFF.md with gaps. Updated plan status and recorded this full instruction package in both requested root documents.

Rejected: No test assertion edits, skip/only/todo, lint suppression, swallowed CI failure, production dependency/framework change, invented checkpoint/CI/history/person/approval/score or completed teammate work. No old log-entry rewrite, altered archive bytes, private personal prompt, environment/credential/upload publication, secret-history clean claim or fabricated browser result. No new commit/amend/push/PR/tag/ZIP/submission. Deliberate PA5 demonstrations remain separate from historical incidents. The initial ignored-path formatter demonstration did not fail; corrected its explicit ignore-file override and required exit 1 before claiming RED. Initial empty-scripts formatter setup and local module-path/encoding review errors are retained as limitations/corrected tooling issues, not security evidence.

Checks: Clean-file candidate (not a committed final checkout), Node22.23.5, dedicated disposable PostgreSQL17 database: all three npm ci --offline --ignore-scripts installs exit 0; formatter/lint exit 0; original suite 84/84 in 88.25 seconds, zero skipped/todo; retained production build exit 0; real built-client browser 41/41 with no runtime exceptions, refusal displays, PDF byte checks/private reads, restart persistence and rejected-session handling. External browser requests were intercepted; no OS-wide isolation claim. Every isolated gate demonstrates exit 1 and restored exit 0; test RED is 5 pass/1 semantic fail with all-account login control, GREEN 6/6. Git comparison preserves all 19 server/test paths, nine API documents, ten mock paths and 14 PA4 archive paths. Source review confirms formatting-only changes apart from two equivalent character expressions (all 65,536 UTF-16 code units checked). Verified actual fix references and unchanged checkpoint tests. Public Actions inventory returned zero runs; CI execution/screenshot and final exact-commit replay remain pending. Final documentation/integrity review is recorded in checks/pa5/implementation-review.json. No independent Tien/My review is claimed.


### 2026-12-07 - Publish Thuy's PA5 package on pa5-thuy

Tool: Codex.
Request: Push the completed Thuy PA5 work to branch pa5-thuy, with commit message feat: add thuy part for pa5. This is an English editorial restatement of the user's current direct request.
Changed: Prepared the new pa5-thuy branch and the reviewed implementation, gate configuration, retained build, dossier, complete instruction records and real local verification evidence for one user-requested commit. Recorded the new narrow commit/push authorization and retained the configured actual contributor identity. Earlier dirty-candidate records remain explicitly pre-publication evidence.
Rejected: No main push, force push, PR, amend/history rewrite, invented peer approval or CI outcome, final tag, ZIP or submission. No environment files, real credentials, uploads, dependencies, ignored scratch files or excluded personal foundation prompt are selected. Original server tests, contracts, checker, mock and archives remain unchanged.
Checks: Reviewed current Git status/diffs, protected paths, local gate/source-integrity evidence, contributor identity, origin and remote branch availability. The remote pa5-thuy branch was absent before preparation. Staged-path/content and whitespace review is recorded in checks/pa5/publication-review.json. The commit and push results and remote hash, rather than this preparatory entry, establish publication success. No runtime rerun is claimed for these publication-only documentation updates.

### 2026-12-07 — Verify assistant incidents across milestones

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Find three exact incidents across milestones with an automated detector and inspect the fixes.
Changed: Drafted HARNESS §5 input in `checks/pa5/tien-evidence-packet.md` and recorded the PA2 CTA, PA4 R6, and PA4 S5 cases in `summary.md`.
Rejected: Conflating the sidebar repair with the CTA, treating local RED as CI, or counting P07/P09/P12 missing-feature tests as assistant defects.
Checks: Inspected `de677ab`, `520e5cd`, the Nov 9 user detection and retest, R6 regression evidence and `9921838`, and the S5 checkpoint/RED/repair at `7539e47` and `77d9988`.

### 2026-12-07 — Trace rules changes, contributor attribution, and AI-log provenance

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Verify rules evolution, attribution, and earlier log records.
Changed: Added 13 rules revision pointers and attribution/log comparisons to `checks/pa5/tien-evidence-packet.md` and summarized them in `summary.md`.
Rejected: Treating a local ZIP as a confirmed submission or its embedded archives as proof of earlier PA2/PA3 submissions.
Checks: Compared rule history and source diffs, member tables, and the local ZIP’s three log hashes against the preserved copies after CRLF normalization. All three matched their respective snapshots.

### 2026-12-07 — Audit test assertions and gate evidence

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Check test preservation, distinguish the authorized S5 changes, and verify available gate evidence.
Changed: Recorded checkpoint ranges and open candidate checks in `checks/pa5/tien-evidence-packet.md` and `summary.md`.
Rejected: Treating a suppression-marker scan as a full assertion audit or a static check as final replay.
Checks: Reviewed test diffs and S5 assertions, and searched tracked source for suppression markers. Static contract check passed 27 endpoints and 118 pairs. GitHub returned zero visible Actions runs; no integrated candidate was available for gate execution.

### 2026-12-07 — Audit credential history and human decision records

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Check credential history and document the authorization and evidence behind irreversible actions.
Changed: Added redacted scan findings, environment field comparison, and HARNESS §6 draft rows to `checks/pa5/tien-evidence-packet.md` and summarized the gaps in `summary.md`.
Rejected: Printing matched values, overwriting PA4 audit output, or inferring a human operator from an app role or merge account.
Checks: Ran the scanner logic with its write omitted: 112 reachable commits, 835 selected history objects, 495 nonignored working files, no tracked private env path, and two hits on the same test fixture assignment. Compared the environment example to `env.mjs` and verified PR #18/#19 merger accounts and SHAs.

### 2026-12-07 — Prepare the PA5 evidence packet and provisional scoring

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Prepare a standalone packet and six provisional rubric rows for Thuý.
Changed: Created `checks/pa5/tien-evidence-packet.md` with draft sections, rubric band recommendations, and follow-ups; updated `summary.md` with the handoff status.
Rejected: Carrying over the PA4 score, overwriting the root assessment, or claiming teammate receipt or sign-off.
Checks: Cross-checked the six criterion maxima and three incident records against the PA5 rubric and inspected evidence. The packet is available locally.

### 2026-12-07 — Resolve the earlier-milestone incident evidence gap

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Use a supported alternative if the earlier lead cannot be tied to an exact detection and fix.
Changed: Marked the PA3 lead unverified and selected the documented PA2 CTA in `checks/pa5/tien-evidence-packet.md` and `summary.md`.
Rejected: Inferring the exact PA3 example from aggregate results and a multi-change commit.
Checks: Compared the PA3 log’s 87/88 note and the final 88/88 report with `b1c99a3`; confirmed the alternate PA2 trail and rule change in `520e5cd`.

### 2026-12-07 — Review the merged gates and integrate the PA5 dossier

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Review Thuý’s candidate before My’s final replay. After PR #20, proceed with the proposed dossier integration and reassessment.
Changed: Recorded that the integrated candidate was unavailable during the first audit. After the merge, reconciled the stashed documentation with Thuý’s version without dropping the stash. Integrated the PA2 incident, audit findings and committed gate references into `HARNESS.md`; updated the rules timeline, added the post-merge Actions inventory, and revised the provisional PA5 assessment to 80/100.
Rejected: Claiming review before the candidate was available, counting local demonstrations as red CI, or treating the merged candidate as My’s final replay.
Checks: Checked candidate availability during the original audit. After the pull, verified command parity and confirmed the main Actions run passed formatter, lint, tests and build at `5ecfaaa`. Compared the original test paths, contracts, mock and checker across the merge. No local runtime replay was claimed.


### 2026-12-07 — My's independent PA5 release-source review

Tool: ChatGPT (Codex).
Request: review the latest merged PA5 plan and teammate work, then complete My's assigned independent replay, dossier and scoring; provide patches for manual commit/push/tag.
Changed: replayed the root formatter, lint, test and build commands on a fresh worktree of 80f226e. Replayed the built-client walkthrough with a temporary Linux Chromium launch adaptation. Captured the actual Actions page and updated the verification claims, human gate and assessment.
Rejected: inventing an earlier red Actions run, attributing assistant-operated demo actions to a human, or presenting a candidate as an already tagged final release.
Checks: 84/84 server tests, 41/41 browser checks, zero runtime exceptions, all gate commands exit 0; six successful PA5 Actions runs. See checks/pa5/MY-FINAL-REVIEW.md. No source, test or gate changes.

### 2026-12-07 — My's retained PA4 Git work (first-person confirmation)

Tool: none for the manual Git actions and local RED/GREEN checks.
Request: My chose to keep Git publication and test-first review on her own machine and asked the assistant for patches and instructions only.
Changed: My confirms she personally ran RED/GREEN and the six scheduling commits and push. Git chronology: 16d5969, f34ce4a, 05e6ea4, 2a35454, 018cc20, e0e819c.
Rejected: delegating the Git commit/push. The assistant prepared the code and patches; My retained acceptance and publication control.
Checks: first-person confirmation obtained December 7, 2026, corroborated by the existing PA4 log's manual-commit instruction and the recorded branch history. No new historical test result was invented.

### 2026-12-07 — My's local PA5 acceptance gates

Tool: none for execution and inspection; ChatGPT supplied the replay script and instructions.
Request: My retained the release acceptance check on her own computer before committing the final dossier.
Changed: My ran the fresh committed-copy gate replay with PostgreSQL and generated checks/gates-final.txt. She inspected the tracked environment paths and AGENTS/AI-LOG histories.
Rejected: Treating assistant-generated candidate output as her own run, committing local environment files, or claiming an exact-tag replay before the final tag exists.
Checks: My supplied her terminal screenshot and output: all gates and build passed; 84 tests, 84 pass, 0 fail, 0 skipped; client/dist unchanged; only server/.env.example tracked. AGENTS has 14 revisions and AI-LOG history reaches PA2. See checks/gates-final.txt and HARNESS §6. The final tag and packaging are separate manual release steps.


### 2026-12-07 - Correct the PA5 dossier toward an evidence-backed 91-point claim

Tool: Codex.
Request: Improve the current PA5 work toward 91 points. This is an English editorial restatement of the user's request, not a guarantee of a lecturer mark or authorization for new commits/releases.
Changed: Corrected stale pending-audit/review and publication wording in the concise active rules. Added the complete 14-revision exact inventory, four-incident parent/fix/checkpoint/control audit and current redacted credential-history/source review. Reconciled human authorizations with actual assistant/manual execution and existing first-person Tool: none evidence. Made the environment example list the five names without values, with working defaults in HARNESS. A real default-Windows fresh clone failed Prettier on CRLF; added LF attributes only for formatter-owned paths, retained RED and verified the proposed attributes in a disposable clone. Replayed all seven install/gate/build commands in a fresh detached clone of 01324b6 with persisted LF checkout configuration. Updated the preliminary dossier claim from 88 to 91 as 15/21/25/17/10/3 and retained all historical limitations.
Rejected: No invented red CI, historical fix commit, human-only action, peer sign-off, prior submission provenance or guaranteed score. No test/assertion/seed/checker/product-source changes, weakened lint, dependency installation change or history rewrite. No new commit/amend/push/PR, final tag, ZIP or submission. Did not overwrite My's final-named replay or historical scanner outputs. Initial failed newline retries were setup attempts, not extra semantic incident claims; checkout refresh was needed to exercise the proposed attributes.
Checks: Fresh committed-source replay: root/client/server npm ci --offline --ignore-scripts, formatter, lint, original 84/84 tests and build all exit 0; build leaves the clone clean. The ordinary Windows clone genuinely fails format with 71 CRLF files; proposed LF attributes pass after rematerializing formatter-owned tracked files in that disposable clone. Test/archive attributes unchanged. Current redacted scan initially covers 121 reachable commits and 979 history objects; every reported test/CI candidate is reviewed without publishing values. Exact incident/control/checkpoint preservation verified. Final link, template, score, archive/log/protected-path and whitespace validation is recorded in checks/pa5/score91-review.json. Exact-final-tag and ZIP verification remain pending. No full browser rerun is claimed; current edits do not change product source/dist.


### 2026-12-07 - Create the requested PA5 repository ZIP

Tool: Codex.
Request: Create the assignment ZIP. This is an English editorial restatement of the user's current request. It authorizes local packaging and extracted-copy verification, not a new commit/push/final tag or submission.
Changed: Prepared a folder-containing ZIP named 24127086-24127248-24127308_91.zip from the current working tree and full local .git. Includes the uncommitted 91-point dossier corrections and retained build. Selected tracked/nonignored source plus Git metadata; excludes dependencies, private environment files, uploads, scratch files and the excluded personal foundation prompt. The package is explicitly a working-tree snapshot at HEAD 01324b6 with uncommitted changes and no final tag.
Rejected: No silent commit/amend/push/tag, hidden dirty-tree status or claim of exact-final-tag compliance. No GitHub Download ZIP/git archive, secret publication, prompt inclusion or submission. Preserved historical logs and exact source/archive evidence; copying rather than moving files.
Checks: Reviewed all local Git blob/commit/tag objects including unreachable objects: 1,197 scanned, no tracked private env path, and only the reviewed disposable-CI/test fixture candidates. Matched values are not printed. Actual ZIP path exclusions, extracted hashes, Git integrity and extracted-copy gates/build results will be recorded in checks/pa5/package-review.json and package-gates.txt after execution. This preparatory entry alone does not claim success.


Packaging verification result - December 7, 2026: the actual extracted snapshot passes all three offline installs, formatter, lint, 84/84 tests and build; retained dist reproduces byte-for-byte. Deep Git-tree inspection found the excluded personal prompt only under internal refs/codex recovery state, not any project branch/tag. The package copy excludes internal Codex checkpoint refs and prunes their unreferenced objects; all non-Codex refs/commit IDs and original workspace Git remain unchanged. git fsck passes and the private prompt object is absent from the package copy. The initially created intermediate ZIP is replaced by the sanitized final ZIP before delivery. Final ZIP file/hash/path verification is reported separately; no exact-final-tag or submission claim is made. Actual outputs: checks/pa5/package-gates.txt, package-review.json and package-git-sanitization.json.

## PA#6

### December 15, 2026 - Source organization and combined API reference

Tool: Codex.

Request: Clean the repository using the supplied FitLife and Tutor Assistant repositories as structural references, combine API architecture and contract into one file, and retain all applicable PA architecture/API requirements. The English restatement is in brief.md; no team member authorship or approval is inferred.

Changed: Separated backend routes and controllers and moved SQL/workflow modules to repositories, pure scheduling/file helpers to services, and campaign/setup checks to validators. Organized frontend pages, shared UI, auth context, HTTP/CV helpers, styles and pure form models. Removed six re-export-only barrels and eight empty .gitkeep files. Moved the historical root summary.md to docs/planning/PA5-TIEN-SUMMARY.md. Replaced stale navigation/README text, added the supplied PA6 PDF and reading guide, and generated docs/api-architecture.md from the canonical contract sources. Added docs:api/docs:api:check, with the same drift check in CI. Rebuilt retained client/dist.

Rejected: Deleting archives, tests, CI/test evidence, mock, supplied checker or canonical per-resource contracts would discard PA requirements/evidence. The sample repositories' databases, cloud/ORM requirements and authentication/storage shortcuts were not adopted. Original assertions, role checks, upload validation and workflow transaction order were retained. No history was rewritten or new historical checkpoint invented.

Checks: Before refactoring, formatter/lint and all 84 original tests passed on Node 22.23.5. Structural verification compares the 27 extracted route handlers and middleware plus moved module ASTs, checks 379 protected-file hashes and checks all 236 HTTP/shell example blocks in the combined document. Initial post-extraction lint caught three unused config parameters; those were removed. Review also caught a temporary CSS relocation omission, restored from the pre-change snapshot before the successful build. Final local gate/browser output and exact limitations are recorded in checks/pa6/cleanup-review.md; no remote CI or committed demo-source result is claimed.

Verification result for the December 15 cleanup: all five recorded local commands pass; the original suite is 84/84 with zero skipped; the built-client browser regression is 41/41 with no captured runtime exceptions. Protected hash/AST/example checks pass. The generated-document gate rejects deliberate drift and passes after restoration. These are uncommitted working-tree results; the remaining live-demo/release requirements are listed in checks/pa6/cleanup-review.md.

### December 15, 2026 - Public website and shared visual foundation

Tool: Codex.

Request: Implement the supplied public-website request using Headspace's rendered website as the visual source of truth, with original ClubFlow content, shared components and live published recruitment. The faithful English editorial restatement is appended in brief.md. Local implementation/verification was authorized; no member authorship, human acceptance or release permission is inferred.

Changed: Inspected live reference DOM, computed styles, loaded font families, desktop/mobile layout and CTA hover with Edge/Playwright. Recorded measurements and deliberate differences in DESIGN.md. Added scoped public tokens/components, original SVG community/journey artwork, local SIL-OFL DM Sans and responsive navigation/footer. Added Home, Recruitment and About Us; styled the existing sign-in form at /login while retaining /sign-in compatibility. Public campaign reads remain anonymous even for Executives and defensively require published status. Existing server-derived availability, advertised dates and role-aware validated next destination remain authoritative. Apply preserves the selected position. Added loading/error/retry/empty/closed states, native disclosures, reduced-motion handling and route focus. Updated current frontend/architecture documentation and retained build; preserved the existing source reorganization.

Rejected: Copying proprietary Apercu, Headspace's logo/artwork or unlicensed assets; hardcoded recruitment data; draft exposure; client-invented closing rules; duplicate auth; new backend modules/dependencies; fabricated club history, testimonials or approvals. Did not change original server tests, per-resource contracts, mock, checker or archives. No commit/amend/push/PR/tag/ZIP/submission or human-only action was performed. No historical checkpoint, incident or exact-tag replay was invented.

Checks: Formatter/lint/build/document-drift checks pass. Original backend suite passes 84/84, zero skipped. Final built-client browser review passes 20 behavior/layout checks and 16 axe scans with zero reported violations at 1440/768/390/320px. Real login/selected-position return uses the existing randomized-schema fixture without application submission; edge states are labeled synthetic response interceptions. Current ordinary campaign was only read, not reset. Protected paths compared against HEAD; actual details/screenshots/reproduction and limitations are in checks/pa6/public-website/review.md. Scratch-review locator and encoding setup errors were corrected before the successful final run; no product incident or historical RED is claimed. Node was v24.17.0; this is local uncommitted evidence, not the earlier Node 22 source replay or a new remote CI pass.

### December 15, 2026 - Root development command

Tool: Codex.
Request: Investigate why npm run dev no longer works.
Changed: Confirmed the root package had no dev script while client/package.json retained its Vite dev command. Added a root dev alias forwarding to npm --prefix client run dev and updated FRONTEND.md. Existing API start remains a separate command.
Rejected: Adding dependencies or changing the existing client/server startup behavior. No commit or release action.
Checks: npm run dev from root starts Vite successfully at http://127.0.0.1:5173/ in 319ms. Initial package formatting warning corrected with Prettier; package check passes afterward. Existing backend listens on port 3001. No original tests, API contracts or mock files changed.


### December 15, 2026 - Align brief workflow and split pages with module handlers

Tool: Codex.

Request: Re-read the original project brief, fix the screens to their required functions, split each page and connect its own module handling. English editorial restatement appended to brief.md; local implementation/verification only.

Changed: Corrected the earlier scope explanation: the brief's three core screens are Executive campaign creation, application review and interview scheduling; Home/Recruitment/About remain public additions. Split grouped page files and removed the central FeatureRoutes adapter collection. Added module hooks for data loading, forms/actions, auth, CV viewing, review, setup, scheduling, assessments/results and own views; retained reusable components/pure helpers. Added actual Executive entry and persistent workflow navigation, post-publication Applications/setup links, distinct applicant counts, drawer focus return, confirmed review controls, API-based confirmation blockers and a final confirmation dialog. Kept role guards, private data boundaries, server-derived availability and original D2 lifecycle. Updated current route/handler/API documentation and retained build.

Rejected: Treating the three public pages as replacements for the brief's Executive screens, generic placeholder workspaces, invented data/host-club IDs, new endpoints/business rules, client-only authorization, weakened checks, changed seed/contracts/original tests, retrospective checkpoint/author claims or rewriting historical evidence. No commit/amend/push/PR/tag/ZIP/submission or teammate acceptance was performed.

Checks: Final formatter/lint/build/docs drift checks pass; original suite 84/84, no skipped tests. Final built-client workflow 31 checks and public regression 20 checks pass; 16 public/auth axe scans report zero violations; no browser runtime exception. Workflow uses the real Express/PostgreSQL randomized-schema fixture, creates two synthetic applications, exercises independent review/private notes, genuine same-applicant conflict, saved/reloaded draft, explicit confirmation/read-only locks, two assigned assessments, publication and own notifications. All 375 protected files are byte-identical to task start. Initial extraction lint errors and JSX-left-in-handler build failure were corrected; the success rendering remains in the component. A test-fixture ID setup error was corrected without changing assertions. Exact local outputs, screenshots, source/runtime provenance and limits are in checks/pa6/page-modules/review.md. No new historical RED or remote CI pass is claimed.

### December 15, 2026 - Selective FitLife API and migration organization

Tool: Codex.

Request: Apply the useful FitLife structure selectively and retain ClubFlow's existing implementation where it fits better. The request is restated in English in brief.md; no contributor ownership or release approval is inferred.

Changed: Reviewed FitLife at 6a61217, then grouped client endpoint/method/payload operations into per-module API clients while page hooks retain state and orchestration. Preserved relative requests, token/401 behavior, public anonymity and private CV handling. Extracted existing migration registry/version ledger/advisory-lock logic from seed into a shared helper and added an explicit db:migrate command which applies pending versions without seed/reset/uploads. Seed retains its original transaction, fixture records, password hashing and staged CV file rollback. Kept both SQL migrations unchanged. Added the DB guide and current architecture/run-guide updates; rebuilt retained dist.

Rejected: SQL Server/ORM or dependency changes, raw-SQL replacement of the password/PDF seed, automatic startup migration/reset, moving required DB paths, pass-through backend services, stored-procedure rewrites, demo role-picker authentication, cross-account caching, API/contract/rule changes, modified original assertions or fabricated history. No commit/amend/push/PR/tag/ZIP/submission.

Checks: Original suite 84/84; new isolated migration checks 6/6 (fresh, repeat/preservation, older-schema upgrade, real SQL rollback, concurrency, namespace rejection). Formatter/lint/build/docs drift pass; the new DB README's initial formatter warning was corrected. Built-client real workflow 31 checks and public/auth regression 20 checks pass; 16 axe scans report zero violations and no browser runtime exception. All 377 protected files, including the original SQL, tests, contracts, mock, archives/checker and PA4 evidence, are byte-identical to task start. Tests use disposable randomized schemas and synthetic CVs; the normal clubflow schema was not migrated/reset. Exact outputs, reference, source/runtime provenance, remaining limitations and reproduction are in checks/pa6/fitlife-adaptation/review.md. This is uncommitted local evidence, not new remote CI, human acceptance or a final-tag replay.

### December 15, 2026 - Profile account selector and isolated seeded demo

Tool: Codex.

Request: Add account/data seed and apply migrations. After clarification that self-service registration is outside scope, the user chose a Profile icon for switching provided roles/accounts instead. Final scope and original/revised requests are restated in brief.md.

Changed: Added shared Profile menu to public/workspace headers with account identity, workspace, sign out and provided-account suggestions. Suggestions prefill email only and require a real password/API login. Switching clears old sessions, preserves only role-allowed next paths, clears form errors/password and cancels old pending login; JWT/backend remain authoritative. Added root db:seed alias. Created a new local empty demo database and private synthetic upload root, applied the existing migrations/seed, verified all five real logins/open public campaign/owner PDF and updated private local env to that target. Initial records remain the original five accounts, three departments/positions/applications/PDFs, two rooms/three slots; future schedule/assessment/results are created by workflow. Updated current guides and retained build.

Rejected: Registration outside the agreed scope, role-picker bypass, client-selected role/identity in login, embedded selector passwords, invented approvals/teammate contributions, new endpoints/schema changes, altered original fixtures/assertions and release actions. Automatic approval review rejected a broad backup of the initially configured DB/CV directory as potentially containing data outside the proven disposable seed; the rejected command was not executed or bypassed. Used a newly created empty demo DB instead, leaving the old DB/files intact. Private env remains untracked; no backup containing current table/CV data or credentials was published.

Checks: Formatter/lint/build/docs check pass; original suite 84/84, zero skipped. Profile 15, workflow 31 and public/auth 20 checks pass; 20 profile/public axe scans report zero violations and no browser runtime exception. Tested no grant on role selection, wrong-password refusal, all three actual roles, signout, next preservation and pending old-login cancellation. Root migrate and seed ran only after exact new-demo-target verification. API 3001 was started against the new config and five seeded logins rechecked. All 377 protected files are byte-identical to task start. An initial browser outside-click locator covered by the mobile popup was corrected without weakening assertions. Full sanitized target/outputs/screenshots, approval rejection explanation and limits are in checks/pa6/profile-seed/review.md. Preview helper stopped; no Vite dev was started. No commit/amend/push/PR/tag/ZIP/submission or remote CI claim.

### December 15, 2026 - Remove Profile account switching and match brand color

Tool: Codex.
Request: Remove Switch account from the Profile popup and match its color to ClubFlow.
Changed: Removed the shared popup's account suggestions, switch handler/imports and obsolete selector styling. Kept guest Sign in and signed-in account details/My workspace/Sign out. Replaced the blue icon background with ClubFlow orange (#ff8a3d via the existing token/fallback), using a dark glyph for contrast and an orange hover. Updated current frontend/architecture documentation and rebuilt retained dist.
Rejected: No authentication, database, seed, API-contract or original test changes; no new dependency or release action.
Checks: Formatter, lint, build and API-document drift check pass. Existing React Router bundler warnings remain. No backend-suite rerun or new browser acceptance is claimed for this limited UI change. Protected-path diff is unchanged; no commit/push/tag/submission.

### December 15, 2026 - Role Overview with live workflow statistics

Tool: Codex.

Request: Replace Executive/Interviewer Home entry with Overview and show scheduling/interview statistics. The current English restatement is appended to brief.md; no new release or ownership claim is inferred.

Changed: Added Executive Overview page/handler at /exec and Interviewer Overview page/handler at /interviewer. The latter is the Interviewer default while /interviews remains the full own-assignment list. Staff root entry and public Home navigation lead to their Overview; guest/Applicant Home remains public. Workspace/Profile targets follow role homes. Added shared OverviewStats and pure count/queue helpers. Executive reads existing current campaign/applications/schedule/results endpoints; Interviewer reads only assigned interviews. Counts distinguish applications/people, draft/confirmed placements, unassigned/conflict rows, assessment backlog and saved/published results. Added scoped loading/error/retry/refresh and responsive layout; updated current route/module/architecture guides and retained dist.

Rejected: Advanced analytics/trend storage, invented counts or attendance/completion inferred from browser time, treating failed reads as zeros, unconfirmed/global interviews or screening notes for Interviewer, new endpoints/migrations/seed resets, weakened role guards or altered original tests/contracts. No commit/amend/push/PR/tag/ZIP/submission or teammate acceptance was performed.

Checks: 7/7 pure statistics cases; final built Overview browser 24 checks and complete workflow regression 31 checks pass. Verified real screening/generation/genuine same-applicant conflict/confirmation/assessment/decision/publication updates, partial failure recovery, missing campaign, default/root/nav entry and role isolation in disposable fixture schemas. Eight Overview axe scans at 1440/768/390/320px report zero violations and no captured browser runtime exception. Formatter/lint/build/docs drift pass. All 377 protected files are byte-identical to task start. No backend source changed; the previous original 84/84 result was not rerun or relabeled as new evidence. Programmatic previews closed themselves and the user's Vite dev/database were left intact. Exact outputs/screenshots/runtime/source boundaries are in checks/pa6/overview/review.md.

### December 15, 2026 - Short task table and API/architecture review

Tool: Codex.
Request: Explain the task split simply, shorten its table, check API contract cleanliness and consolidate architecture/API reading using the linked FitLife module-01 example.
Changed: Added docs/planning/PA6-TASKS.md with three ownership rows and independent-fixture guidance. Restructured scripts/build-api-docs.mjs and regenerated docs/api-architecture.md into architecture, shared conventions, eight module endpoint tables, expandable complete contracts and execution rules. Historical status lines are omitted only from the generated reading view and linked as historical source; canonical per-resource files remain untouched. Added documentation navigation and the English editorial request in brief.md.
Rejected: Replacing the stack or API conventions with FitLife's, deleting canonical contracts, changing endpoints/examples/behavior, claiming pending D8 owner decisions are resolved, modifying original checker/tests/mock or resetting demo data. No delegation or Vietnamese writing skill was used.
Checks: Original default checker 118/118 across 27 endpoints on fresh isolated fixtures per resource; only two JWT and one PDF value notes. Initial Node 24 Windows shutdown assertion was retained and rerun with installed Node 22.23.5, without changing checker/assertions. Root format/lint/build/docs drift pass; original backend suite 84/84, zero skipped. Route inventory matches the index in both directions; 236 executable fences are identical, all local links resolve, and 377 protected files are unchanged. The initial missing-review-link check was rerun after creating the review. No new browser acceptance, remote CI, commit/push/tag/package/submission or contribution-share claim. Evidence and exact limits: checks/pa6/api-docs/review.md.

### December 15, 2026 - Remove implemented features from remaining task plan

Tool: Codex.
Request: Exclude existing functionality from the phase-based task assignment.
Changed: Read the current page/router inventory, API and Overview verification and PA6 requirements. Replaced PA6-TASKS.md with an English remaining-work plan: human review/understanding, timed full-flow rehearsal and real bug fixes, then presentation/oral materials. Marked F1-F11 and shared infrastructure as implemented, distinguished prior local checks from pending human/PA6 acceptance, and noted final deliverables were not found in the active repo rather than claiming they do not exist externally. Replaced the previous task table whose Vietnamese text was visibly corrupted by the earlier shell encoding path.
Rejected: Rebuilding existing modules, assigning synthetic contribution shares, treating prior automated tests as a completed PA6 rehearsal, resetting data, altering canonical contracts or publishing without authorization.
Checks: Documentation-only; API generation drift and targeted whitespace checks pass. Existing 84/84 backend and 118/118 contract results were read, not rerun or relabeled as new evidence. No product behavior, original tests/mock/contracts or release action changed.

### December 15, 2026 - Publish frontend and project-structure work

Tool: Codex.
Request: Commit/push accumulated work on feat-overall-frontend-and-project-structure with a matching message. This is explicit branch publication authorization, superseding earlier local-only limits for this action.
Changed: Reviewed the dirty workspace, target branch/remote, pending runtime/config changes, original-path preservation and publishable-file sizes. Prepared branch publication with message feat: overall frontend and project structure, preserving prior dossier/source organization and frontend work together with its evidence. Added this dated authorization record without rewriting earlier local-only history.
Rejected: Private .env files, uploads, temporary/runtime files, internal recovery snapshots, invented authors or approval, force push, main merge, PR, final tag or submission.
Checks: Secret-pattern scan of 670 publishable text files found no private path or secret token; its sole credential-URL match is the already tracked, disposable localhost CI database account in gates.yml. The latest unchanged runtime source passed format/lint/build/docs drift, original backend 84/84 and original default contract 118/118 on Node 22.23.5; no new rerun or remote CI pass is claimed here. Original server/test, docs/api and mock diffs remain empty. Commit/push output will identify the actual published source; no final-tag replay is claimed.

### 2026-12-16 — Preview campaign without saving edits

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Change Campaign Preview so unsaved edits do not survive reload, after checking whether contracts or tests require persistence.
Changed: Updated `useCampaignEditorForm.js` and `CampaignEditorForm.jsx` to display a local Preview snapshot without saving. Retained the saved preview for read-only campaigns and rebuilt `client/dist`.
Rejected: Did not change the API contract or existing tests; neither requires preview to save. The separate layout suggestions were outside this change.
Checks: Real-backend browser regression failed before the fix on a PUT during Preview and passed after it; reload restores saved fields, explicit saves survive reload, and publish and Applicant smoke checks pass. Completed backend suite 84/84 with zero skips after earlier runner timeouts; format, lint, docs sync and build passed. Isolated lint excluded only temporary verification scripts not in the repo. No commit or publish action.

### 2026-12-17 — Applicant interview slot labels

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Proceed with the Applicant submission step and verify its existing contract behavior.
Changed: `ApplicationForm.jsx` and `utils/application.js` render compact time ranges and identify Asia/Saigon in the slot legend; rebuilt `client/dist`.
Rejected: Unnecessary changes to validation, slot IDs, submission logic, backend contracts or existing tests.
Checks: 19/19 targeted tests passed. Real-backend browser checks passed for slot validation, separate submissions, duplicate redirect, reload, and retained CV, motivation and availability after a genuine closed-campaign refusal. Layout checks passed at 390 and 1440 px. Format, lint, API-doc sync and build passed; isolated lint excluded scratch tooling and database directories outside the repository.

### 2026-12-20 — Clarify Applicant status and notifications

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Proceed with the Applicant own-applications and notifications step.
Changed: Applicant list and detail views distinguish CV screening, confirmed interviews, and published results. `ApplicationLabels.jsx` reuses the compact interview range and labels the room; the notifications screen directs applicants to the linked result. Rebuilt `client/dist`.
Rejected: Inferring draft interview or unpublished result state in the client, and changing the backend, contracts or existing tests.
Checks: 19/19 targeted application and integration tests passed. Real-backend browser checks passed for owner CV access, visibility before confirmation and publication, distinct published decisions, and recipient-specific notifications; 390/1440 px layout checks passed. Format, lint, API-doc sync and production build passed in the isolated copy; lint excluded only scratch tooling and scratch database paths.

### 2026-12-20 — Align My Applications filters and result summary

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Implement the approved My Applications filter sizing and matching-count changes.
Changed: Scoped the scalable control height in `campaign.css`, moved the timezone to the total, and gated the live matching count on a nonblank search in `MyApplicationsScreen.jsx`. Rebuilt `client/dist`.
Rejected: No filter-hook or form rewrite; checks did not reproduce a filtering or submission defect. No table layout, contract or existing test change.
Checks: Browser measured equal 48/60 px control heights at 390/768/1440 px with 16/20 px root fonts; keyboard, count states and the real-backend workflow passed. Controlled responses verified pagination reset and error-to-empty retry. Format, lint, API-doc sync and build passed; isolated lint excluded temporary harness files and scratch database paths.

### 2026-12-20 — Improve Campaign and Applicant page layout

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Proceed with the UI consistency plan while preserving the original template.
Changed: Grouped Campaign actions and preview before the department editor; arranged Apply status and Submit, Application Details cards, and Notifications with page-scoped layout rules in `owned-page-layout.css`. Rebuilt `client/dist`.
Rejected: Shared-template restyling and uncoordinated edits to the Executive screens assigned to teammates.
Checks: Measured affected layouts at 390/768/1440 px. Real-backend browser regression, format, lint, API-doc sync and build passed. Isolated lint excluded local scratch harness and database paths. No backend suite rerun for the layout-only changes.

### 2026-12-20 — Replay the PA6 candidate

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Proceed with candidate integration verification and function-level walkthrough preparation.
Changed: Added `checks/pa6/tien-step6-review.md` and linked it from the evidence index. Recorded the candidate, verified scope and remaining rehearsal tasks.
Rejected: Counting the automated replay as a human rehearsal or attributing the pre-existing Preview failure to the assistant.
Checks: On isolated `4e809e7`, format, lint, build, API-doc sync, 84/84 backend tests, 118/118 default contract examples, and both browser passes succeeded. The fresh-flow segment used A04/A05 and ran in 8.63 seconds with mixed UI/API actions.
### 2026-12-19 — My's final ClubFlow implementation

- Tool — Codex.
- Request — Complete My's frontend and backend responsibilities from the team brief. Use existing accounts, the shared template and the original API contract. Publish on a separate branch.
- Changed — Added demo account selectors on sign-in. Grouped Results under Application Review and Interview Setup under Interview Scheduling. Refined Overview links and the schedule editor. Added discard back to the last saved draft and included conflict messages in the CSV. Corrected the server's unassigned reason when an Executive clears a placement, while retaining the generation diagnostics.
- Rejected — A duplicate signup or auth flow and a new scheduling API.
- Checks — The HTTP regression reproduced the incorrect unassigned reason before the fix. PostgreSQL 17.12 then passed all 86 backend tests. Chromium completed the end-to-end workflow with 33 checks, including mobile layout at 390 px, conflict validation, discard, persisted save, confirmation and role visibility. Formatter, lint, API docs and production build passed.

### 2026-12-21 — Integrate My’s daisyUI branch

Tool: OpenCode (openai/gpt-6.2-sol).
Request: Integrate My’s branch, keep Preview read-only, extend the existing daisyUI setup to the Applicant screens, and run formal checks.
Changed: Resolved the local merge with `e00dada`, retained `openPreview` and `closePreview` alongside collapsible departments, adopted prefixed components on the four Applicant screens, and rebuilt `client/dist`. Added the integration verification report.
Rejected: Restoring Preview’s implicit save or replacing native Applicant selection and upload controls.
Checks: 86/86 backend tests, 118/118 default contract examples, formatting, lint, API-doc sync, build, and both browser replays passed on isolated staged tree `a6cd0ef`. An initial UI-driven run encountered a harness navigation race; the corrected replay passed. No merge commit or push was made.

### PA#5 follow-up - 2026-12-27 - Host club edit checkpoint

The operator requested an editable Host club field including persistence. Before implementation, record an additive PUT /api/campaigns/current change: optional hostClubName renames the existing club with the draft in one transaction. Keep hostClubId, existing requests, Executive authorization and confirmation locks. No new club or role change. This is an operator request, not a product-owner ruling.

2026-12-27 verification. The new HTTP rename test first received 400 instead of 200. After the change, 88/88 backend tests passed. An isolated Edge run checked blank-name validation, preview, save, reload, publication and the public name. Lint, API sync and the temporary-output client build passed. No demo data was edited.

### 2026-12-28 — Prepare class-demo deployment checks

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Proceed with the class-demo deployment plan, preserving smoke assertions and committing only if needed to run the smoke test.
Changed: Extended `checks/deploy/smoke.mjs` with recruitment routing, a synthetic application upload and exact CV readback; clarified runtime seeding in `render.yaml` and recorded changes and hosted status in `checks/deploy/review.md`, `checks/README.md` and the API Changes sections.
Rejected: No placeholder live rewrite or hosted seed/restart without a verified backend origin and host access. No commit or push was needed for local smoke checks.
Checks: Loopback fixture passed all three smoke modes and correctly failed on altered PDF bytes and an API path served as SPA HTML. Locked-install build, lint, API docs sync and four foundation tests passed. Standard formatting flagged two unchanged CRLF files. Full PostgreSQL tests and hosted verification were not run.

### 2026-12-28 — Connect the Vercel demo to the tunnel

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Use the confirmed `client` Vercel root and connect the existing frontend to the supplied demo tunnel.
Changed: Replaced the local Vercel draft with `client/vercel.json`, putting the API rewrite ahead of the SPA fallback, and recorded the temporary demo setup and status in the deployment runbook and API change log.
Rejected: No reseed or change to smoke assertions. Vercel publication remains pending.
Checks: Direct tunnel returned the published, open campaign, local rewrite ordering and fallback exclusions passed, and JSON formatting and API docs sync passed. The existing Vercel campaign URL still returned 404 before redeployment.

### 2026-12-28 — Publish the demo routing update

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Proceed with committing and pushing the prepared Vercel routing update to the demo branch and checking the preview.
Changed: Prepared the routing config, deployment runbook and API change record together for `deploy`.
Rejected: No changes to the smoke assertions or backend behavior.
Checks: The tunnel campaign endpoint returned the seeded campaign, and the API doc sync, JSON formatting and protected-path diff checks passed before publication.

### 2026-12-29 — Show applicant-selected interview times in Vietnamese

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Implement and commit the Vietnamese wording after the operator approved the message with the applicant's selected times.
Changed: `server/src/services/scheduling.mjs` reports the applicant's actual selected times when the Executive picks an existing slot outside that applicant's availability. The Executive form already renders this field error.
Rejected: Replaced the uncommitted generic English UI rewrite with the approved targeted message; retained scheduling rules and other validation messages.
Checks: The HTTP probe verified the exact A01 error and successful validation of adjacent slots. All 93 server tests, lint, API-doc sync and formatting for the changed file passed. Repository-wide formatting still flags two unchanged server files.

### 2026-12-29 — Show upcoming published campaigns

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Make a published campaign visible before its application window opens and explain when applications open.
Changed: Public campaign context retains API `serverTime` to detect upcoming campaigns. Home and Recruitment share an opening-time status, and Recruitment exposes upcoming roles with disabled application buttons.
Rejected: No changes to the workflow clock, application eligibility, API contract, or existing tests. The previously reported deployed page was not reproduced because its URL was not supplied.
Checks: Signed-out Edge against the Vite build and an isolated real Express/PostgreSQL fixture showed the upcoming campaign on Home and Recruitment, visible roles, and disabled Apply. An early application POST returned 409 CAMPAIGN_CLOSED. All 93 server tests, lint, build and API-doc sync passed; full formatting flags two unchanged server files.

### 2026-12-29 — Collapse recruitment departments by default

Tool: OpenCode (openai/gpt-6.2-sol)
Request: Make the departments panel start collapsed for upcoming campaigns as well as open and closed campaigns.
Changed: `client/src/components/public/CampaignOverview.jsx` initializes the departments panel as collapsed regardless of campaign status.
Rejected: Nothing rejected.
Checks: Repository lint, formatting for the changed component, and protected-path diff checks passed.
