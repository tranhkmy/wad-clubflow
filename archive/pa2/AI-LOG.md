# ClubFlow - Team AI Usage Log

Course: CSC13008, PA2. Repository: https://github.com/tranhkmy/wad-clubflow. Tools recorded below: Codex and the tools named in individual contributions. Entries distinguish assistant checks from human review; no blanket claim of completed human review is made.

## Campaign implementation and revisions

Tool: Codex. Actual requests and executed implementation checks are preserved in [checks/campaign-ai-log.md](checks/campaign-ai-log.md) and brief.md. Files: index.html, styles.css, css/campaign.css, js/campaign.js, assigned brief/rules and campaign evidence. Changed: static campaign form, browser-local draft/publication, preview, responsive dashboard; later user-requested compaction and removal of redundant progress cards. Found/corrected: Unicode corruption caught visually; error-summary focus outline; exact evidence and limitations are in the linked campaign record. User's separate personal revision log is not included in this repository upload.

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
