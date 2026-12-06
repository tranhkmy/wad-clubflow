# ClubFlow — PA3 Actual Assistant Requests

This root brief replaces the PA2 brief as required by the PA3 rubric. The original PA2 brief remains in Git history and is preserved unchanged at [archive/pa2/brief.md](archive/pa2/brief.md). Requests below are actual user text, retained verbatim in their original language; explanatory notes are in English. They are not fabricated implementation prompts or approvals of technical/product proposals.

## 2026-11-29 — Repository preparation

Tool: Codex. The user supplied the PA3 AGENTS.md rules and repository context, then requested:

```text
Check PA3 implementation plan và set up cho t cái này đang là repo của PA2 nên là có nhiều thông tin ví dụ như phần tự đánh giá nó k thuộc PA3
```

## 2026-11-29 — Source cross-check before proceeding

Tool: Codex. User-supplied files:

- `C:/Users/Administrator/Downloads/contract-check.mjs`
- `C:/Users/Administrator/Downloads/PA3-rubric-react-front-end.pdf`
- `C:/Users/Administrator/Downloads/contract-check-README.md`
- `C:/Users/Administrator/Downloads/ClubFlow-final-project-brief (1).pdf`

Actual request (paragraphs retained; chat line-continuation formatting omitted):

```text
Project milestone, teams of up to 3 (your PA#1 team), 7% of the course, 100 points. The rubric is attached — read it before you start; for PA#3 it is the brief.

Build the whole main flow of ClubFlow as a React app made with Vite, in client/: from publishing a campaign to the applicant seeing the result, all eleven steps C1–C11, for all three roles. Every piece of data comes from an API that is written down first: your team writes the endpoint contract in docs/api/, builds mock/server.mjs (Node's built-in modules only, four modes: normal, slow, error, empty) that answers exactly as the contract says, and only then has the assistant connect the screens to it. In PA#4 your Express server takes the mock's place without the front end changing. The flow and the Fix these list are in the ClubFlow final project brief, attached.

contract-check.mjs and its README are attached: it is the tool we run for criterion 5. Run it yourself on a freshly started mock before you hand in.

Use your assistant. You are scored on what the app does in a browser, what the contract says, what you told the assistant, and how you checked what it wrote.

à cross check cái plan với các tài liệu này đi r hẵng làm gì làm
```

Scope clarification: the user asked to distinguish instructions in attached documents from the request. This task read the supplied assignment references and cross-checked the plan; it did not begin the full app implementation.

## 2026-11-29 — Apply the cross-check corrections

Tool: Codex. Actual user response to the cross-check and proposed plan corrections:

```text
ok
```

Scope: correct the plan and setup documentation using the cross-check; no new dependency, product decision, application implementation or Git commit is approved by this acknowledgement. Future implementation prompts must record the actual chosen stack, contract constraints and checks supplied at that time.


## 2026-11-29 — Prepare the runnable scaffold and member work allocation

Tool: Codex. Actual user requests, in order:

```text
giờ set up chưa
```

```text
rồi set up đi r xem cả 3 thành viên phải làm gì
```

After the assistant asked for the router/CSS choice:

```text
2 cái này khác như nào
```

After the assistant explained both options, the user selected:

```text
BrowserRouter + CSS thuần (đề xuất)
```

Scope: prepare a buildable scaffold, tools/directories and a proposed member allocation. The selection authorizes BrowserRouter and plain CSS; optional packages, demo credentials, product-owner answers and Git commits remain unapproved. No endpoint-calling feature is implemented before the contract/mock gates.


## 2026-11-29 — Thuý contract-first work

Tool: Codex. Actual user requests in order:

```text
ủa nma t là role Thúy, giờ t làm luôn dc ko
```

After the assistant explained Thuý can start with campaign/applicant contracts:

```text
ok làm phần t luôn đi
```

The assistant asked whether to use the plan's four demo accounts and error envelope `{"error":{"code":"…","message":"…","fields":{}}}` for the contract review. Actual selected answer:

```text
Dùng đề xuất này cho bản contract để nhóm review
```

Scope: prepare Thuý's contract-first work and handoff. This is not My/Tiến/product-owner approval, permission to commit, or permission to bypass contract-before-mock/client gates. Shared lifecycle/precedence remain explicitly unresolved.


## 2026-11-29 — Organize the repository for PA3

Tool: Codex. Actual user request:

```text
ê tổ chức folder lại theo pa3 đi
```

Scope: reorganize current files, isolate PA2 history, update current documentation links and preserve required PA3 submission paths. No API behavior, UI feature or Git commit was requested.


## 2026-11-29 — Common agent entry point

Tool: Codex. After discussing documents that teammates' agents can read, actual user request:

```text
m update vô 1 file nào đó dc ko
```

Scope: consolidate agent onboarding in the root AGENTS.md with reading order, member assignments, current folder locations and handoff boundaries. No implementation, API/mock behavior or Git commit requested.


## 2026-11-29 — Commit and push the PA3 setup branch

Tool: Codex. The user reviewed the proposed branch `feat-pa3-setup-and-thuy-contract` and exact commit message `feat: setup PA3 and add Thuy contract`, then explicitly requested:

```text
ừ push đi
```

Scope: commit the current accumulated setup/reorganization/Thuý draft work under the existing contributor identity and push the named branch to origin. This checkpoint is created now; it is not reconstructed as a pre-implementation contract commit. Main-flow implementation and contract lifecycle questions remain unresolved.


## 2026-11-29 — Draft My and Tiến contracts as well

Tool: Codex. After the assistant reported local commit f1f9173 but no push, actual user requests:

```text
khoan từ từ có contract cho các thành viên chưa hay 2 đứa kia phải làm v
```

```text
tạo contract luon cho 2 đứa này đi
```

Scope: write My/Tiến-assigned resource contracts and necessary shared-schema/handoff updates for review. The earlier push remains on hold. This does not claim those members authored/approved the drafts, provide product-owner answers, authorize new commits or authorize a mock/client implementation.


## 2026-11-29 — Publish PA3 setup and all-member contracts

Tool: Codex. Actual user request after clarifying that only scaffold/contracts, not business features, were prepared:

```text
th giờ push kêu là PA3 set up và contract đi, commit message tương tự đơn giản nhánh đơn giản tên th
```

Authorized scope: create the short branch feat-pa3-setup-contract, commit new all-member contract/documentation changes with `feat: PA3 setup and contracts`, and push that branch to origin. Keep the existing f1f9173 checkpoint/history; no amend, force-push, merge or PR. Draft contracts remain subject to the documented lifecycle/owner review and live verification.


## 2026-11-29 — Implement Thuý components only

Tool: Codex. Actual user request:

```text
ok làm phần t đi m
```

The assistant asked whether it could add missing shared auth/router/API/mock foundation to make Thuý's flow runnable, or only write the assigned components. Actual selected answer:

```text
Chỉ viết component Thuý, để My nối auth/mock/router
```

Authorized scope: implement the campaign/applicant component modules and local validation under Thuý's feature folders, test them in an isolated component harness, and document callback/data integration for My. Do not modify shared auth/router/styles/API infrastructure, contract or mock, deploy a Site, or claim routed/live C1–C11 completion. No new dependency, commit or push requested.


## 2026-11-29 — Publish Thuý component branch

Tool: Codex. Actual user request after component-only implementation:

```text
push lên nhánh feat: thuy (ten chuc nang gi do) đi
```

Scope: create/push feat-thuy-campaign-applicant (Git branch names cannot contain a colon), commit existing Thuý component/documentation/evidence changes with `feat: Thuy campaign and applicant components`. Preserve prior setup/contract history. No shared auth/mock/router implementation, merge or PR requested.

## 2026-11-29 — Integrate My's PA3 work after Thuý's mergeTool: Codex. Actual user request:

```text
Thật ra mình chưa push gì hết, bạn hãy kiểm tra lại repo vì bạn mình mới push xong phần bạn mình và làm lại các file mình cần làm , cần commit và cần push
```

Scope: integrate C2 sign-in and role routing, C8–C9 scheduling and confirmation, and the shared mock/API adapters required to connect Thuý's screens. Preserve the merged API contract and teammate components. Record actual preview and checker results and list the remaining integration work.

## 2026-11-29 — Add error examples and PUT rules to Tien contract files

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
Read AGENTS.md, docs/api/README.md, docs/api/03-interview-setup.md, docs/api/06-interviews.md and docs/api/07-results.md. Follow docs/api/README.md as the convention source.
Task: edit only these three files
1. For every endpoint in these files, add an http request/answer example for each applicable 400, 401, 403 and 404 answer, using the error shape in README.md.
2. In 03, state the PUT interview-setup 400 rules: HH:mm format, windowStart before windowEnd, slotDurationMinutes in {15, 20, 30} when non-null, selectedRoomIds unique.
3. In 06, add a limit for notes (propose a value and label it as a proposal) and add the examples listed below.
4. In 07, add the examples listed below.
5. Do not decide product behaviour. Leave the completion rule, idempotency, publication policy and A03 examples as they are.
6. Keep endpoint paths, role names and error codes exactly as in README.md. If an endpoint or field is missing from README, stop and report it.
7. Do not edit mock/ or client/. Do not commit.
8. Add a dated line under ## Changes in each file you change, saying what changed and why.
9. At the end, list every changed file and line range
```

Scope: edit only docs/api/03-interview-setup.md, 06-interviews.md and 07-results.md for 400/401/403/404 examples, the PUT setup 400 rules and a proposed notes limit. No mock, client or commit changes authorised.

## 2026-11-30 — Finalize Tiến contracts and shared decisions

Tool: opencode, opencode/deepseek-v4.1-flash-free

```text
Read AGENTS.md, docs/api/README.md, docs/api/03-interview-setup.md,
docs/api/04-applications.md (Executive review and CV sections only),
docs/api/06-interviews.md, docs/api/07-results.md,
docs/planning/CONTRACT-INTEGRATION.md,
docs/handoffs/thuy/EXAMPLE-LEDGER.md and FRONTEND.md.
Follow docs/api/README.md as the convention source.

Task: settle the shared decisions and finalize only Tiến's contract resources.
Apply these confirmed resolutions:
- D2 clock: the mock starts open, advances to closed on
  POST /api/campaigns/:id/schedule/generate, and to after-interviews on
  POST /api/campaigns/:id/schedule/confirm. Explicit MOCK_NOW disables this
  progression. Do not invent a test-clock or reset endpoint.
- D3 duplicate: closed/locked 409 before duplicate lookup; the UI opens an
  existing application via GET.
- D4 slot change: reject with 409 CONFLICT; no silent migration.
- D5 tie order: submittedAt then id; slots chronological; interviewer id; room id.
- D6: completion is server time >= endsAt; notes 1-1000 trimmed characters;
  identical retry returns 200, a different second assessment returns 409.
- D7: a screened-out application needs a decision but no interview/assessment;
  identical republish returns the same 200; post-publish edits return
  RESULTS_PUBLISHED; unpublished edits are allowed.
- D8 product-owner wording: no post was supplied. Keep neutral wording and mark
  it PENDING. Do not invent a link or an answer.

Edit only:
- docs/api/03-interview-setup.md
- docs/api/04-applications.md, Executive review and CV sections only
  (do not change Thuý's submission/own-read/A03 sections)
- docs/api/06-interviews.md
- docs/api/07-results.md
- docs/api/README.md only if precedence or error wording changes
- shared decision records: docs/planning/CONTRACT-INTEGRATION.md,
  docs/handoffs/thuy/EXAMPLE-LEDGER.md and FRONTEND.md section 5; mark these
  as proposed for My/Thuý review.

Constraints:
- Follow docs/api/README.md exactly; keep endpoint paths, role names and error
  codes unchanged.
- Do not edit mock/ or client/.
- Do not change 02-campaigns.md, 05-schedule.md or 08-notifications.md. List the
  cross-file changes My/Thuý must make instead (02 draft-vs-published lifecycle,
  05 CONFIRM-OPEN/VALIDATE-CONFLICT blockers, 04 APP-CLOSED move).
- Do not invent product behavior or owner citations; mark unresolved items PENDING.
- Every endpoint needs a success example and each applicable 409, or a clearly
  labelled non-executable shape when the scripted clock cannot produce it honestly.
- Add a dated line under ## Changes in every file you edit, saying what changed
  and why.
- Do not commit, amend, push or create a branch.

Done when:
1. Each changed file lists fields, limits, success and applicable error answers.
2. Field names match the planned mock fixture (mock/data/scheduling.json) where
   they overlap.
3. The ledger proves one ordered fresh-mock story: open submissions -> generate
   (closed) -> confirm (after interviews) -> assessments -> publication, with
   A01 and A02 independent.
4. A static cross-file pass finds no endpoint missing from README, no example
   for an unlisted endpoint, and no leftover D8 claim.
5. No mock/client files changed; the build and the live checker are not run here.

At the end, list every changed file with line ranges, the decisions you applied,
and each item still PENDING or needing another owner. Record this task in
brief.md and AI-LOG.md with Changed, Rejected and the checks actually run.
```

Scope: finalize only docs/api/03-interview-setup.md, the Executive/CV sections of docs/api/04-applications.md, docs/api/06-interviews.md and docs/api/07-results.md; update docs/api/README.md, docs/planning/CONTRACT-INTEGRATION.md, docs/handoffs/thuy/EXAMPLE-LEDGER.md and FRONTEND.md section 5; list the cross-file 02/05/04/08 changes for My/Thuý. No mock, client, commit, build or live checker run.

## 2026-11-30 - Closure note in 02, progression notes in 05, step 1 decisions

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
Follow docs/api/ as the contract for this task. Call only endpoints listed there. Do not edit mock/ or any client file. Do not commit.
1. docs/api/02-campaigns.md: add the closure note. Applications close when the Executive generates the schedule; closesAt stays the advertised deadline; acceptingApplications is false from generate onward. Add a dated Changes line.
2. docs/api/05-schedule.md (My's file, requested by Tien): add the D2 mock progression note (generate closes; confirm advances to after-interviews; MOCK_NOW disables progression), resolve the D5 tie-order wording, and add the after-confirm note. Add a dated Changes line. Do not change statuses or fields in the examples.
3. Record decisions B, C and D in FRONTEND.md section 5 and docs/planning/CONTRACT-INTEGRATION.md as team assumptions with no product-owner post cited.
4. Check: git diff -- docs/api mock shows only the files named above; CRLF is kept; no replacement characters. If an example still contradicts the closure rule, report it; do not silently rewrite it.
```

Scope: edit only docs/api/02-campaigns.md, docs/api/05-schedule.md, FRONTEND.md section 5 and its Changes, and docs/planning/CONTRACT-INTEGRATION.md; log files for this task. No mock, client, commit, build or live checker run.

## 2026-11-30 - Blocker fix in 05 and step 2 (setup 409 moved to 05)

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
Follow docs/api/ as the contract. Call only endpoints listed there. Do not edit mock/ or any client file. Do not commit.
1. docs/api/05-schedule.md (My's file, requested by Tien): fix the blocker text to match D2 (closure on generate). Keep CAMPAIGN_OPEN only in the pre-generate read; generate and save answers return canConfirm true with no blockers; the validate answer keeps only APPLICANT_OVERLAP; replace the ALREADY_CONFIRMED blocker in the confirm answer with an empty list; make the confirm-open field message match D2. Add a dated Changes line. Do not reorder examples in this step.
2. docs/api/03-interview-setup.md (step 2): move the executable SETUP-SAVE-409-SLOT-CHANGE request to 05-schedule.md after schedule generation (D4); keep a labelled non-executable 409 shape in 03 pointing to 05. No setup schema change. Confirm token names match the FRONTEND account table. Add a dated Changes line.
3. Check that every http answer in the edited files parses as JSON and that the files keep CRLF.
```

Scope: edit only docs/api/03-interview-setup.md and docs/api/05-schedule.md, plus the log files. No mock, client, FRONTEND, commit, build or live checker run.

## 2026-11-30 - Implement pending fixes: 05 order, 04 tokens

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
implement fixes before step 3
ask for clarification if any
```

Scope given: fix the items left open before step 3 that are inside Tien's files or the schedule example order; ask about items in Thuy's files (02 startup state, decision C, APP-CLOSED move). Do not commit.

## 2026-11-30 - 06 and 07 contract, Executive 04 and 02 verification

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
Follow docs/api/ as the contract. Call only endpoints listed there. Do not edit mock/ or any client file. Do not commit.
Step 3: docs/api/06-interviews.md (Tien's file). Make the examples executable in file order after SCHEDULE-CONFIRM. Define the after-interviews clock, state the precedence of 400 validation before ASSESSMENT_EXISTS, and keep timestamps no later than the clock. Add a dated Changes line.
Step 4: docs/api/07-results.md (Tien's file). Apply D7 and keep A01/A02 independent. Align timestamps with the clock. Add a dated Changes line.
Step 5: verify the Executive sections of docs/api/04-applications.md (Tien's part) use valid account names; do not edit Thuy's submission or own-read sections.
Step 6: verify the 02 closure note; do not change Thuy's startup state or decision C without approval.
Verification: write a static parser over docs/api (27 endpoints, missing, unlisted, pairing, token names, error codes) and record it under checks/pa3/. Check CRLF and replacement characters.
```

Scope: edit only docs/api/06-interviews.md and docs/api/07-results.md; add the checker under checks/pa3/ and its output; log files. No mock, client, README, 02 or 04 edits in this step (04 and 02 verified only).

## 2026-11-30 — Connect setup and review to scheduling

Tool: ChatGPT (Codex). Request summary: review the team's latest changes and connect the Executive setup and review APIs to the scheduling workflow.

Scope: use saved setup and shortlist data for schedule generation, enforce confirmation locks, and verify the API flow against a fresh mock.
## 2026-11-30 — Step 4: mock for Tiến endpoints

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

`	ext
proceed with step 4: mock for my endpoints
- Add mock/tiene.mjs or similar, with a single dispatch hook in server.mjs.
- Implement: CV GET (multipart is ignored; return a fixed PDF stub), /api/interviews/mine and detail with assigned-only filtering, assessment PUT with 409 rules, results GET, PATCH per application, publish POST.
- Honour all four MOCK_MODE values: normal (about 150 ms), slow (2 s), error (500 with the shared envelope), empty (lists are []).
- Fixtures in mock/data/: A01 and A02 are separate records; A03 is screened out; each interview has one assigned interviewer.
- Check: each example in 03/04/06/07 returns the status and field names it shows on a fresh mock. Use git diff -- mock to confirm no change to the contract.
- Rubric: criterion 5.
`

Scope: mock/ only (new mock/tiene.mjs, mock/data/tiene.json, one hook and raw-response support in mock/server.mjs, mock/README.md Changes). No docs/api, client or commit changes.
## 2026-11-30 — Step 5: client plumbing for Tiến features

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
proceed: Step 5. Client plumbing for my features.
- Reuse shared/api.js and useAuth. Do not add a second session system.
- Create a route for each screen in FeatureRoutes.jsx, and register each one only after agreement with My.
- Use DataState, Field, and ErrorSummary. Either import them from features/campaign/FeatureUi.jsx or move them to shared/ with agreement.
- Rubric: criteria 2 and 3.
```

Scope: client/src/app/FeatureRoutes.jsx (route components only), new screen shells in client/src/features/{interview-setup,review,interviewer,results}/. No App.jsx registration (needs My's agreement), no move of shared components, no mock or docs/api change.

## 2026-11-30 — C4, C7, C10, C11

Tool: opencode, opencode-go/claude-haiku-5-5. Actual user request:

```text
Step 6. C4 interview setup (client/src/features/interview-setup/).
- Build the form for interviewers per position, slots, rooms from the API list only, and one 15/20/30-minute duration.
- Field errors beside each input. Map API 400 field names to inputs. Keep values after an error. Disable submit while pending.
- Loading, retryable error, and empty states on every load.
- Check: slow, error, and empty modes; no hard-coded room or interviewer data.
- Rubric: criteria 1 and 4.
Step 7. C7 application review (client/src/features/review/).
- List with statistics, search (debounced), filter, sort, pagination, and CSV export. Counts derive from the returned rows.
- Drawer with CV and statement beside the list. Internal note, Shortlist, and Reject change only that application.
- Closing the drawer keeps filters. "Continue to Interview Scheduling" is enabled once one application is shortlisted.
- Check: A01 and A02 stay independent. The drawer is readable at 360 px.
- Rubric: criteria 1, 2, and 3.
Step 8. C10 interviewer (client/src/features/interviewer/).
- Assigned interviews only, and the CVs of those applications only.
- One assessment per interview. Show the 409 message if a second submit is attempted.
- Check: log a second assessment and confirm 409 is shown.
- Rubric: criterion 1, the "assessments" part of the flow.
Step 9. C11 results (client/src/features/results/, Executive side).
- Pass or Fail for each application. Publish. Republish. Show RESULTS_PUBLISHED.
- Check: A01 and A02 decisions are independent.
- Applicant notification is Thuý's side of C11, so it is on the inherited list.
```

Scope: register the five Tiến routes in client/src/app/App.jsx (user confirmed My's agreement), build the C4, C7, C10 and C11 screens, shared feature CSS, and the verification and records for them. No contract or mock change; no commit.

## 2026-11-30 — Complete PA3 verification and address contract failures

Tool: ChatGPT (Codex). Request summary: execute the rubric checks against a fresh mock and correct the API behavior behind the failing contract examples.

Scope: verify the production preview, demo accounts, direct routes and mock modes. Address multipart application submission and schedule response fields, rerun the official checker, and document the remaining campaign draft limitation.

## 2026-12-04 — Revise the PA4 API contracts

Tool: OpenCode, openai/gpt-6.2-sol. Actual user request:

```text
read PA4 rubric whether contract state matrix is needed. if not, remove the ai log and brief's last entry.
then proceed with step 2
```

Continuation (repeated verbatim):

```text
proceed with step 2
```

Scope: Review the rubric, remove the requested matrix entries, and update the Step 2 contract documents with static verification.

opencode -s ses_dbe3845e6ffer0BJSeENboM4Mb

## 2026-12-06 — Specify the PA4 schema and seed

Tool: OpenCode, openai/gpt-6.2-sol. Actual user request:

```text
proceed with schema and seed
File: BACKEND.md — add draft Data model, Demo accounts, and Seed and reset sections. No server/ scaffold or database setup in this step.
- Model the workflow from the contract. Specify the relationships among accounts, campaign/departments/positions, interview setup and availability, applications and CVs, schedules, assessments, results, and notifications. Use PostgreSQL 17 as the design target. Define one application per applicant, campaign, and position, with A01 and A02 kept independent. Allow incomplete campaign drafts and conflicting draft assignments so the API can report why publication or confirmation is refused.
- Define the exact starting state. Five demo accounts with one role each and hashed passwords in the future database; one published/open campaign with complete interview setup; studentA’s submitted A01/A02; and studentB’s rejected A03. Specify usable sample PDFs for seeded CVs and record A01’s Executive-only note, Relevant writing experience. The next new application is A04. No schedule, assessment, decision, or notification is seeded.
- Define reset and restart separately. Future npm run seed must restore the same logical state on an empty or previously used database, including generated IDs and seed-owned CV files. APP_TODAY sets the initial clock; the workflow advances it as specified in the contract. An ordinary server restart preserves data and workflow state. Document how to verify both behaviors later.
```

Scope: design in BACKEND.md, with no backend scaffold, database setup, or live PA4 checks.
