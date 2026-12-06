# PA3 setup review — November 29, 2026 (Asia/Saigon)

## Initial observed baseline — before source files were supplied

- Current HEAD before setup: `a3307b5 docs: update AGENTS.md for PA3`.
- Initial Git status: only `?? PA3-IMPLEMENTATION-PLAN.md`; existing tracked files were clean.
- Runnable source: root `archive/pa2/index.html`, `archive/pa2/applications.html`, `archive/pa2/schedule.html`, local CSS/JS; historical PA2 prototype.
- No `client/`, `docs/api/`, `mock/`, `contract-check.mjs`, rubric/brief PDFs or checker README found in the repository file inventory. `assets/` contains only `.gitkeep`.
- The old self-assessment explicitly identifies PA2, seven criteria and a historical 90/100. It cannot be reused as a PA3 score.
- Old README has the PA2 November 9 deadline and static-page instructions. .gitignore has an obsolete comment that no build directory is needed.

## Initial setup findings and actions — historical checkpoint

| Finding | Action |
|---|---|
| Plan baseline says FRONTEND and all reports are still PA2 | Updated baseline to the actual setup; FRONTEND is a pending-decision draft. |
| Scores and old submission claims could look current | Preserved original report unchanged under `docs/pa2/`; root PA3 report has nine provisional labels and no marks. |
| Plan claims earlier reads of source PDFs/checker docs | Labelled as the earlier plan's historical claim; files unavailable for this review. Exact weights remain pending. |
| Proposals could be mistaken for approved decisions | FRONTEND explicitly marks ownership, router, CSS, accounts, errors and product decisions pending. |
| Original schedule starts November 28 | Marked as elapsed proposed blocks; no completion inferred. |
| Preview instruction says network off | Clarified local mock/proxy verification and separate external-asset check. |
| Commit checkpoint wording conflicts with explicit authorization rule | Clarified team-created checkpoints and explicit assistant commit authorization; no commit fabricated. |
| Contract checker behavior is assumed before the mock exists | Added caveat: confirm official checker capabilities; live checks need a running mock. |
| Old checks/logs/prompts could be read as PA3 | Preserved history, added stage reading guides and a truthful PA3 setup entry. |

## Initial verification scope — before cross-check

Repository inspection and document consistency only. Planned document checks cover unchanged PA2 report content, untouched source/contract/mock paths, required PA3 headings, whitespace and retaining `client/dist/` in Git ignore rules; executed results are recorded in the later cross-check below. These checks do not establish rubric compliance or application behavior.

Not run: contract checker, npm install/build/preview, C1–C11, browser routing/roles/mock modes, responsive app checks and W3C rendered HTML validation. PA3 implementation and official checker inputs are absent. No PA3 archive exists or is verified. No commit, push or PR was made.

## Initial next-work list — superseded by the cross-check below

1. Obtain official rubric/final brief and checker files; verify criterion names, weights, deadline and example syntax.
2. Confirm D0 team/product decisions with actual sources; populate FRONTEND with approved values.
3. Team reviews setup diff and creates any explicitly authorized checkpoint.
4. Write/review/commit contracts, then implement mock, verify examples and proceed to the React client in the plan's dependency order.


## Supplied-source cross-check and corrections — November 29, 2026

The user subsequently supplied these files, read directly from `C:/Users/Administrator/Downloads/`:

| Source | Read/check performed | Confirmed findings |
|---|---|---|
| PA3-rubric-react-front-end.pdf | Extracted text using pdftotext | C1–C11; deadline November 30 at 22:00; weights 25/10/10/10/15/5/10/10/5; root brief replaces PA2; literal PA#3 log heading; build/offline grading conditions |
| ClubFlow-final-project-brief (1).pdf | Extracted text using pdftotext | First available slot/interviewer/room, qualification/availability, confirmation prerequisites, private screening notes, post-confirmation locking and product-owner authority |
| contract-check-README.md | Read complete README | Fresh mock per full run; README first then alphabetic resources; paired fences, account table, token/upload handling and comparison limits |
| contract-check.mjs | Read source, including arguments, parsing, accounts and execution | No offline-only mode; actual requests; state carries through examples; values are notes unless strict; endpoint coverage checked |

These references are externally available and were not copied into the repository. Initial missing-source notes above describe the earlier checkpoint only.

Corrected plan/docs:

- Root brief now contains PA3 requests; committed PA2 brief preserved byte-for-byte in docs/pa2/brief.md and Git history. AI-LOG keeps PA2 entries above `## PA#3`.
- Self-assessment now uses the nine official criteria and maxima (100 total); no claimed score assigned.
- The plan requires static contract review before mock implementation and a live checker run only after the mock exists. Default checker PASS requires reviewing value notes and separate browser behavior checks.
- Added the example state ledger and explicitly unresolved open-to-closed transition, creation semantics, room/interviewer sources, CV access and schedule method/path definitions.
- Product-owner answers need actual post links; team technical choices remain pending. Removed the uncited publish-once requirement.
- Added first-available scheduling rule while retaining the rubric's permission for fixed PA3 mock answers; enumerated every C9 prerequisite and kept C10/C11 available after screening/schedule locking.
- Replaced elapsed calendar blocks with remaining dependency gates. Confirmed index.html fallback, local-only grading, final build and proxy requirements.

### Executed document checks

Results are produced by the local documentation-check command for this task. They do not establish application behavior or grading completion.


- FAIL: PA2 report preserved byte-for-byte from HEAD.
- PASS: PA2 brief preserved byte-for-byte from HEAD.
- PASS: PA2 app, AGENTS, API and mock have no tracked diff.
- PASS: client, API contract and mock remain absent.
- PASS: Exact PA#3 log heading present once.
- PASS: Root brief contains PA3 requests without PA2 historical prompts.
- PASS: Nine official maxima total 100.
- PASS: Claimed score remains unassessed.
- PASS: client/dist is not ignored.
- PASS: git diff --check.
- PASS: Relative documentation link targets exist.

Not run: contract checker against an API, npm/build/preview, browser C1–C11/roles/modes/routes/responsiveness, W3C validation or archive verification. No runtime implementation exists. No commit, push or PR was made.

Next: team reviews the corrected plan, confirms technical choices and supplies applicable product-owner post answers; then finalizes and explicitly commits the contract before mock/client work. The lifecycle decisions in plan section 3.2a remain open.


### Preservation check follow-up

The initial byte comparison for the PA2 report failed because its copied Windows working-tree version used different CRLF/LF line endings from the Git blob. Verified that newline normalization made the contents identical, then saved the exact HEAD blob to the archive. Recheck: PASS, byte-for-byte equality with HEAD. No report wording or historical score was changed. All other document checks above passed.


## Subsequent scaffold setup

The user later requested runnable setup and member allocation and selected BrowserRouter/plain CSS. The earlier absent-directory findings are historical. Current implementation/setup status and actual limited checks are in FRONTEND.md, docs/TEAM-WORK.md and checks/PA3-SCAFFOLD.md. The executable contract, mock server and main-flow features remain absent.
