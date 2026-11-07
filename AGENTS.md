# ClubFlow PA2 — Repository Rules

## Project and source of truth
- Course: CSC13008, PA#2 Responsive Prototype (due 2026-11-09 22:00).
- Source of truth for actual features: the **ClubFlow final project brief** (obtain it from the course materials). This repository scaffold does NOT replace that brief. Read its three screens and its "Fix these" list before implementing anything.
- Deliver only three linked screens in this order: Create Recruitment Campaign (`index.html`) → Application Review (`review.html`) → Interview Scheduling (`interview.html`). Page names after `index.html` are a team convention.

## Stack — keep it fixed
- Static HTML5 and a single, local `styles.css`; no React, Tailwind, Bootstrap, or other JavaScript frameworks for this PA2 scaffold.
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
