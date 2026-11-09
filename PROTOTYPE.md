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
| `index.html` | **Create Recruitment Campaign** | Edit campaign name, host club, description, opening/closing dates, instructions, three departments/positions, quotas, job descriptions and requirements. Review a recruitment summary, save a browser-local draft, preview a student-facing version and validate/publish the local sample when JavaScript is enabled. | Sidebar: `index.html`, `applications.html`, `schedule.html`. Preview link: `#student-preview`. **Integration fix pending:** the secondary “View sample applications” CTA still points to nonexistent `review.html`; replace it with `applications.html`. |
| `applications.html` | **Application Review** | Review eight sample application records from seven unique applicants (five Shortlisted, three Rejected). View applicant/position/status, CV filenames, motivation statements and existing internal notes; jump from an application row to its details. With JavaScript enabled: search, filter, sort, paginate, export visible rows as CSV and change each application's shortlist/reject status independently. | Navigation: `index.html`, `applications.html`, `schedule.html`. Detail anchors: `#a001` to `#a008`. Main continuation: `schedule.html`. |
| `schedule.html` | **Interview Scheduling** | View five initially Proposed interviews for Shortlisted applications. Set date/window/slot duration, generate a draft, edit interview time/interviewer/room, mark an application Unassigned, resolve detected conflicts, save the client-side draft, export CSV, and approve/confirm only when schedule conditions are satisfied; a confirmed schedule becomes read-only in this prototype. | Sidebar: `index.html`, `applications.html`, `schedule.html`. Modal/dialog actions remain on `schedule.html`. |

### Shared scenario and consistency

- **Campaign:** ClubFlow Recruitment 2026, Tech & Media Club (`CF-2026-01`). Applications: **October 1–30, 2026**. Interviews: **November 10, 2026, 09:00–12:00**, **20-minute** slots.
- **Positions:** Content Member (quota 3), Graphic Designer (quota 2), Event Coordinator (quota 3).
- **Applications:** A001–A008, comprising 8 records and 7 unique applicants. A001–A005 are Shortlisted; A006–A008 are Rejected. A001 and A008 belong to the same applicant, **Nguyễn Minh Anh**, but represent different positions and independent decisions.
- **Initial interview schedule:** A001 09:00–09:20 (Hoàng Đức Long, R101); A002 09:20–09:40 (Nguyễn Thu Trang, R102); A003 09:40–10:00 (Phan Nhật Minh, R103); A004 10:00–10:20 (Hoàng Đức Long, R101); A005 10:20–10:40 (Nguyễn Thu Trang, R102). Initial status: **5 Proposed / 0 Conflict / 0 Unassigned**.
- Applications shown on Screen 2 are pre-existing sample submissions from the later published campaign scenario. Moving between the pages does not create new submissions or transfer live state.

## 4. Design choices

- **Dashboard presentation instead of a literal recreation of the supplied mockups:** White cards on a light slate background make fields, application statuses and scheduling actions easier to scan. The main action and current page state are visually prominent.
- **Accessible blue identity:** Primary `#2563EB`, background `#F8FAFC`, white surfaces `#FFFFFF`, and primary text `#111827`. The shared stylesheet defines muted text, borders, error states and darker success text where stronger contrast is needed.
- **Responsive, content-first layout:** A mobile single-column layout progressively gains columns at tablet and desktop sizes. Long applicant names, descriptions and tables are allowed to wrap or use a contained table scroller instead of expanding the entire page.
- **Consistent content and chronology:** The three pages share campaign identifiers, dates, roles and application counts, and do not show fake conflicts or unsupported “Verified Student” claims. Footer content is product-specific rather than copied placeholder legal links.
- **Current visual integration difference:** Screens 1 and 3 use the shared left sidebar and workspace bar. Screen 2 currently uses a top header/navigation treatment. It uses the same colors and typography but should adopt the shared sidebar treatment if the team wants complete visual consistency before submission.
- **Static-first accessibility:** Native labels, headings, links, buttons and visible initial data remain available even if optional JavaScript enhancements are disabled.

## 5. Not wired yet

This milestone is a **static browser prototype**, not a production recruitment system. The following are intentionally not connected end to end:

| Control or capability | Current behavior / limitation |
| --- | --- |
| Campaign Save Draft / Publish | Client-side browser demo. No server, real publication, access control or automatic creation of student applications. |
| Applicant submission, applicant accounts, notifications and outcome publication | Outside the three Executive prototype screens and left for later project milestones. |
| Application Review status changes | Update the selected record within the current Screen 2 page only; decisions are not persisted or transmitted to Screen 3. |
| Application CVs and reviewer notes | Sample PDF filenames and prewritten note text are displayed; no PDF document viewer/storage and no editable/persisted note workflow are implemented in the current Screen 2. |
| Interview generation, availability and rooms | Local demo using preconfigured data and validation, not connected to a shared scheduling backend or institutional room inventory. |
| CSV exports | Generated by the browser as sample data exports, not stored on a server. |
| Cross-screen read-only synchronization after confirmation | Screen 3 becomes read-only locally; Screen 1 and Screen 2 do not automatically receive that confirmation state. |

**Before submission:** Fix the broken `review.html` CTA in `index.html`. In the final merged repository, verify all pages and links with JavaScript disabled, and ensure every screenshot/validator evidence file matches the latest code.

## 6. CSS and responsive strategy

- **Approach:** Plain local CSS. No Tailwind, Bootstrap, framework mix, CDN or external font. `Arial, sans-serif` is used throughout.
- **Shared file:** `styles.css` holds the design tokens, base typography, focus styles, buttons, form controls, cards, dashboard structure and common sidebar/workspace components.
- **Page-scoped files:** `css/campaign.css`, `css/applications.css`, and `css/schedule.css`, loaded after `styles.css` by their corresponding HTML pages. JavaScript files are respectively `js/campaign.js`, `js/applications.js` and `js/schedule.js`.
- **Spacing scale:** CSS variables `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-6: 24px`, `--space-8: 32px`, `--space-12: 48px`.
- **Breakpoints:** Mobile-first base styles for **360px**; `@media (min-width: 48rem)` for the **768px** tablet layout; `@media (min-width: 80rem)` for the **1280px** desktop layout. Long content should not force page-wide horizontal scrolling. Standalone interactive controls target at least **44px** height.
- **Validation and evidence:** The required files are `screenshots/{index,applications,schedule}-{360,768,1280}.png` and `checks/validator-{index,applications,schedule}.png` or `.txt`. The currently supplied `main` ZIP contains index/schedule images and validator results; Screen 2's three images and `validator-applications.txt` are in commit `75ab9d6` on `origin/feature/application`, which should be merged into `main` before final submission.
