# ClubFlow PA2 - Responsive Prototype

## 1. Team

| Full name | Student ID | Primary responsibility |
| --- | --- | --- |
| Trần Hoàng Khánh My | 24127086 | Interview Scheduling; scheduling validation and evidence |
| Nguyễn Trần Phương Thuý | 24127248 | Create Recruitment Campaign; campaign design and evidence |
| Nguyễn Hoàng Tiến | 24127308 | Application Review; application-list implementation and checks |

The contributors worked in the same Git repository and used individual feature branches and pull requests. The role labels describe the main screen assignments, not a strict division of all repository-wide documentation.

## 2. How to open it

Open index.html directly from the extracted repository folder. Follow relative links to applications.html and schedule.html, or open each directly. No build, server, installation, network, CDN or external fonts are needed. Essential sample content and native CV disclosures work with JavaScript disabled; enable JavaScript for validation, draft persistence, filtering, decisions and scheduling actions.

## 3. Screens and navigation

| File | ClubFlow screen | User actions | Links |
| --- | --- | --- | --- |
| index.html | Create Recruitment Campaign | Edit details, dates, instructions, departments/positions/quotas and requirements; save local draft, preview and validate/publish locally | index.html, applications.html, schedule.html, #student-preview |
| applications.html | Application Review | Read eight applications, submission times, statements and illustrative CVs; edit internal notes; filter/sort/page/export and shortlist/reject independently | index.html, applications.html, schedule.html; #a001 through #a008 |
| schedule.html | Interview Scheduling | View five shortlisted assignments; generate, edit, resolve conflicts/unassigned applications, save/export and confirm the local schedule | index.html, applications.html, schedule.html |

Campaign CF-2026-01: ClubFlow Recruitment 2026, Tech & Media Club. Applications October 1-30, 2026; interviews November 10, 09:00-12:00, 20-minute sample duration. Positions: Content Member 3, Graphic Designer 2, Event Coordinator 3. Eight applications from seven people; A001-A005 initially Shortlisted, A006-A008 Rejected. A001/A008 are different positions for the same student. Five initial interviews are Proposed, none Conflict or Unassigned. Interviewers are distinct from applicants.

## 4. Design choices

Plain CSS dashboard cards use primary #2563EB, slate background #F8FAFC, white surfaces, #111827 text and Arial. Shared spacing variables are reused. Blue/purple/teal accents distinguish positions; colour does not replace labels. Campaign and scheduling retain the sidebar; Applications uses a top navigation and a side-by-side list/details layout at desktop, stacked below. This is a deliberate responsive alternative to an overlay drawer, preserving readable content without JavaScript. Native details/summary provides CV disclosure without scripts. Required editable fields and realistic long text are retained.

## 5. Not wired yet and state boundaries

- One illustrative campaign, not a backend. Navigation does not create applications. All CV content, filenames and submission times are fictional prototype examples, not uploaded student records.
- Campaign drafts/publication use localStorage; publication is a local demonstration. Notes and application decisions are page-local and reset on reload. Native note editing requires no JavaScript but has no save-to-server action.
- Continue is blocked when no application is Shortlisted with JavaScript enabled. Scheduling opens its independent initial five-application sample; changed decisions are not transferred. This cross-screen data boundary remains a limitation.
- Scheduling uses predefined interviewer qualification, rooms and a common availability window; no resource-management backend. Session draft/confirmation is local. Schedule confirmation locks Screen 3; it does not automatically lock Screen 1/2.
- No real account/authentication, applicant submission, notifications or final outcome publication in these three Executive prototype pages. These are later-project capabilities.

## 6. CSS and verification

Shared styles.css plus css/campaign.css, css/applications.css and css/schedule.css; no framework. Spacing: 4, 8, 12, 16, 24, 32, 48px. Mobile-first base; 48rem (768px) and 80rem (1280px) breakpoints. All labels/controls remain native; standalone targets are at least 44px in the measured checks. Tables may scroll inside their own wrapper.

Fresh integration evidence: screenshots/{index,applications,schedule}-{360,768,1280}.png, checks/validator-{index,applications,schedule}.txt and checks/integration-results.txt. All nine no-JavaScript layout runs reported matching viewport/scroll widths, no right-edge overflow outside intentional table scrollers, no missing visible labels or undersized measured targets. W3C Nu returned zero errors/warnings for all three updated HTML files. See checks/integration-review.md for executed functional checks and remaining manual review. Recheck after any source changes. SELF_ASSESSMENT_REPORT.md remains the team's scoring document; complete and approve it before submission.
