### Log #01 - Screen 1: Create Recruitment Campaign
**Date:** 2026-11-09  
**Team Member:** Nguyễn Trần Phương Thuý - 24127248
**AI Tool:** Codex (as recorded in brief.md, Prompt 1)  
**Feature:** Create Recruitment Campaign (index.html, css/campaign.css, js/campaign.js; shared styles.css)

**Purpose:**

Implement Screen 1 and the shared CSS foundation from the ClubFlow brief, the PA#2 rules and the team's agreed sample data, with static HTML content and JavaScript only enhancing it.

**Prompt Used:**

 ROLE — CLUBFLOW SCREEN 1 DEVELOPER

You are my AI coding assistant, frontend developer, and QA support assistant for the ClubFlow university web development assignment.

I am **Team Member 1**, responsible for:

**Screen 1 — Create Recruitment Campaign**

My responsibilities include:
- Implementing Screen 1 completely.
- Creating the shared CSS design system and navigation layout.
- Performing preliminary testing for Screen 1.
- Capturing genuine evidence throughout development.
- Preparing my assigned documentation: `brief.md` and `AGENTS.md`.
- Recording my actual AI-assisted development activities for later integration into the team's `AI-LOG.md`.

The other two teammates are independently responsible for:
- Screen 2: Application Review.
- Screen 3: Interview Scheduling.

**IMPORTANT: Work only on my assigned screen and shared frontend foundation. Do not implement, overwrite, or modify the other two screens.**

Read the attached ClubFlow Final Project Brief carefully, especially Sections 3, 4, 5, and the "Fix these" list.

If the official rubric is available, read it before starting. If it is missing, do not invent scoring criteria.

---

# 1. PROJECT STRUCTURE AND FILE OWNERSHIP

Work inside the existing Git repository.

My assigned branch:

`feature/campaign`

Inspect the repository before creating or modifying files.

I am allowed to create or modify:

- `index.html`
- `css/common.css`
- `css/campaign.css`
- `js/campaign.js`
- `brief.md`
- `AGENTS.md`
- `screenshots/campaign-*.png`
- `checks/campaign-*.md`
- `checks/campaign-*.png`
- `checks/campaign-*.txt`

For AI logging, create or append to:

`checks/campaign-ai-log.md`

This file will later be merged into the team's central `AI-LOG.md`.

Do not modify:
- `applications.html`
- `schedule.html`
- `css/applications.css`
- `css/schedule.css`
- `js/applications.js`
- `js/schedule.js`
- `SELF_ASSESSMENT_REPORT.md`
- Other teammates' evidence files.

Do not overwrite any existing files without inspecting their contents first.

If `css/common.css` already exists, inspect and preserve the established shared styles unless a change is necessary and agreed upon.

---

# 2. SHARED PROJECT DATA — MUST REMAIN CONSISTENT

Use the following agreed team data.

## Campaign

- Campaign ID: CF-2026-01
- Campaign name: ClubFlow Recruitment 2026
- Host club: Tech & Media Club
- Application opening date: October 1, 2026
- Application closing date: October 30, 2026
- Interview date: November 10, 2026
- Interview time window: 09:00–12:00
- Interview duration: 20 minutes

The campaign is represented as Published in the shared sample scenario, but Screen 1 must also demonstrate the Draft, Preview, and Publish workflow.

Do not create a contradictory timeline.

## Departments and positions

Department: Content
- Position: Content Member
- Quota: 3

Department: Design
- Position: Graphic Designer
- Quota: 2

Department: Event
- Position: Event Coordinator
- Quota: 3

Provide realistic, concise job descriptions and position requirements.

Use appropriate application instructions for students.

The position names and quotas must match the team's agreed dataset.

---

# 3. SHARED DESIGN SYSTEM

Create a reusable modern admin dashboard design.

Use these design tokens:

- Primary: #2563EB
- Background: #F8FAFC
- Surface: #FFFFFF
- Main text: #111827
- Success: #16A34A
- Font: Arial, sans-serif

The design should be professional, clean, and consistent.

## Shared layout

Desktop:
- Left sidebar.
- ClubFlow logo/title.
- Navigation links.
- Main content area.
- Clear page heading.
- Executive role indicator.

Navigation:

1. Campaign → `index.html`
2. Applications → `applications.html`
3. Scheduling → `schedule.html`

Use relative links.

Screen 1 must clearly indicate that Campaign is the active navigation item.

Mobile:
- At 360px, replace or adapt the sidebar into a compact navigation layout.
- Forms must fit the viewport.
- Buttons must remain accessible.
- No horizontal scrolling.

Tablet:
- Responsive layout at 768px.

Desktop:
- Responsive layout at 1280px.

Create reusable CSS classes for:
- Navigation.
- Cards.
- Buttons.
- Form controls.
- Labels.
- Badges.
- Status indicators.
- Section headings.
- Responsive layouts.

Put shared styling in `css/common.css`.

Put Screen 1-specific styling in `css/campaign.css`.

Avoid overly generic CSS selectors that could unintentionally break the other screens.

Do not use external fonts, CDNs, or dependencies requiring internet access.

---

# 4. SCREEN 1 — REQUIRED FEATURES

Implement the Create Recruitment Campaign screen.

## A. Campaign information

Provide clearly labeled inputs for:

- Campaign name.
- Host club.
- Campaign description.
- Application opening date.
- Application closing date.
- Application instructions.

Use appropriate HTML input types.

Prefill the form with the team's agreed sample campaign information.

## B. Recruitment departments and positions

Display the three agreed departments:

1. Content
2. Design
3. Event

Each position must include:
- Department.
- Position title.
- Recruitment quota.
- Job description.
- Position requirements.

Use a clear, readable layout.

Allow the Executive to review and edit the campaign configuration.

If implementing Add Position or Remove Position controls, make them functional and ensure that validation and displayed quotas remain consistent.

## C. Campaign actions

Implement:

**Save as Draft**
- Save the current campaign configuration for later editing.
- Display clear feedback.
- Do not automatically publish.

**Preview Campaign**
- Display a student-facing preview of the campaign.
- Show the campaign details, application period, and available positions.
- Clearly distinguish preview from publishing.

**Publish Campaign**
- Validate required fields.
- Validate opening and closing dates.
- Validate position quotas.
- Prevent publication if information is invalid.
- Show specific error messages.
- Preserve valid user-entered data when validation fails.
- Show clear success feedback after valid publication.

**Applications navigation**
- Provide a relative link to `applications.html`.
- Make clear that Screen 2 represents sample applications received after publication, not applications automatically created by publishing.

## D. State handling

Use a coherent prototype state model:

- Draft
- Preview
- Published

Ensure the UI does not contradict itself.

The initial sample data may be prefilled, but the implementation must make the Draft → Preview → Publish workflow understandable.

If the screen begins in Draft mode, do not claim the campaign is already Published until the publish action succeeds.

If using localStorage for prototype persistence, keep the behavior limited to Screen 1 and document it clearly.

Do not overwrite other screens' sample data or introduce unsupported cross-page synchronization.

The confirmed-schedule read-only rule must be respected if the prototype represents a confirmed schedule state.

Do not simulate successful persistence if it has not actually occurred.

---

# 5. STATIC HTML REQUIREMENT — CRITICAL

The assignment's static-page marking mode disables JavaScript.

Therefore:

- All essential campaign information must exist directly in the HTML.
- Departments and positions must be visible without JavaScript.
- Navigation must work without JavaScript.
- The form must remain readable without JavaScript.
- The action controls must remain visible.
- Do not generate the entire page dynamically using JavaScript.
- Do not rely on JavaScript to render required content.

JavaScript may enhance interactions, validation, previews, and draft persistence.

If an action cannot operate without JavaScript, provide an appropriate non-JavaScript explanation or fallback rather than falsely implying that the action succeeded.

Use semantic HTML5 and accessible form labels.

Target zero W3C validation errors.

---

# 6. FIX THESE LIST — SCREEN 1 RESPONSIBILITIES

Inspect the complete Fix these list from the brief.

For my screen, specifically ensure:

1. Campaign dates are consistent with the shared dataset.
2. The page title is Create Recruitment Campaign.
3. The navigation clearly identifies the current page.
4. No unsupported university account verification claims appear.
5. No template footer content appears.
6. The campaign configuration is consistent with the positions used by the other screens.
7. The page remains readable at all required viewport widths.

Do not copy the brief's original screenshots blindly.

Use them as visual references, not as exact templates.

---

# 7. CONTINUOUS EVIDENCE CAPTURE

Evidence collection is mandatory throughout development.

Do not wait until the entire page is finished.

## Checkpoint A — Before coding

1. Inspect Git status and repository structure.
2. Record the actual AI prompt used.
3. Record the implementation plan.
4. Record the initial branch and commit hash, if available.
5. Create `checks/campaign-implementation-plan.md`.
6. Start `checks/campaign-ai-log.md`.

If a genuine initial repository screenshot can be captured, save it.

Do not invent screenshots.

## Checkpoint B — After initial implementation

Open the actual page in a browser if browser tools are available.

Capture:

`screenshots/campaign-initial-1280.png`

Record:
- Files created.
- Features implemented.
- AI-generated code reviewed.
- Known limitations.
- Preliminary observations.

If browser tools are unavailable, mark screenshot capture as PENDING MANUAL CAPTURE and provide instructions.

## Checkpoint C — Responsive testing

Test the page at:
- 360px
- 768px
- 1280px

Capture genuine screenshots:

- `screenshots/campaign-360.png`
- `screenshots/campaign-768.png`
- `screenshots/campaign-1280.png`

Verify:
- No horizontal scrolling.
- Readable labels and inputs.
- Usable buttons.
- Correct navigation.
- No overlapping content.
- No clipped sections.

Save actual results in:

`checks/campaign-responsive-tests.md`

Never mark PASS without executing the test.

## Checkpoint D — Functional testing

Test:
- Save Draft.
- Preview Campaign.
- Publish Campaign.
- Missing required fields.
- Invalid date ranges.
- Invalid quotas.
- Data preservation after validation errors.
- Navigation to Application Review.
- Draft and Published state consistency.

For each test record:
- Test ID.
- Test steps.
- Expected result.
- Actual result.
- PASS/FAIL/NOT TESTED/BLOCKED.
- Evidence path.

Save in:

`checks/campaign-functional-tests.md`

Capture screenshots or logs for important positive and negative test cases.

## Checkpoint E — HTML and JavaScript-disabled testing

Validate `index.html` using W3C Nu HTML Checker or an equivalent standards-compliant validator.

Save genuine output in:

`checks/campaign-html-validation.md`

Capture a validator screenshot if available.

Disable JavaScript and reload the page.

Verify:
- Essential content is visible.
- Navigation works.
- Campaign details and positions are readable.
- The page does not collapse into an empty shell.

Save results in:

`checks/campaign-no-js-test.md`

Do not claim zero HTML errors unless validation actually runs.

## Checkpoint F — Bug fixes

For every genuine bug:

Before fixing:
- Record reproduction steps.
- Capture the issue if visually observable.
- Record the AI fix prompt.

After fixing:
- Retest the issue.
- Capture corrected behavior.
- Record changed files.

Use:

`checks/campaign-bug-fixes.md`

Use filenames such as:
- `checks/campaign-bug-001-before.png`
- `checks/campaign-bug-001-after.png`

For nonvisual bugs, use real logs or test results instead.

Do not fabricate bugs or before/after evidence.

---

# 8. DOCUMENTATION RESPONSIBILITIES

## brief.md

Write in English.

Summarize:
- ClubFlow purpose.
- Main recruitment workflow.
- Three-screen prototype scope.
- Key functional requirements.
- Technical requirements.
- Fix these list.
- Submission constraints.

Base this document on the actual supplied brief and assignment instructions.

Do not invent requirements.

## AGENTS.md

Write in English.

Document shared development rules:
- File ownership.
- Shared design tokens.
- Shared sample data.
- Responsive requirements.
- Semantic HTML.
- Relative navigation.
- No external dependencies.
- JavaScript-disabled content.
- AI logging.
- Evidence capture.
- No fabricated test results.

Make the rules reusable by my teammates.

## AI log contribution

Maintain:

`checks/campaign-ai-log.md`

Record:
- Actual AI tool/model.
- Date.
- Actual prompts.
- Generated or modified files.
- Human review.
- Bugs and fixes.
- Testing evidence.
- Pending checks.

Do not fabricate contributions.

This file will be used by the teammate responsible for consolidating the final AI-LOG.md.

---

# 9. GIT WORKFLOW

Use the existing repository.

Work only on:

`feature/campaign`

Before making changes:
- Check the current branch.
- Check uncommitted changes.
- Inspect existing files.

Do not modify another teammate's branch or files.

Do not automatically force-push or overwrite remote work.

After implementation, propose meaningful commit checkpoints:

1. Shared layout and campaign page.
2. Campaign functionality.
3. Testing and bug fixes.
4. Documentation and evidence.

Record actual commit hashes when available.

Do not invent Git history.

---

# 10. FINAL DELIVERABLES

My deliverables are:

- `index.html`
- `css/common.css`
- `css/campaign.css`
- `js/campaign.js`
- `brief.md`
- `AGENTS.md`
- `checks/campaign-ai-log.md`
- Screen 1 testing evidence
- Screen 1 screenshots

Do not implement Screen 2 or Screen 3.

Do not create fake placeholder pages just to make navigation appear complete.

If the other pages do not exist yet, retain the correct relative links and document that they will become available after merging teammates' work.

---

# 11. FINAL REVIEW

After completing my assigned work:

1. Verify every deliverable actually exists.
2. Review Screen 1 against the brief.
3. Verify responsive behavior.
4. Verify HTML validation status.
5. Verify JavaScript-disabled visibility.
6. Verify functional test results.
7. Verify evidence paths.
8. Verify AI logging accuracy.
9. Check for accidental changes to teammates' files.
10. Summarize remaining integration tasks.

Provide a final report containing:

- Files created or modified.
- Implemented features.
- Actual tests performed.
- Evidence captured.
- Known limitations.
- Pending manual checks.
- Git branch and commit status.
- Integration instructions for teammates.

**START NOW: Inspect the existing repository and attached brief, then establish the shared CSS foundation and Screen 1 implementation plan. Proceed with implementation and evidence capture. Do not modify the other two screens.**

**AI Response Summary:**

From checks/campaign-ai-log.md: created index.html, js/campaign.js and campaign-only checks and screenshots; extended styles.css, AGENTS.md and brief.md. The page has prefilled campaign data and three editable positions, a static student preview, and Save Draft and Publish disabled with a visible explanation when JavaScript is off. Draft data is kept in localStorage under clubflow.campaign.CF-2026-01.v1. Publish validation covers required fields, dates and quotas.

**Actions Taken:**

- Accepted: the agreed sample data, the spacing scale, the static content in HTML and the disabled no-JavaScript controls with an explanation.
- Changed after a failed visual check: the screenshot showed Unicode damage (question marks) that the layout and W3C checks had passed. The fix used HTML entities and escaped Unicode writes. Evidence: checks/campaign-bug-001-before.png and -after.png; checks/campaign-bug-fixes.md (BUG-001).
- Changed after a harness error: the browser measurement script had an extra closing parenthesis. It was corrected, and no pass was recorded from the failed run.
- Rejected (per the team's own log): expanding to Screens 2 and 3, creating navigation targets that do not exist, claiming real backend publication, replacing the repository's file conventions, and claiming that publishing creates applications.

**Testing and Verification:**

- Functional, JavaScript on, Microsoft Edge via file URL: checks/campaign-functional-tests.md C01 to C12 PASS (save, preview, required field, date range, quota 0 / -1 / 1.5, publish, reload, storage failure). C13 (Applications navigation) BLOCKED: review.html was not in the checkout.
- Responsive, JavaScript disabled, headless Edge: checks/campaign-responsive-tests.md. At 360, 768 and 1280 px the document width equals the viewport width, no right-edge offenders, no targets below 44 px, minimum text 16 px.
- JavaScript disabled: checks/campaign-no-js-test.md PASS at 360, 768 and 1280 px. Content, positions and preview are visible; Save and Publish are disabled with a note.
- W3C Nu checker: checks/campaign-html-validation.md and checks/campaign-validator-index.txt, empty messages list (0 errors, 0 warnings). The report says the page was sent as text/html via the API, not through the upload form.
- Contrast: checks/campaign-accessibility.txt, calculated from token pairs. Lowest listed pair 5.17:1 (primary button). Not a colour-picker measurement.
- Not run (per the log): DevTools Accessibility pane, screen reader, physical device, and human review of the AI output.

**Evidence:**

- Screenshots: screenshots/campaign-initial-1280.png, campaign-360.png, campaign-768.png, campaign-1280.png.
- Checks: checks/campaign-functional-tests.md, campaign-responsive-tests.md, campaign-html-validation.md, campaign-no-js-test.md, campaign-bug-fixes.md, campaign-accessibility.txt, campaign-validator-index.txt, campaign-browser-results.txt.
- Commits on feature/campaign: 4ef8163 (docs: edit AI-LOG.md), de677ab (feat: implement responsive campaign setup and preview), df4eba6 (docs: record campaign prompts and team integration rules), cc2e3e4 (test: capture campaign responsive and validation evidence).
- Discrepancy: the Screen 1 log says "No commit/push was made", which was true when written. The branch now has the commits above, so the log's statement is out of date.

**Final Outcome:**

Screen 1 is implemented and passes the automated checks listed above on feature/campaign. Human review is pending. Its links to review.html and interview.html do not match this repository's page names (applications.html and schedule.html); see the note under Log #04. The end-to-end test remains BLOCKED until pages are merged.

---

### Log #02 - Screen 1: UI/UX redesign

**Date:** 2026-11-09  
**Team Member:** Nguyễn Trần Phương Thuý - 24127248
**AI Tool:** Codex (as recorded in brief.md, Prompt 2)  
**Feature:** Create Recruitment Campaign, redesign pass (css/campaign.css, index.html, js/campaign.js)

**Purpose:**

Improve the layout, hierarchy and density of the existing Screen 1 page without rebuilding it, keeping all fields, data, rules and the no-JavaScript content.

**Prompt Used:**

brief.md, Prompt 2 - Screen 1 UI/UX redesign (verbatim, Nov 9, 2026). The archived copy is checks/campaign-redesign-prompt.txt. The prompt refers to an attached PDF. checks/campaign-redesign-review.md records that no new PDF was supplied, so the team used the actual page and its genuine before-screenshot as the visual reference.

**AI Response Summary:**

From checks/campaign-redesign-review.md: compact campaign layout; blue, purple, teal and amber accents; clearer action hierarchy; a longer summary; a more visible student preview. Styles are in css/campaign.css, scoped under .campaign-page. The shared styles.css and the shared tokens were not changed. Preview and summary updates were made in js/campaign.js.

**Actions Taken:**

- Accepted: the page-specific CSS scoping, the summary and preview updates, and paired fields at 768 px and wider.
- Kept as before: all fields, sample data, validation rules and the no-JavaScript fallback.
- Rejected: a modal and any new dependency. The review records the modal as rejected.
- Scope: Screens 2 and 3 and styles.css were not edited, per the review.

**Testing and Verification:**

- Responsive: checks/campaign-redesign-results.txt. At 360, 768 and 1280 px, scroll width equals the viewport width, no overflow, no targets below 44 px, minimum text 16 px, content visible.
- Functional with JavaScript on: checks/campaign-redesign-extra-results.txt. Summary updates on edits, date and department counts update, keyboard preview works, preview reflects edits without publishing, description is unchanged, draft restores, and invalid quota is reflected in the summary. No JavaScript errors reported. The functional list in campaign-redesign-results.txt also includes draft persistence, preview without publication, and required-field blocking.
- W3C Nu: checks/campaign-redesign-validator.txt, empty messages list (0 errors, 0 warnings).
- Not run: manual screen reader, physical device, and human review. The review says no human review is claimed.

**Evidence:**

- Screenshots: screenshots/campaign-redesign-before-1280.png (baseline), campaign-redesign-360.png, campaign-redesign-768.png, campaign-redesign-1280.png.
- Checks: checks/campaign-redesign-prompt.txt, campaign-redesign-review.md, campaign-redesign-results.txt, campaign-redesign-extra-results.txt, campaign-redesign-validator.txt, campaign-redesign-check.txt, campaign-redesign-before-status.txt.
- Commit: cc2e3e4 (test: capture campaign responsive and validation evidence) is the commit that added the redesign evidence files.

**Final Outcome:**

The redesign is in css/campaign.css and js/campaign.js on feature/campaign, and the checks above are the recorded results for Screen 1 alone. They are not checks of the merged three-screen project, and no human review is claimed.

---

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

### Log #04 - Screen 3: Interview Scheduling
**Date:** 09/11/2026  
**Team Member:** Trần Hoàng Khánh My - 24127086
**AI Tool:** ChatGPT
**Feature:** Interview Scheduling (schedule.html, css/schedule.css, js/schedule.js; shared styles.css)

**Purpose:**

Build the Executive's Interview Scheduling screen from the ClubFlow brief, the team's agreed dataset (CF-2026-01) and the Screen 1 visual system, with draft generation, editing, conflict and unassigned states, export and confirmation, and document its checks.

**Prompt Used:**

## Prompt 3 - Screen 3 Interview Scheduling Implementation and Verification

# CLUBFLOW — SCREEN 3: INTERVIEW SCHEDULING

You are acting as the frontend implementation and quality-assurance assistant for ClubFlow, a three-page responsive prototype in CSC13008 PA#2. Your assigned deliverable is the Executive's **Interview Scheduling** screen. Treat the PA2 rubric, the ClubFlow Final Project Brief, the team's agreed dataset, and the repository's existing UI as the controlling references.

Your goal is not to produce a generic scheduling template. Deliver a coherent third step in the same ClubFlow recruitment journey, with meaningful interactions and verifiable browser behavior.

## A. Ownership and repository integration

- Work on **Screen 3 only**: `schedule.html`, `css/schedule.css`, `js/schedule.js`, and evidence named for Scheduling under `screenshots/` and `checks/`.
- Inspect the repository's `AGENTS.md`, `index.html`, and the existing shared styles before editing. Preserve work belonging to Screens 1 and 2; do not overwrite their HTML, scripts, styles, screenshots, or reports.
- The team initially specified `css/common.css`, but the current Campaign page uses `styles.css` for its foundation. To match the checked-in implementation without changing another developer's files, load `styles.css` before `css/schedule.css`. If naming conventions conflict, report the discrepancy for team integration rather than silently rewriting shared assets.
- Maintain real relative navigation: `index.html` (Campaign), `applications.html` (Applications), `schedule.html` (Scheduling). Use anchors for navigation and `aria-current="page"` only on the active Scheduling link.
- No external libraries, frameworks, CDNs, remote fonts, build step, backend, or new dependencies.

## B. Fixed campaign and application data

Keep the three screens synchronized around **CF-2026-01 — ClubFlow Recruitment 2026**, hosted by **Tech & Media Club**.

- Applications: October 1–30, 2026.
- Interviews: November 10, 2026, 09:00–12:00.
- Standard duration: 20 minutes; permitted durations: 15, 20, or 30 minutes.
- Positions: Content Member (quota 3), Graphic Designer (quota 2), Event Coordinator (quota 3).
- Totals: 8 applications, 7 unique applicants, **5 Shortlisted**, **3 Rejected**, **0 Pending**.

Application-level source data:

| ID | Applicant | Position | CV-screening result |
| --- | --- | --- | --- |
| A001 | Nguyễn Minh Anh | Content Member | Shortlisted |
| A002 | Trần Quốc Bảo | Graphic Designer | Shortlisted |
| A003 | Lê Hoàng Nam | Event Coordinator | Shortlisted |
| A004 | Phạm Ngọc Hà | Content Member | Shortlisted |
| A005 | Võ Thanh Tùng | Graphic Designer | Shortlisted |
| A006 | Đặng Mỹ Linh | Event Coordinator | Rejected |
| A007 | Bùi Gia Hân | Content Member | Rejected |
| A008 | Nguyễn Minh Anh | Graphic Designer | Rejected |

A001 and A008 are distinct position-specific applications by the same student. The Scheduling screen includes **only A001–A005**, without treating a rejection for A008 as a rejection for A001.

Initial interview assignments:

| ID | Time | Interviewer | Room | Status |
| --- | --- | --- | --- | --- |
| A001 | 09:00–09:20 | Hoàng Đức Long | R101 | Proposed |
| A002 | 09:20–09:40 | Nguyễn Thu Trang | R102 | Proposed |
| A003 | 09:40–10:00 | Phan Nhật Minh | R103 | Proposed |
| A004 | 10:00–10:20 | Hoàng Đức Long | R101 | Proposed |
| A005 | 10:20–10:40 | Nguyễn Thu Trang | R102 | Proposed |

Initially the page must show **5 Scheduled / 5 Proposed / 0 Conflict / 0 Unassigned**. There is no genuine conflict in this dataset; do not add one just to imitate the reference image. All summary counts must remain consistent with the visible rows after edits.

## C. Screen composition and visual consistency

Build an Executive-facing scheduling workspace using the actual Screen 1 interface as the visual reference:

- Same sidebar structure, ClubFlow identity, section numbering, navigation labels, active-state blue accent, workspace bar, footer convention, and button system.
- Shared design tokens: primary `#2563EB`, background `#F8FAFC`, surface `#FFFFFF`, main text `#111827`, success `#16A34A`; Arial, sans-serif. Use accessible contrast for text.
- Clear heading identifying **Interview Scheduling**, alongside campaign identity and schedule state.
- Overview metrics for shortlisted, scheduled, unassigned, and conflicts.
- A visibly labeled date, start time, end time, and duration selector, followed by **Generate Draft**.
- An assignment table with application ID, candidate, position, interview time, interviewer, room, status, and context-appropriate row actions.
- Actions for **Edit / Resolve / Assign Slot**, **Save Changes**, **Export CSV**, and **Approve & Confirm Schedule**. Provide visible explanations when an action is unavailable.
- No generic template footer, misleading "verified student" labels, or claims of applicant acceptance at this stage.

Use a mobile-first layout and the existing spacing scale (4, 8, 12, 16, 24, 32, 48px). Check precisely **360px, 768px, and 1280px**. At 360px, avoid clipped content and page-level horizontal scrolling; use an inner scrolling wrapper if the schedule table requires it. Keep standalone buttons and links at least 44px tall, body text legible, and focus styles visible. Do not hide real overflow with `overflow-x: hidden`.

## D. Scheduling rules and interactive states

Implement interactions as enhancements to an already meaningful static page:

1. **Generate Draft:** create or refresh proposals for the five shortlisted applications using the selected date, time window, and duration. Explain when a slot cannot be assigned.
2. **Edit / Assign Slot:** update only the selected application, then immediately recompute counts and statuses.
3. **Conflict detection:** treat partially overlapping time intervals as conflicting if they share an applicant, interviewer, or room. Adjacent 20-minute slots are not conflicts. Identify affected applications and the reason.
4. **Unassigned:** retain a shortlisted application with a specific reason when no valid assignment can be found. Do not reject that candidate automatically.
5. **Save Changes:** persist only a draft in the prototype's local demo mechanism; do not suggest a backend save or notification occurred.
6. **Export CSV:** download a table consistent with the current visible assignments.
7. **Approve & Confirm:** require a review/confirmation step; block approval while any shortlisted application is unassigned or in conflict, or while campaign closure/review prerequisites are unmet. After success, show **Confirmed** and disable all editing and regeneration while keeping the schedule readable.

Do not invent additional features or silently assume availability that the dataset does not establish. Any illustrative availability or interview qualification used in the demo must be visible or clearly described as a prototype assumption.

## E. HTML semantics and JavaScript-disabled behavior

The prototype is assessed as static HTML. Its essential scheduling content must be authored in `schedule.html` and remain visible with JavaScript disabled, including the five sample rows, summary metrics, headings, labels, and navigation.

Use valid semantic landmarks (`header`, `nav`, `main`, `footer` as appropriate), exactly one `h1`, a logical heading outline, labeled inputs, proper `<th>` table headings, and real `<button>` elements for actions. Navigation must use relative `<a href>` links rather than JavaScript-only buttons. Avoid invalid ARIA on generic elements and invalid required `<select>` structures. Keep controls that require JavaScript safely disabled or clearly explained without it.

Target **zero W3C Nu Validator errors** and meaningful accessibility, not merely an attractive screenshot.

## F. Test plan and evidence requirements

Verify behavior, then record what actually happened; never mark a test PASS without executing it.

**Functional checks:** initial 5 Proposed; Generate; edit A004; make a real conflict by assigning A004 to 09:00–09:20 with Hoàng Đức Long in R101 (overlapping A001); verify that approval is blocked; resolve the conflict; make A005 Unassigned; assign A005 back to 10:20–10:40 with Nguyễn Thu Trang in R102; Save; Export CSV; Confirm; check that Confirmed mode is read-only.

**Responsive checks:** at 360, 768, 1280px with JavaScript both enabled and disabled, inspect clipping, text wrapping, table scrolling, 44px tap targets, and the document viewport. In DevTools, evaluate:

```javascript
document.documentElement.scrollWidth > document.documentElement.clientWidth
document.documentElement.clientWidth
[...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > document.documentElement.clientWidth)
```

Document-level overflow must be false, the client width must match the selected viewport, and any reported protrusion must be investigated rather than concealed.

**Required full-page screenshots with JavaScript disabled:**
- `screenshots/schedule-360.png`
- `screenshots/schedule-768.png`
- `screenshots/schedule-1280.png`

**Validation:** upload the actual `schedule.html` to the W3C Nu Validator and retain its genuine result as `checks/validator-schedule.png` or `.txt`. Record functional and responsive outcomes in `checks/schedule-local-tests.md`. When a bug is found, capture real before/after evidence where feasible and document what check revealed it.

Do not fabricate screenshots, checker output, test passes, user feedback, or commit history. If a check cannot run, mark it not tested and explain why.

## G. Final review and handoff

Before delivery, cross-check the Screen 3 implementation against all eight items in the ClubFlow "Fix these" list: consistent timeline and page title; readable layouts; arithmetic matching rows; only genuine conflicts; distinct applicants/interviewers; no unsupported verification labels; no template footer content.

Deliver only the owned page and its CSS/JS plus truthful Scheduling evidence. Provide a concise handoff explaining implemented features, unresolved integration items, and any controls that remain demonstrative. Supply an AI-LOG contribution recording the actual request, accepted output, changes, rejected output, manual work, checks, and evidence. Suggest distinct descriptive commits for code, responsive adjustments, and verification, but never claim a commit exists unless Git confirms it.

**Definition of done:** Screen 3 uses the agreed dataset, looks like the same ClubFlow product as Screen 1, works as a direct-open static page, preserves essential content without JavaScript, passes real responsive and W3C checks, and gives the team verifiable evidence for PA2. Do not alter Screens 1 or 2 to achieve this.

**AI Response Summary:**

## Prompt 3 - Screen 3 Interview Scheduling Implementation and Verification

# CLUBFLOW — SCREEN 3: INTERVIEW SCHEDULING

You are acting as the frontend implementation and quality-assurance assistant for ClubFlow, a three-page responsive prototype in CSC13008 PA#2. Your assigned deliverable is the Executive's **Interview Scheduling** screen. Treat the PA2 rubric, the ClubFlow Final Project Brief, the team's agreed dataset, and the repository's existing UI as the controlling references.

Your goal is not to produce a generic scheduling template. Deliver a coherent third step in the same ClubFlow recruitment journey, with meaningful interactions and verifiable browser behavior.

## A. Ownership and repository integration

- Work on **Screen 3 only**: `schedule.html`, `css/schedule.css`, `js/schedule.js`, and evidence named for Scheduling under `screenshots/` and `checks/`.
- Inspect the repository's `AGENTS.md`, `index.html`, and the existing shared styles before editing. Preserve work belonging to Screens 1 and 2; do not overwrite their HTML, scripts, styles, screenshots, or reports.
- The team initially specified `css/common.css`, but the current Campaign page uses `styles.css` for its foundation. To match the checked-in implementation without changing another developer's files, load `styles.css` before `css/schedule.css`. If naming conventions conflict, report the discrepancy for team integration rather than silently rewriting shared assets.
- Maintain real relative navigation: `index.html` (Campaign), `applications.html` (Applications), `schedule.html` (Scheduling). Use anchors for navigation and `aria-current="page"` only on the active Scheduling link.
- No external libraries, frameworks, CDNs, remote fonts, build step, backend, or new dependencies.

## B. Fixed campaign and application data

Keep the three screens synchronized around **CF-2026-01 — ClubFlow Recruitment 2026**, hosted by **Tech & Media Club**.

- Applications: October 1–30, 2026.
- Interviews: November 10, 2026, 09:00–12:00.
- Standard duration: 20 minutes; permitted durations: 15, 20, or 30 minutes.
- Positions: Content Member (quota 3), Graphic Designer (quota 2), Event Coordinator (quota 3).
- Totals: 8 applications, 7 unique applicants, **5 Shortlisted**, **3 Rejected**, **0 Pending**.

Application-level source data:

| ID | Applicant | Position | CV-screening result |
| --- | --- | --- | --- |
| A001 | Nguyễn Minh Anh | Content Member | Shortlisted |
| A002 | Trần Quốc Bảo | Graphic Designer | Shortlisted |
| A003 | Lê Hoàng Nam | Event Coordinator | Shortlisted |
| A004 | Phạm Ngọc Hà | Content Member | Shortlisted |
| A005 | Võ Thanh Tùng | Graphic Designer | Shortlisted |
| A006 | Đặng Mỹ Linh | Event Coordinator | Rejected |
| A007 | Bùi Gia Hân | Content Member | Rejected |
| A008 | Nguyễn Minh Anh | Graphic Designer | Rejected |

A001 and A008 are distinct position-specific applications by the same student. The Scheduling screen includes **only A001–A005**, without treating a rejection for A008 as a rejection for A001.

Initial interview assignments:

| ID | Time | Interviewer | Room | Status |
| --- | --- | --- | --- | --- |
| A001 | 09:00–09:20 | Hoàng Đức Long | R101 | Proposed |
| A002 | 09:20–09:40 | Nguyễn Thu Trang | R102 | Proposed |
| A003 | 09:40–10:00 | Phan Nhật Minh | R103 | Proposed |
| A004 | 10:00–10:20 | Hoàng Đức Long | R101 | Proposed |
| A005 | 10:20–10:40 | Nguyễn Thu Trang | R102 | Proposed |

Initially the page must show **5 Scheduled / 5 Proposed / 0 Conflict / 0 Unassigned**. There is no genuine conflict in this dataset; do not add one just to imitate the reference image. All summary counts must remain consistent with the visible rows after edits.

## C. Screen composition and visual consistency

Build an Executive-facing scheduling workspace using the actual Screen 1 interface as the visual reference:

- Same sidebar structure, ClubFlow identity, section numbering, navigation labels, active-state blue accent, workspace bar, footer convention, and button system.
- Shared design tokens: primary `#2563EB`, background `#F8FAFC`, surface `#FFFFFF`, main text `#111827`, success `#16A34A`; Arial, sans-serif. Use accessible contrast for text.
- Clear heading identifying **Interview Scheduling**, alongside campaign identity and schedule state.
- Overview metrics for shortlisted, scheduled, unassigned, and conflicts.
- A visibly labeled date, start time, end time, and duration selector, followed by **Generate Draft**.
- An assignment table with application ID, candidate, position, interview time, interviewer, room, status, and context-appropriate row actions.
- Actions for **Edit / Resolve / Assign Slot**, **Save Changes**, **Export CSV**, and **Approve & Confirm Schedule**. Provide visible explanations when an action is unavailable.
- No generic template footer, misleading "verified student" labels, or claims of applicant acceptance at this stage.

Use a mobile-first layout and the existing spacing scale (4, 8, 12, 16, 24, 32, 48px). Check precisely **360px, 768px, and 1280px**. At 360px, avoid clipped content and page-level horizontal scrolling; use an inner scrolling wrapper if the schedule table requires it. Keep standalone buttons and links at least 44px tall, body text legible, and focus styles visible. Do not hide real overflow with `overflow-x: hidden`.

## D. Scheduling rules and interactive states

Implement interactions as enhancements to an already meaningful static page:

1. **Generate Draft:** create or refresh proposals for the five shortlisted applications using the selected date, time window, and duration. Explain when a slot cannot be assigned.
2. **Edit / Assign Slot:** update only the selected application, then immediately recompute counts and statuses.
3. **Conflict detection:** treat partially overlapping time intervals as conflicting if they share an applicant, interviewer, or room. Adjacent 20-minute slots are not conflicts. Identify affected applications and the reason.
4. **Unassigned:** retain a shortlisted application with a specific reason when no valid assignment can be found. Do not reject that candidate automatically.
5. **Save Changes:** persist only a draft in the prototype's local demo mechanism; do not suggest a backend save or notification occurred.
6. **Export CSV:** download a table consistent with the current visible assignments.
7. **Approve & Confirm:** require a review/confirmation step; block approval while any shortlisted application is unassigned or in conflict, or while campaign closure/review prerequisites are unmet. After success, show **Confirmed** and disable all editing and regeneration while keeping the schedule readable.

Do not invent additional features or silently assume availability that the dataset does not establish. Any illustrative availability or interview qualification used in the demo must be visible or clearly described as a prototype assumption.

## E. HTML semantics and JavaScript-disabled behavior

The prototype is assessed as static HTML. Its essential scheduling content must be authored in `schedule.html` and remain visible with JavaScript disabled, including the five sample rows, summary metrics, headings, labels, and navigation.

Use valid semantic landmarks (`header`, `nav`, `main`, `footer` as appropriate), exactly one `h1`, a logical heading outline, labeled inputs, proper `<th>` table headings, and real `<button>` elements for actions. Navigation must use relative `<a href>` links rather than JavaScript-only buttons. Avoid invalid ARIA on generic elements and invalid required `<select>` structures. Keep controls that require JavaScript safely disabled or clearly explained without it.

Target **zero W3C Nu Validator errors** and meaningful accessibility, not merely an attractive screenshot.

## F. Test plan and evidence requirements

Verify behavior, then record what actually happened; never mark a test PASS without executing it.

**Functional checks:** initial 5 Proposed; Generate; edit A004; make a real conflict by assigning A004 to 09:00–09:20 with Hoàng Đức Long in R101 (overlapping A001); verify that approval is blocked; resolve the conflict; make A005 Unassigned; assign A005 back to 10:20–10:40 with Nguyễn Thu Trang in R102; Save; Export CSV; Confirm; check that Confirmed mode is read-only.

**Responsive checks:** at 360, 768, 1280px with JavaScript both enabled and disabled, inspect clipping, text wrapping, table scrolling, 44px tap targets, and the document viewport. In DevTools, evaluate:

```javascript
document.documentElement.scrollWidth > document.documentElement.clientWidth
document.documentElement.clientWidth
[...document.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > document.documentElement.clientWidth)
```

Document-level overflow must be false, the client width must match the selected viewport, and any reported protrusion must be investigated rather than concealed.

**Required full-page screenshots with JavaScript disabled:**
- `screenshots/schedule-360.png`
- `screenshots/schedule-768.png`
- `screenshots/schedule-1280.png`

**Validation:** upload the actual `schedule.html` to the W3C Nu Validator and retain its genuine result as `checks/validator-schedule.png` or `.txt`. Record functional and responsive outcomes in `checks/schedule-local-tests.md`. When a bug is found, capture real before/after evidence where feasible and document what check revealed it.

Do not fabricate screenshots, checker output, test passes, user feedback, or commit history. If a check cannot run, mark it not tested and explain why.

## G. Final review and handoff

Before delivery, cross-check the Screen 3 implementation against all eight items in the ClubFlow "Fix these" list: consistent timeline and page title; readable layouts; arithmetic matching rows; only genuine conflicts; distinct applicants/interviewers; no unsupported verification labels; no template footer content.

Deliver only the owned page and its CSS/JS plus truthful Scheduling evidence. Provide a concise handoff explaining implemented features, unresolved integration items, and any controls that remain demonstrative. Supply an AI-LOG contribution recording the actual request, accepted output, changes, rejected output, manual work, checks, and evidence. Suggest distinct descriptive commits for code, responsive adjustments, and verification, but never claim a commit exists unless Git confirms it.

**Definition of done:** Screen 3 uses the agreed dataset, looks like the same ClubFlow product as Screen 1, works as a direct-open static page, preserves essential content without JavaScript, passes real responsive and W3C checks, and gives the team verifiable evidence for PA2. Do not alter Screens 1 or 2 to achieve this.

**Actions Taken:**

- Thefeature was built, then restyled to match Screen 1, then tested and documented.
- Changed after a failed validator run: the earlier version had 4 errors and 5 warnings (invalid aria-label placement, article and section heading warnings, required-select markup). checks/schedule-local-tests.md says these were corrected and retested. The retest result is in the tester's report, not a rerun recorded in the repository.
- Accepted or rejected suggestions: not recorded in the repository. This log does not invent them.

**Testing and Verification:**

- Functional, JavaScript on (checks/schedule-local-tests.md, FT01 to FT10): all PASS. This covers generate, edit, real conflict blocking approval, resolve, unassigned and reassign, save and reload, Export CSV, and approve and confirm with read-only mode.
- Responsive and JavaScript disabled (same file, section 3): all PASS at 360, 768 and 1280 px, with the tap-target check. The report does not include raw DevTools measurements.
- W3C: the report gives a final result of 0 errors and 0 warnings, with evidence checks/validator-schedule.png.

**Evidence:**

- Screenshots (branch): screenshots/schedule-360.png, schedule-768.png, schedule-1280.png (JavaScript disabled, per the brief).
- Checks (branch): checks/schedule-local-tests.md, checks/validator-schedule.png, checks/schedule-w3c-before.png, checks/schedule-sidebar-before.png, checks/schedule-sidebar-after.png, checks/validator-index.txt.
- Commits: 57b95ad, 53230d5, 85a1d26, 190e897 on origin/feature/scheduling. The branch was merged into main through PR #2 and PR #4.

**Final Outcome:**

The branch reports Screen 3 as built and passing its functional, responsive and validation checks. Those results come from the tester's report, not a rerun in this log. The link from this page back to applications.html works in the current repository (checked on main, where both pages exist). Note for the team: the scheduling brief refers to css/common.css, while the repository uses styles.css. The brief says to report that difference and not rewrite shared files.

---
