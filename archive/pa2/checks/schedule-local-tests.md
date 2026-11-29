# Interview Scheduling — Local Test Report (PA#2)

**Date:** 2026-11-09  
**Screen:** Screen 3 — Interview Scheduling  
**Files under test:** `schedule.html`, `css/schedule.css`, `js/schedule.js` (using shared `styles.css`)  
**Campaign:** CF-2026-01 — ClubFlow Recruitment 2026  
**Tester:** 24127086 - Trần Hoàng Khánh My
**Result source:** The assigned team member confirmed in chat that all the tests below passed. This report records that confirmation; it is not a claim that a new test run was performed to create this file.

## 1. Baseline data

- Interview date: 2026-11-10; window: 09:00–12:00; slot length: 20 minutes.
- 8 applications, 7 unique applicants, 5 Shortlisted, 3 Rejected, 0 Pending.
- Only A001–A005 enter scheduling; the initial schedule shows 5 Proposed, 0 Conflict, 0 Unassigned.
- Assignments: A001 09:00–09:20 / Hoàng Đức Long / R101; A002 09:20–09:40 / Nguyễn Thu Trang / R102; A003 09:40–10:00 / Phan Nhật Minh / R103; A004 10:00–10:20 / Hoàng Đức Long / R101; A005 10:20–10:40 / Nguyễn Thu Trang / R102.

## 2. Functional tests (JavaScript enabled)

| ID | Action | Expected result | Reported result |
| --- | --- | --- | --- |
| FT01 | Generate draft with 2026-11-10, 09:00–12:00, 20-minute slots | Five Proposed; zero Conflict / Unassigned | PASS |
| FT02 | Edit A004 to 10:40 | A004 updates to 10:40–11:00 | PASS |
| FT03 | Edit A004 to 09:00 with Hoàng Đức Long / R101 | A001 and A004 have a real overlapping conflict | PASS |
| FT04 | Attempt approval while a conflict remains | Confirmation is blocked; reason appears | PASS |
| FT05 | Resolve A004 by restoring the 10:00 slot | Conflict count returns to zero | PASS |
| FT06 | Mark A005 Unassigned | Unassigned count becomes one; an assign action is available | PASS |
| FT07 | Reassign A005 to 10:20 with Nguyễn Thu Trang / R102 | Unassigned count returns to zero; five valid assignments | PASS |
| FT08 | Save Changes, then reload within the same browser session | Draft survives reload where `sessionStorage` is available | PASS |
| FT09 | Export CSV | A CSV for campaign CF-2026-01 downloads with five interview rows | PASS |
| FT10 | Approve & Confirm after clearing issues | Schedule becomes Confirmed and editing is disabled | PASS |

**Tester report:** FT01–FT10 all PASS. Actual pass/fail details were communicated by the tester in chat; there are no individual recordings attached for each interaction.

## 3. Responsive and no-JavaScript checks

| Check | Expected | Reported result |
| --- | --- | --- |
| 360 px, JavaScript enabled and disabled | Usable content; no page-level horizontal scrolling or clipped content | PASS |
| 768 px, JavaScript enabled and disabled | Usable content; no page-level horizontal scrolling or clipped content | PASS |
| 1280 px, JavaScript enabled and disabled | Usable layout with sidebar and schedule content | PASS |
| Static rendering with JavaScript disabled | All five proposed interview rows remain visible | PASS |
| Standalone buttons and links at 360 px | At least 44 px tall | PASS |

The intended DevTools overflow checks were `document.documentElement.scrollWidth > document.documentElement.clientWidth` (expect `false`) and `document.documentElement.clientWidth` (expect the selected width). The tester reported responsive testing as PASS; this report does not invent console screenshots or raw measurements.

## 4. HTML validation

- **Tool:** W3C Nu HTML Checker.
- **Final reported result:** PASS — 0 errors, 0 warnings.
- **Evidence:** `checks/validator-schedule.png` (present in the supplied repository ZIP).
- **Previously detected issue:** The earlier version produced 4 errors and 5 warnings. Invalid `aria-label` placement, article/section heading warnings, and required-select markup were corrected, then retested.

## 5. Screenshots and evidence

- `screenshots/schedule-360.png`
- `screenshots/schedule-768.png`
- `screenshots/schedule-1280.png`
- `checks/validator-schedule.png`
- `css/schedule.css` (Scheduling sidebar active-state correction)
- `schedule.html` and `js/schedule.js` (final UI and interactions)

The three `schedule-*.png` screenshots are already present in the supplied ZIP. The tester confirmed the screenshot/testing tasks were completed. Retake them if the final HTML/CSS changes after the captures.

## 6. Observed issues and fixes

1. **W3C validation failures:** Initial Scheduling HTML triggered 4 errors and 5 warnings. Invalid semantics and select markup were revised; final validator evidence shows 0 errors and 0 warnings.
2. **Sidebar mismatch:** Scheduling's active navigation item lacked the desktop blue left accent visible on Campaign. Adjusted `css/schedule.css` to match Screen 1 without editing the Campaign CSS. The tester reported the retest as PASS.

## 7. Scope and final status

**Screen 3: PASS (tester-reported).** This is a static/local prototype; saving is browser-session scoped, not a backend workflow. This report covers only Screen 3. Full three-page navigation cannot be considered passed until `applications.html` and the final links of all three screens are integrated and tested by the team.
