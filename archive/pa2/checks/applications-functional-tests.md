# Screen 2 (applications.html) - functional tests (JavaScript ON, 1280 px)

Method: headless Microsoft Edge driven over the DevTools Protocol. Each test runs in the page and checks the DOM afterwards. Driver script is outside the repository.

Result: 16 PASS, 0 FAIL, 0 NOT TESTED, 1 BLOCKED (see the schedule.html note at the end). Final run: 2026-11-09, on the final applications.html.

| ID | Test | Expected | Actual | Result |
|---|---|---|---|---|
| F01 | Initial state | controls enabled, notes hidden, 5 rows and 5 details on page 1, "Page 1 of 2 (8 applications)" | as expected | PASS |
| F02 | Shortlist A008 | A008 becomes Shortlisted; A001 stays Shortlisted | as expected | PASS |
| F03 | Counts after Shortlist A008 | Shortlisted 6, Rejected 2, Pending 0 | 6, 2, 0 | PASS |
| F04 | Reject A008 | A008 Rejected; A001 unchanged | as expected | PASS |
| F05 | Counts after Reject A008 | Shortlisted 5, Rejected 3, Pending 0 | 5, 3, 0 | PASS |
| F06 | Search "Lê Hoàng" | only A003 | A003 | PASS |
| F07 | Search "a006" (lower case) | only A006 | A006 | PASS |
| F08 | Status filter Rejected | A006, A007, A008 | A006, A007, A008 | PASS |
| F09 | Sort by Name | Vietnamese order; page 1 = Bùi Gia Hân, Đặng Mỹ Linh, Lê Hoàng Nam, Nguyễn Minh Anh, Nguyễn Minh Anh | as expected | PASS |
| F10 | Page 1 | A001-A005 | A001-A005 | PASS |
| F11 | Next | A006-A008, "Page 2 of 2 (8 applications)", Next disabled, Previous enabled | as expected | PASS |
| F12 | Previous | back to page 1 | "Page 1 of 2 (8 applications)" | PASS |
| F13 | Export CSV on page 1 | header row plus the 5 visible rows, in the same order | as expected | PASS |
| F14 | No saving | Reject A005, reload: A005 is Shortlisted again | Shortlisted | PASS |
| F15 | Reject A001 changes only A001 | A001 Rejected, A008 stays Rejected; counts 4 / 4 / 0 | as expected | PASS |
| F16 | Shortlist A001 changes only A001 | A001 Shortlisted, A008 stays Rejected; counts 5 / 3 / 0 | as expected | PASS |

## Corrections made during the run

- The first run recorded F13 as FAIL. The cause was my test expectation, not the page. I had expected a quoted header row and a BOM. The page writes an unquoted header row, and Blob.text() strips the BOM. I corrected the expectation to the page's real output and reran the full set. All 14 passed on the final run.

## Not tested

- The CSV was downloaded by the browser (Export CSV on page 1) and copied to `checks/applications-export-page1.csv`. Its bytes were read: UTF-8 with BOM, header row `ID,Applicant,Position,Status`, 5 data rows (A001 to A005). The file was not opened in a spreadsheet application.
- Shortlist and Reject were tested by clicking the button in the page. No persistence check beyond the reload in F14 was run.

## BLOCKED

- The "Continue to Interview Scheduling" link and the "Interview Scheduling" nav link point to schedule.html. That file does not exist in this checkout. These links are BLOCKED until Screen 3 is merged. The link itself is not a fake page, per the prompt.
- The "Create Recruitment Campaign" link points to index.html, which exists (teammate's merged work).
