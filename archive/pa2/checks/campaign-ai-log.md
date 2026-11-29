# Campaign AI log

Date: 2026-11-09 (Asia/Saigon). Tool: Codex; exact model identifier unavailable in session. Human review: pending; no team review claimed.

## Actual supplied campaign prompt (verbatim)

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

## Scope clarification (actual user reply)

Build only Screen 1 and shared styles

## Before coding

Read both supplied PDFs and repository rules. Initial commit: 4ef8163eb625653ea9c79ee7a2ec8dc7b34c2e2e; clean main. Created feature/campaign. Accepted repository single stylesheet and existing review.html/interview.html naming rather than attachment's conflicting names. Rejected implementing other screens because user explicitly limited scope. No application pages exist yet.

Checks and implementation results are recorded below as executed. Initial shell commands unexpectedly ran from C:/ despite workdir; explicit Set-Location exposed workspace access denial. Escalated access was approved. No project files changed during those failures.


## Implementation and verification outcome

Created index.html, js/campaign.js, and campaign-only checks/screenshots; extended existing styles.css, AGENTS.md and brief.md. Preserved the single-stylesheet stack and teammate filenames; all other team documents and pages untouched. Exact human scope reply is recorded above. Used Sites skill local-only guidance; no deployment or hosted resources created.

Changed: prefilled campaign and three editable positions, static student preview, truthful disabled no-JS actions, local draft persistence, publish validation/error summary/inline errors, accessible shared responsive dashboard. Rejected: expanding to Screens 2/3, fabricating navigation targets, claiming real backend publication, replacing repository file conventions, claiming automatic application creation.

Actual error and correction: screenshot inspection revealed PowerShell pipeline Unicode corruption despite passing layout and W3C checks. Corrected punctuation through HTML entities and Vietnamese title with escaped Unicode writes. Evidence: campaign-bug-001-before.png / after.png, campaign-bug-fixes.md. The automated harness also initially failed on an extra parenthesis in its measurement expression; corrected before recording passing checks. These were assistant-discovered failures, not invented human feedback.

Final executed checks: Edge no-JS file loads at 360/768/1280, all matching widths and zero overflow; 16px text; 44px action/nav targets; labelled controls; preview anchor navigation; 12 enhanced action assertions PASS; JavaScript syntax check PASS; W3C Nu final response zero errors/warnings; contrast calculations above 4.5:1. Genuine screenshots in screenshots/campaign-*.png and checks/campaign-{required-error,published}.png. Raw output in campaign-browser-results.txt, campaign-accessibility.txt, campaign-validator-index.txt. See individual test reports for scope and pending checks.

Human review is pending. No commit/push was made; all changes remain on feature/campaign. Main-flow links are BLOCKED until teammate pages merge. Manual Accessibility-pane/screen reader/physical-device tests and central team-document assembly remain pending. No claim of a complete three-screen submission or a self-assessed total.


## User-requested UI redesign - 2026-11-09

Thuy supplied an explicit Screen 1 redesign prompt. Full prompt: campaign-redesign-prompt.txt. Personal revision entry: ../Thuy_AI-LOG.md, Revision 01. Implementation, actual checks, refinements and limitations: campaign-redesign-review.md. Added scoped css/campaign.css and revised index.html/js/campaign.js presentation only; shared styles and teammate screens untouched. Three responsive no-JS screenshots, 12 functional checks, extra live-summary/keyboard checks and zero-error W3C response saved as campaign-redesign evidence. No new PDF attached, no human review or commit claimed.
