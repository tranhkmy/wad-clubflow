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
