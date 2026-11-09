# ClubFlow PA#2 — Responsive Prototype

**Course:** CSC13008 — Introduction to Web Application Development  
**Project:** ClubFlow Recruitment 2026 · `CF-2026-01`  
**Milestone:** PA#2 — three-screen responsive prototype

## 1. Team

| Full name | Student ID | Primary responsibility |
| --- | --- | --- |
| Trần Hoàng Khánh My | 24127086 | Interview Scheduling; scheduling validation and evidence |
| Nguyễn Trần Phương Thuý | 24127248 | Create Recruitment Campaign; campaign design and evidence |
| Nguyễn Hoàng Tiến | 24127308 | Application Review; application-list implementation and checks |

The contributors worked in the same Git repository and used individual feature branches and pull requests. The role labels describe the main screen assignments, not a strict division of all repository-wide documentation.

## 2. How to open it

1. Unzip the **complete repository folder** and open `index.html` directly in a current desktop browser (Chrome is recommended for DevTools testing).
2. Use the navigation to open `applications.html` and `schedule.html`; these pages can also be opened directly from the extracted folder.
3. No installation, build command, local server, online service or network connection is required. The prototype uses local static HTML, CSS and JavaScript, with no external libraries, CDN stylesheets or remote fonts.
4. Essential campaign, application and interview information remains visible with JavaScript disabled. Enable JavaScript to try draft saving, list filtering and scheduling interactions.

**Data boundary:** The screens use a consistent illustrative campaign, not a shared backend or database. Actions on one page do **not** automatically change data on the other pages. Campaign draft/publication is browser-local; Application Review changes apply only to the current page view; Scheduling has its own client-side draft/confirmation state.

## 3. Screens and navigation

| File | ClubFlow screen | User actions and visible features | Page links |
| --- | --- | --- | --- |
| `index.html` (planned) | Create Recruitment Campaign | TODO: match the final project brief | `review.html` |
| `applications.html` | Application Review | Read the summary counts and all 8 sample applications with their CV, statement and reviewer note. With JavaScript on: search, filter by status, sort, page through the list (5 per page), export the visible rows to CSV, and Shortlist or Reject each application. | `index.html` (Create Recruitment Campaign), `schedule.html` (Continue to Interview Scheduling; BLOCKED until Screen 3 is merged), `#a001` to `#a008` (View details, same page) |
| `interview.html` (planned) | Interview Scheduling | TODO: match the final project brief | TODO: describe valid links, if any |

- **Campaign:** ClubFlow Recruitment 2026, Tech & Media Club (`CF-2026-01`). Applications: **October 1–30, 2026**. Interviews: **November 10, 2026, 09:00–12:00**, **20-minute** slots.
- **Positions:** Content Member (quota 3), Graphic Designer (quota 2), Event Coordinator (quota 3).
- **Applications:** A001–A008, comprising 8 records and 7 unique applicants. A001–A005 are Shortlisted; A006–A008 are Rejected. A001 and A008 belong to the same applicant, **Nguyễn Minh Anh**, but represent different positions and independent decisions.
- **Initial interview schedule:** A001 09:00–09:20 (Hoàng Đức Long, R101); A002 09:20–09:40 (Nguyễn Thu Trang, R102); A003 09:40–10:00 (Phan Nhật Minh, R103); A004 10:00–10:20 (Hoàng Đức Long, R101); A005 10:20–10:40 (Nguyễn Thu Trang, R102). Initial status: **5 Proposed / 0 Conflict / 0 Unassigned**.
- Applications shown on Screen 2 are pre-existing sample submissions from the later published campaign scenario. Moving between the pages does not create new submissions or transfer live state.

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

## 6. CSS and responsive strategy

- Shared file: `styles.css` (design tokens unchanged). Page file: `css/applications.css`, with every rule scoped under `.applications-page`.
- Spacing: only `--space-1` to `--space-12` (4, 8, 12, 16, 24, 32, 48 px).
- Breakpoints: 360 px base (one column), `48rem` (768 px), `80rem` (1280 px).
- Exceptions to the spacing scale in `css/applications.css`: a 3 px underline for the current nav item, and 1 px borders. The 1 px helper for visually hidden text is also outside the scale.
- Minimum sizes: buttons and nav links are at least 44 px tall. The table is the only scroll container (`overflow-x: auto`).
