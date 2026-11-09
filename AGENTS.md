# ClubFlow PA2 — Repository Rules

## Project and source of truth
- Course: CSC13008, PA#2 Responsive Prototype (due 2026-11-09 22:00).
- Source of truth for actual features: the **ClubFlow final project brief** (obtain it from the course materials). These repository rules do NOT replace that brief. Read its three screens and its "Fix these" list before implementing anything.
- Deliver only three linked screens in this order: Create Recruitment Campaign (`index.html`) → Application Review (`application.html`) → Interview Scheduling (`interview.html`). Page names after `index.html` are a team convention.

## Stack — keep it fixed
- Static HTML5 with local plain CSS: shared `styles.css`, plus page-specific stylesheets where needed (Screen 1: `css/campaign.css`). No React, Tailwind, Bootstrap, or other JavaScript frameworks in this repository. Multiple CSS files do not mean multiple CSS frameworks.
- No npm, build step, external CDN, external font, or newly installed dependency is necessary.
- Content must remain accessible with JavaScript DISABLED. JavaScript is unnecessary for the prototype; if the team adds it, no screen may become blank without JavaScript.
- Use realistic ClubFlow sample data, including at least one long Vietnamese name or title. Do not use lorem ipsum.

## Responsive and CSS
- Mobile-first CSS. Test the exact viewport widths **360, 768, and 1280 px** on ALL THREE pages.
- Use the same spacing scale throughout: 4, 8, 12, 16, 24, 32, and 48 px, represented as CSS custom properties in `styles.css`.
- Start with a single-column mobile layout; enhance at `min-width: 48rem` and `min-width: 80rem` where useful. No fixed-width layout that breaks a 360 px screen.
- No horizontal page scroll, overlap, cropped content, or hidden overflow masquerading as a fix. Tables may scroll in a dedicated wrapper.
- Standalone links and buttons must be at least 44 px tall at 360 px. Body text must be at least 16 px; standard text and button contrast must be at least 4.5:1.
- Do not use `!important` in custom CSS.
- Scope page-specific component overrides under a page class (Screen 1: `.campaign-page`). Reuse shared tokens; avoid changing shared component behavior during an individual screen redesign. Review and retest all integrated screens after any shared CSS change.

## HTML and flow
- On each page: `<!DOCTYPE html>`, `<html lang>`, UTF-8, a responsive viewport meta element, one `<h1>`, a logical heading hierarchy, semantic `<header>`, `<nav>`, `<main>` and `<footer>` where appropriate.
- Every input must have a visible, associated `<label>`. Every image must have meaningful `alt` or empty `alt` for decorative images.
- Navigation is a REAL relative `<a href="review.html">` / `<a href="interview.html">`, or a form submitting to a relative `action="next.html"`. Never navigate with plain `button onclick`, `href="#"`, root-absolute `/review.html`, or nonfunctional controls.
- All main-flow links must lead to an existing page. Mark any out-of-scope controls in `PROTOTYPE.md` under "Not wired yet".
- Preserve the features of the three ClubFlow screens and remove the issues listed under "Fix these" in the final project brief.

## Definition of done
- All three screens open directly from local files with JavaScript disabled.
- Check each page at 360, 768, and 1280 px (nine full-page screenshots under `screenshots/`), with NO clipped content or horizontal overflow.
- Check W3C Nu HTML validator for each rendered HTML page: 0 errors. Save proof under `checks/`.
- Inspect landmark, heading, name/label and alt semantics in browser Accessibility tools.
- Keep `PROTOTYPE.md`, `brief.md`, `AI-LOG.md`, `SELF_ASSESSMENT_REPORT.md` in English and truthful. Paste actual prompts verbatim into `brief.md` when used; do not invent prompts, checks, or fixes.
- Each teammate should commit their page separately; include a later distinct responsive/fix pass commit. Use descriptive commit messages and personal Git authorship.
- Final submission is ONE zipped repository folder INCLUDING `.git`, EXCLUDING `node_modules`.


## Ownership and integration status
- Rules above apply to all three screens. The campaign-only restriction below applies to Thuy's current task/feature/campaign branch, not to the other teammates' work.
- Thuy owns Screen 1 (`index.html`, `css/campaign.css`, `js/campaign.js`), the assigned brief/rules documents and campaign-prefixed evidence. Shared `styles.css` was established with Screen 1; preserve it during page-specific refinements.
- Other teammates own Screen 2 (`review.html`) and Screen 3 (`interview.html`) and their evidence. Do not create, overwrite or edit another member's page, evidence or assigned submission report during the campaign task.
- At the time of this documentation update (2026-11-09), the other two members' work has not been uploaded to this checkout. Keep the intended relative links, mark end-to-end navigation BLOCKED until merge, and do not add fake placeholder pages or report the three-screen deliverable as complete.
- Preserve relative `index.html` / `review.html` / `interview.html` navigation. Campaign enhancement lives in `js/campaign.js`; load `styles.css` first, then `css/campaign.css` on Screen 1.

## Agreed sample data and campaign behavior
- Design tokens: primary #2563EB; background #F8FAFC; surface #FFFFFF; text #111827; Arial, sans-serif. Use #166534 for accessible success text (bright #16A34A does not meet normal-text contrast on white).
- Campaign CF-2026-01: ClubFlow Recruitment 2026, Tech & Media Club. Applications October 1-30, 2026; interviews November 10, 2026, 09:00-12:00, 20 minutes. Positions: Content / Content Member / 3; Design / Graphic Designer / 2; Event / Event Coordinator / 3.
- Screen 1 begins with an unpublished sample draft. Screen 2 sample submissions represent the later published scenario; navigation never creates submissions. Only campaign-local state is stored, under clubflow.campaign.CF-2026-01.v1. Do not imply cross-page synchronization or backend publication.
- Preview is a separate view, not a publication state. Confirmed schedules are not represented on Screen 1; integrating a confirmed scenario requires campaign configuration, applications and schedule to become read-only.
- Keep required content and static preview in HTML. Without JavaScript, saving/publishing are disabled and an explicit explanation is visible. Relative navigation and preview anchor work without scripts.
- Append actual prompts, assistant changes, failures and executed checks to checks/campaign-ai-log.md for later team consolidation. Capture genuine evidence during development. Never invent human review, bugs, screenshots, scores or Git history.

## Thuy's personal revision log
- From 2026-11-09 onward, record Thuy's requested revisions to AI-produced files in root Thuy_AI-LOG.md. This personal log is separate from existing campaign/team logs.
- Include only user-suggested modifications and their actual implementation/verification. Exclude explanatory questions (such as how to run the project or what a file is), initial generation work and unsolicited assistant fixes. Do not backfill prior work.
- Keep entries in English; label translated Vietnamese requests as translations. Record affected files, accepted/rejected changes and honest check results.


## Main-flow requirements and Fix these checklist
- Screen 1: campaign details, opening/closing dates, instructions, departments/positions/quotas, descriptions/requirements, draft saving, preview, publication validation and Applications navigation.
- Screen 2: application statistics, search/filter/sort, submission/status information, readable application/CV/statement details beside the list, internal notes and per-application shortlist/reject decisions. A decision for one position must not change another application from the same student. Only shortlisted applications continue to scheduling.
- Screen 3: date/window/duration, interviewers qualified for positions, availability and existing rooms; proposed/unassigned/conflict assignments with reasons; draft editing, conflict resolution and export; confirmation only after closing, completed reviews, every shortlisted application validly assigned and no conflicts. Saving a draft does not confirm it; confirmation does not publish final recruitment outcomes.
- Avoid every Fix these problem: inconsistent dates, wrong page titles, an unreadable list/drawer combination, counts that disagree with schedule rows, reported conflicts without actual overlaps, people appearing as both applicant and interviewer, unsupported university verification claims and template footer content.

## Evidence and final integration gate
- Keep prompt history chronological and verbatim in brief.md; label later translations and source summaries clearly. Do not edit historical prompts to make them match current implementation or retroactively add instructions that were not sent.
- Before team submission, merge actual prompts and contributions from the other members. Do not invent their names as authors, work, tests or commits. Personal Thuy_AI-LOG.md supplements, and does not replace, the required team AI-LOG.md.
- On the final merged version: repeat no-JavaScript browser checks at 360/768/1280, confirm viewport width, measure horizontal overflow/right-edge clipping, labels/landmarks/heading order, 44px standalone controls and 4.5:1 contrast; inspect the Accessibility pane and validate every page with W3C Nu.
- Final evidence names: screenshots/index-{360,768,1280}.png, review-{360,768,1280}.png and interview-{360,768,1280}.png; checks/validator-index.txt or .png, validator-review.txt or .png, validator-interview.txt or .png. Development campaign-prefixed evidence remains useful but is not a substitute for current, correctly named submission evidence.
- Complete English PROTOTYPE.md (team, how to open/network requirements, screen/link mapping, design choices, not-wired controls, CSS/spacing/breakpoints), AI-LOG.md and SELF_ASSESSMENT_REPORT.md with seven rubric rows and genuine evidence before assigning a total.
- Final ZIP contains the repository folder and hidden .git, excludes node_modules, and uses ascending student IDs plus the actual self-assessed total. No final score, complete-team claim or submission archive should be invented while integration remains pending.
