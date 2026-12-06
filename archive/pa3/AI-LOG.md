# ClubFlow - Team AI Usage Log

Course: CSC13008. The existing entries below are PA2 history; PA3 entries are appended under `## PA#3`. Repository: https://github.com/tranhkmy/wad-clubflow. Tools recorded below: Codex and the tools named in individual contributions. Entries distinguish assistant checks from human review; no blanket claim of completed human review is made.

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

### 2026-12-04 — Revise the PA4 API contracts

Tool: OpenCode, openai/gpt-6.2-sol
Request: Check whether the PA4 rubric requires a state matrix, remove its last brief/log entries if it does not, and carry out Step 2 of plan.md.
Changed: Removed the prior standalone matrix entries from brief.md and AI-LOG.md at the user's request. Updated docs/api/ and FRONTEND.md for fresh-seed execution, campaign draft and publication examples, R3, studentB/A03 and studentA/A04, and result/notification examples.
Rejected: Treating the optional matrix as a submission requirement or treating a static PASS as live PA4 verification.
Checks: node checks/pa4/static-contract-check.mjs --repo . passed (118 pairs, 27 endpoints); git diff --exit-code -- mock server/test showed no changes. No live checker run.

### 2026-12-06 — Specify the PA4 schema and seed

Tool: OpenCode, openai/gpt-6.2-sol
Request: Document the PostgreSQL 17 data model, starting fixtures, and seed/reset behavior as preparation for PA4.
Changed: Added BACKEND.md with proposed relationships, demo accounts, exact seed state, clock progression, and future verification steps for reseeding and ordinary restarts.
Rejected: Kept backend scaffolding, database setup, and live PA4 checks out of this documentation step.
Checks: Cross-checked the seed against the committed API examples; the static checker passed 118 pairs across 27 endpoints. No live API or database verification was run.