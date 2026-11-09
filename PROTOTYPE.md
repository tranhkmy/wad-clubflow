# ClubFlow PA2 — Prototype Documentation

> **Draft scaffold.** Complete all TODO items based on the final ClubFlow brief and actual pages.

## 1. Team

| Full name | Student ID | Contribution |
| --- | --- | --- |
| TODO | TODO | TODO |
| TODO | TODO | TODO |
| TODO | TODO | TODO |

## 2. How to open it

After the three screens are implemented, open `index.html` directly in a browser. Planned stack: static HTML and a local `styles.css`; no network or build step is needed.

## 3. Screens

| File | ClubFlow screen | User action / visible features | Links to |
| --- | --- | --- | --- |
| `index.html` (planned) | Create Recruitment Campaign | TODO: match the final project brief | `review.html` |
| `applications.html` | Application Review | Read the summary counts and all 8 sample applications with their CV, statement and reviewer note. With JavaScript on: search, filter by status, sort, page through the list (5 per page), export the visible rows to CSV, and Shortlist or Reject each application. | `index.html` (Create Recruitment Campaign), `schedule.html` (Continue to Interview Scheduling; BLOCKED until Screen 3 is merged), `#a001` to `#a008` (View details, same page) |
| `interview.html` (planned) | Interview Scheduling | TODO: match the final project brief | TODO: describe valid links, if any |

## 4. Your design choices

### Application Review (`applications.html`)

- **Drawer.** The final project brief asks for a drawer beside the list. This page uses a side column at 1280 px and stacked detail blocks below 1280 px, with all details visible. A drawer that hides content would break the rule that every page shows its content with JavaScript off.
- **Summary cards.** One row of four from 768 px. The Pending card (always 0, because every application is decided on load) wraps to its own row.
- **Sample data.** The eight applications and the campaign details come from the team's agreed dataset. A001 and A008 are the same student (Nguyễn Minh Anh) applying for two positions. A decision on one does not change the other.
- **Long items.** A long Vietnamese title under the heading; the CV file name for A001 (`CV_NguyenThiPhuongThaoHoangNgocAnh_A001_Final_2026.pdf`), which wraps at 360 px; A001's motivation statement, 253 words.
- **Decisions.** Shortlist and Reject are visible in the HTML but disabled. JavaScript enables them. A decision changes only the page view and the summary counts. Nothing is saved, and a reload restores the sample statuses.

## 5. Not wired yet

### Application Review (`applications.html`)

- **No control leads outside the three screens.** There are no Dashboard, Settings, Help or Log out links on this page.
- **JavaScript-only features.** Search, status filter, sort, pagination, Export CSV, Shortlist and Reject work only with JavaScript on. With JavaScript off they are disabled, and a note on the page explains why. All applications, statuses and notes still show with JavaScript off.
- **Export CSV** downloads the currently visible rows, generated in the browser. Nothing is sent to a server.
- **Blocked dependency.** The "Continue to Interview Scheduling" link and the "Interview Scheduling" nav link point to `schedule.html`. That file is not in this checkout until Screen 3 is merged.

## 6. CSS

- Shared file: `styles.css` (design tokens unchanged). Page file: `css/applications.css`, with every rule scoped under `.applications-page`.
- Spacing: only `--space-1` to `--space-12` (4, 8, 12, 16, 24, 32, 48 px).
- Breakpoints: 360 px base (one column), `48rem` (768 px), `80rem` (1280 px).
- Exceptions to the spacing scale in `css/applications.css`: a 3 px underline for the current nav item, and 1 px borders. The 1 px helper for visually hidden text is also outside the scale.
- Minimum sizes: buttons and nav links are at least 44 px tall. The table is the only scroll container (`overflow-x: auto`).
