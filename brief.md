# ClubFlow PA2 - Actual Assistant Brief and Prompt History

## Purpose and current scope

This file preserves the instructions actually supplied to Codex for Thuy's Screen 1 work and includes a clearly labeled, newly prepared Prompt 3 for Team Member 3's Scheduling review. The course rubric defines brief.md as what was given to the assistant; the reference summary at the end is supplementary and is not presented as an original prompt.

As of November 9, 2026, the other two teammates have not uploaded their work to this checkout. This file is complete for the available campaign implementation and redesign prompts; the team-wide history remains pending their genuine contributions. No prompts, implementation or test results are invented for them.

## Current conventions and reading guide

- Stack: static HTML5, local plain CSS, no build step, CDN, external font or frontend framework. Shared styles.css defines the foundation; css/campaign.css provides scoped Screen 1 refinements. JavaScript only enhances static HTML content.
- Shared spacing scale: 4, 8, 12, 16, 24, 32, 48 px. Mobile-first breakpoints: 48rem / 768px and 80rem / 1280px. The repository AGENTS.md supplied these rules to the assistant before implementation; this guide describes those existing rules, not a newly discovered historical prompt.
- Current navigation: index.html, applications.html, schedule.html. Historical prompts below use applications.html, schedule.html and css/common.css; those original words are preserved. Repository conventions were used for implementation, and the later redesign introduced css/campaign.css as explicitly requested.
- All prompts below are supplied user instructions. Imperative wording inside a historical prompt is part of the transcript; consult current AGENTS.md and the latest user request for the present task.
- Reference PDFs read before implementation: PA2-rubric-responsive-prototype.pdf and ClubFlow-final-project-brief.pdf. The redesign prompt mentions another UI PDF, but that later attachment contained only text; the current page and genuine screenshots were used instead.

## Prompt 1 - Screen 1 implementation

**Date:** November 9, 2026. **Tool:** Codex. **Source:** User-supplied attachment, verbatim below. Repository rules were also read before coding.

````text
# ROLE — CLUBFLOW SCREEN 1 DEVELOPER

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
````

## Clarification 1 - Implementation scope

**Date:** November 9, 2026. **Source:** Actual user reply, verbatim.

> Build only Screen 1 and shared styles

## Prompt 2 - Screen 1 UI/UX redesign

**Date:** November 9, 2026. **Tool:** Codex. **Source:** User-supplied redesign attachment, verbatim below. Original archived copy: checks/campaign-redesign-prompt.txt.

````text
# CLUBFLOW — SCREEN 1 UI/UX REDESIGN

You are a senior UI/UX designer and frontend engineer.

I already have a working implementation of **ClubFlow — Screen 1: Create Recruitment Campaign**.

Your task is to **redesign and improve the existing interface**, not rebuild the application from scratch.

I have attached a PDF showing the current interface. Inspect the existing HTML, CSS, and JavaScript files, and use the PDF as a visual reference to identify layout, typography, color, spacing, and information-density problems.

## 1. MAIN DESIGN GOAL

The current UI is too plain, text-heavy, and visually repetitive.

Transform it into a modern, colorful, polished SaaS administration dashboard that feels professional, youthful, and appropriate for a university club recruitment management system.

The result should feel:
- More colorful and visually engaging.
- Cleaner and less text-heavy.
- More compact without becoming crowded.
- Easier to scan and navigate.
- Consistent with the other two ClubFlow screens.
- Modern but not excessively decorative.

**IMPORTANT: Preserve the team's agreed design foundation. This is a visual refinement, not a new independent design system.**

## 2. PRESERVE THE SHARED DESIGN SYSTEM

Keep these existing design tokens as the foundation:

- Primary blue: `#2563EB`
- Background: `#F8FAFC`
- Surface: `#FFFFFF`
- Primary text: `#111827`
- Success: `#16A34A`
- Font: Arial, sans-serif

You may introduce a limited set of supporting accent colors:

- Purple: `#8B5CF6`
- Teal: `#14B8A6`
- Amber: `#F59E0B`
- Soft blue: `#EFF6FF`
- Soft purple: `#F5F3FF`
- Soft teal: `#F0FDFA`
- Soft amber: `#FFFBEB`

Use accents purposefully rather than randomly.

Suggested visual hierarchy:
- Blue for primary actions, active navigation, and campaign identity.
- Purple for recruitment positions or secondary information.
- Teal for successful states and completed steps.
- Amber for draft status, warnings, and incomplete information.
- Neutral white/slate for the main form.

Avoid:
- Overly saturated backgrounds.
- Rainbow-colored buttons.
- Heavy gradients everywhere.
- Excessive shadows.
- Decorative elements that reduce readability.

## 3. REDESIGN THE PAGE HEADER

The current header is functional but visually underwhelming.

Improve it by:
- Creating a more distinctive page header.
- Keeping the title "Create Recruitment Campaign".
- Displaying the campaign ID in a compact badge.
- Showing the current campaign status clearly.
- Adding subtle color accents or a restrained gradient.
- Improving the hierarchy between title, subtitle, and actions.

Reduce unnecessary introductory text.

Do not repeat information already visible elsewhere.

Keep the existing three-step workflow:

1. Campaign
2. Applications
3. Scheduling

Make the workflow visually intuitive and compact.

The Campaign step should appear active.

Do not imply that future steps have been completed.

## 4. MAKE THE CAMPAIGN FORM MORE COMPACT

The current Campaign Details section contains too much vertical spacing and supporting text.

Improve the form layout.

Desktop:
- Use a responsive two-column layout where appropriate.
- Keep campaign name and host club easy to identify.
- Place opening and closing dates side by side.
- Keep descriptions and instructions full-width when needed.
- Reduce excessive margins and input heights.
- Use concise labels and contextual helper text.

Mobile:
- Stack fields vertically.
- Preserve comfortable touch targets.
- Avoid horizontal overflow.

Do not remove required fields.

Do not shorten or modify user-entered values automatically.

Only reduce unnecessary static explanatory copy.

For example, instead of a long explanation about campaign dates, use a concise helper such as:

"Closing date must be after opening and before interviews."

Keep the actual agreed dates unchanged.

## 5. REDESIGN DEPARTMENTS & POSITIONS

This section currently feels like three long, repetitive forms.

Redesign the department presentation using visually distinct, reusable position cards.

Suggested accent mapping:

- Content → Blue
- Design → Purple
- Event → Teal

Each position card should have:
- A colored accent or icon.
- Department name.
- Position title.
- Recruitment quota badge.
- Clearly organized editable fields.
- Concise supporting text.

Consider a compact card header with:

Department icon + Department name + Position title + Quota badge.

Keep the editing experience practical.

On desktop, use a responsive card grid if the content remains readable. Otherwise, use a well-spaced vertical layout with compact internal field grids.

On mobile, cards should stack naturally.

Do not hide required editable fields behind nonfunctional controls.

Do not remove:
- Department.
- Position title.
- Recruitment quota.
- Job description.
- Position requirements.

Preserve all agreed position data:

Content Member — 3 places.
Graphic Designer — 2 places.
Event Coordinator — 3 places.

## 6. IMPROVE ACTION BUTTON HIERARCHY

The existing Save as Draft, Preview Campaign, and Publish Campaign actions need clearer visual hierarchy.

Use:

**Save as Draft**
- Neutral secondary button.
- Optional save icon.

**Preview Campaign**
- Outlined blue button.
- Optional eye icon.

**Publish Campaign**
- Strong primary blue button.
- Most visually prominent action.

Group the actions together in a clean action area.

Avoid three equally prominent full-width buttons on desktop.

On mobile, buttons may stack or wrap when necessary.

Keep all existing JavaScript functionality and validation intact.

Do not change business rules.

## 7. REDUCE UNNECESSARY TEXT

Perform a careful UX writing pass.

Identify and shorten repetitive, low-value static text.

Examples:

Current:
"A clear introduction helps students find their place."

Possible:
"Campaign information"

Current:
"Define the work, the expectations and the opportunities."

Possible:
"Manage recruitment positions"

Current:
"Ready for the next step? Save your progress, check the student preview, then publish when the details are ready."

Possible:
"Review your campaign before publishing."

Remove duplicated explanations and unnecessary decorative copy.

However, NEVER remove or shorten:
- Required field labels.
- Actual campaign descriptions.
- Position descriptions.
- Position requirements.
- Application instructions.
- Validation errors.
- Important status explanations.
- Necessary prototype limitations.
- Accessibility instructions.
- Information required by the assignment.

The goal is to reduce visual clutter, not remove meaningful functionality or information.

## 8. IMPROVE THE SUMMARY SECTION

Redesign "Your recruitment plan" as a compact summary panel.

Highlight:
- 3 departments.
- 8 open places.
- Application period.
- Interview date.

Use small statistic cards with purposeful accent colors.

Keep the campaign ID visible without unnecessarily repeating it.

Ensure the values come from the correct data source and remain consistent with the editable form when appropriate.

Do not invent new statistics.

## 9. REDESIGN STUDENT-FACING PREVIEW

The current preview is visually too long and resembles plain text.

Improve it by:
- Giving the preview a clear visual separation from the admin form.
- Using a polished student-facing campaign header.
- Presenting available positions as compact cards.
- Displaying quota badges.
- Organizing requirements and descriptions clearly.
- Reducing unnecessary static explanatory text.
- Preserving all essential application information.

Prefer a preview modal, drawer, or clearly separated section only if it remains fully usable and accessible.

If a modal is introduced, implement correct keyboard behavior, close controls, and focus management.

Do not let the preview cover essential controls unexpectedly.

The preview must remain explicitly labeled as a preview, not a published campaign.

Preserve the JavaScript-disabled requirement: essential campaign information must remain available in the HTML.

## 10. PRESERVE EXISTING FUNCTIONALITY

This is a UI/UX redesign only.

Do not break:
- Save Draft.
- Preview Campaign.
- Publish Campaign.
- Field validation.
- Campaign status.
- localStorage persistence.
- Relative navigation.
- Existing sample data.
- JavaScript-disabled content.
- Responsive behavior.

Do not change the agreed campaign data:

Campaign ID: CF-2026-01.
Campaign: ClubFlow Recruitment 2026.
Club: Tech & Media Club.
Applications: October 1–30, 2026.
Interviews: November 10, 2026.

Do not modify Screen 2 or Screen 3.

## 11. FILE OWNERSHIP AND SHARED CSS SAFETY

Only modify files owned by Team Member 1:

- `index.html`
- `css/campaign.css`
- `js/campaign.js`

You may inspect `css/common.css`, but avoid modifying shared design tokens or shared component behavior.

If new shared design tokens are necessary, propose them first rather than silently changing the team's design system.

Prefer adding page-specific styles to `css/campaign.css`.

Use scoped CSS classes to avoid affecting the other two screens.

Do not modify:
- `applications.html`
- `schedule.html`
- Their CSS or JavaScript files.

## 12. RESPONSIVE AND ACCESSIBILITY REQUIREMENTS

Verify the redesigned page at:

- 360px mobile.
- 768px tablet.
- 1280px desktop.

Requirements:
- No horizontal scrolling.
- No overlapping content.
- Readable typography.
- Clear visual hierarchy.
- Accessible labels.
- Keyboard-accessible controls.
- Visible focus indicators.
- Sufficient color contrast.
- Semantic HTML.
- Zero W3C HTML validation errors when tested.
- Essential content visible with JavaScript disabled.

Do not claim that a test passed unless you actually performed it.

## 13. EVIDENCE AND DOCUMENTATION

Before modifying the UI:
- Inspect the current files.
- Record the current Git status.
- Identify the main visual problems.
- Capture a genuine before screenshot if browser access is available.

After redesign:
- Capture genuine after screenshots at 360px, 768px, and 1280px.
- Test the existing functions.
- Record any regressions and fixes.
- Update the Screen 1 AI log with the actual prompt and changes.

Suggested evidence files:

- `screenshots/campaign-redesign-360.png`
- `screenshots/campaign-redesign-768.png`
- `screenshots/campaign-redesign-1280.png`
- `checks/campaign-redesign-review.md`

If browser testing is unavailable, explicitly mark it PENDING MANUAL TEST.

Never fabricate screenshots, test outcomes, or Git commits.

## 14. EXECUTION INSTRUCTIONS

Follow this workflow:

1. Inspect the current Screen 1 implementation.
2. Review the attached PDF.
3. Identify the highest-impact UI/UX issues.
4. Establish a compact redesign plan.
5. Implement the redesign directly in the existing files.
6. Preserve all existing functional behavior.
7. Test responsiveness and interactions where tools are available.
8. Record genuine evidence.
9. Summarize changes and remaining checks.

Do not stop after giving design suggestions. Implement the actual UI changes.

**FINAL DESIGN DIRECTION:**

Create a colorful, modern, compact, professional university recruitment dashboard with a blue-based visual identity, subtle purple/teal/amber accents, strong visual hierarchy, attractive position cards, less repetitive text, and polished action buttons.

The result should feel like a cohesive ClubFlow product that can be integrated with the other two team members' screens—not like an unrelated standalone design.
````

## Follow-up - Complete the available documentation

**Date:** November 9, 2026. **Tool:** Codex. **English translation of the user's Vietnamese instruction, not a verbatim English prompt:**

> Complete as much as possible while the other two members have not uploaded their parts yet.

Context: this followed a review of AGENTS.md and brief.md. The authorized documentation work is to update stale CSS/ownership rules, remove obsolete scaffold notices, preserve original prompts, append the genuine redesign prompt and identify remaining team integration work. It does not authorize inventing teammate contributions.

## Prompt 3 - Screen 3 Interview Scheduling Implementation and Verification

**Date prepared:** November 9, 2026. **Tool:** ChatGPT.

````text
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

````

## Team-wide prompt history - pending teammate integration

The team should append each member's actual prompts, tool/date and genuine clarifications, in chronological order, when their work arrives. Preserve the campaign prompts above. Required checks and constraints are in AGENTS.md; do not rewrite historical prompts to pretend a constraint was explicitly included if it was not.

Remaining inputs: the actual Screen 2 prompts and evidence; real team decisions on naming/integration; and merged-page validation/navigation results. These are pending inputs, not completed deliverables.

## Reference summary (not a prompt transcript)

ClubFlow consolidates recruitment campaign setup, per-position CV screening and conflict-checked interview scheduling for one club. The PA2 flow is Create Recruitment Campaign, Application Review, then Interview Scheduling. Applicants and interviewers have limited access; accounts are pre-provided. Final results and interviewer assessments occur after this prototype.

Screen 1 requires details, dates, instructions, departments, positions, quotas, jobs and requirements, draft saving, student preview and publication validation. Screen 2 requires searchable/filterable application records, statistics, a readable detail/CV drawer, internal notes and independent shortlist/reject decisions. Screen 3 receives only shortlisted applications, generates proposed assignments, exposes real conflicts/unassigned reasons, allows adjustment/export and blocks confirmation until applications close, reviews finish and valid assignments cover every shortlisted application. Confirmed campaign, applications and schedule become read-only.

Fix these: use one timeline; correct page titles; keep review list and drawer readable together; make schedule counts match rows; demonstrate actual overlaps; separate applicant/interviewer people; remove unsupported account-verification claims; remove template footer links/text.

Rubric: three linked screens 20; responsive 25; semantic valid HTML 20; design 10; actual brief/rules 10; AI log 10; Git history 5. Static pages must show content without JavaScript and use relative file links. Check 360/768/1280, 44px standalone targets, 16px body text, 4.5:1 text contrast, no overflow and zero W3C errors. Team submission includes repository/.git, rules, English documentation, nine full-page screenshots, checker evidence and a criterion-by-criterion self-assessment. Deadline November 9, 2026 at 22:00 Asia/Saigon. ZIP uses sorted IDs and honest self-assessed total. Team assembly and scoring are outside this Screen 1 task.

## Verification and submission status

- Screen 1 redesign checks are recorded in checks/campaign-redesign-review.md, campaign-redesign-results.txt, campaign-redesign-extra-results.txt and campaign-redesign-validator.txt. These are previously executed Screen 1 checks, not checks of the final merged team project.
- Final team submission still requires all three actual pages and working main-flow links, nine current no-JavaScript screenshots, three W3C results, an updated English PROTOTYPE.md, consolidated AI-LOG.md, SELF_ASSESSMENT_REPORT.md with evidence for all seven criteria, and real Git history in the ZIP.
- Thuy_AI-LOG.md records only user-requested revisions. It does not replace the team's required AI-LOG.md or the verbatim prompts in this brief.
- No final score, successful three-screen integration or ready-to-submit ZIP is claimed here.


## Integration request - November 9, 2026

Tool: Codex. English translation of the actual Vietnamese user request: "index.html still contains review.html and README line 15; pull the latest code and fix the remaining errors you identified."

Applied after fetching origin and integrating the latest Applications evidence branch locally. Current canonical pages: index.html, applications.html, schedule.html. Historical prompt names above are preserved. Integration verification and boundaries: checks/integration-review.md and PROTOTYPE.md. No personal AI-log update was requested or made.
