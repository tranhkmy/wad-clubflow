# PA3 work allocation and handoffs

Prepared November 29, 2026. This is the proposed allocation requested by the user, based on the existing plan and PA2 screen ownership. Named members have not separately confirmed availability or ownership. The user's setup request authorizes preparing the workspace, not fabricating individual contributions or commits.

## 1. Shared setup already prepared

- Vite/React client with BrowserRouter and plain CSS, selected by the user in this conversation; no optional packages.
- Development/preview `/api` proxy targeting the future mock on localhost:3001.
- Setup page and unknown-route screen only; no role identity, campaign entities or API requests in components.
- Original checker and its README at the repository root; official PDFs in docs/assignment/.
- Draft contract index and mock workspace; these are not completed API/server implementations.

## 2. Member work packages

| Member | Steps | Contract and mock contribution first | Client ownership after contract/mock | Required feature checks |
|---|---|---|---|---|
| Trần Hoàng Khánh My — 24127086 | C2, C8, C9; integration | API index/auth and shared error agreement; accounts/server integration; schedule contract and fixtures | src/app, src/shared, src/styles, features/auth, features/schedule | Every role login/logout; redirect-back and wrong-role denial; first-available draft/real overlaps/unassigned reasons; all C9 gates and locks; final fresh checker/build/preview/archive |
| Nguyễn Trần Phương Thuý — 24127248 | C1, C3, C5, C6; applicant half of C11 | Campaign/application submission/own-view contracts and fixtures; collaborate with Tiến on application resource | features/campaign, features/applicant | Draft/preview/publish and field errors; PDF/5 MB/300 words; duplicate opens existing; second position distinct; closed-campaign input preservation; own confirmed interviews/results/notification |
| Nguyễn Hoàng Tiến — 24127308 | C4, C7, C10; Executive half of C11 | Interview setup/assessment/results contracts and fixtures; application review/CV/private-note sections | features/interview-setup, features/review, features/interviewer, features/results | Room/interviewer lists from API; CV access and note privacy; review drawer/filter retention/counts/CSV; A01/A02 independent; assigned interviews only; one assessment; Pass/Fail publication |

Paths above are relative to client/. Match final method/path names to the reviewed contract, not to assumptions in components. My coordinates shared files; other members propose shared changes for review. Thuy and Tiến must agree edits to the applications contract before either overwrites the same resource.

## 3. Work order and handoffs

1. All three review the allocation. Confirm demo credentials, shared error schema and campaign lifecycle; obtain links for any product-owner answer relied on. Router/CSS are already selected.
2. My establishes contract conventions/index/auth; Thuy drafts campaigns/applications; Tiến drafts setup/interviews/results and reviews application review/CV definitions; My drafts scheduling. Freeze concrete endpoint names, response fields and executable state order together.
3. Review the complete contract and have the actual contributor commit it only on explicit authorization. Do not reconstruct earlier checkpoints. The assistant has made no commits.
4. Implement mock handlers/fixtures to that committed contract. My owns server integration; Thuy and Tiến provide their resource fixtures/handlers in agreed files. Do not have multiple people overwrite server.mjs independently.
5. Start a fresh mock and run `node contract-check.mjs --repo .`; restart before each full run. Read value notes. Verify all four modes and stable-token Retry before connecting feature screens.
6. Implement client work by the owned folders above. Every request uses relative /api and bearer auth when required; data screens need loading/retry/empty; forms retain values and block duplicate submissions.
7. Each member records their genuine prompts, Changed/Rejected entries, checks and not-done items as they work, under their actual Git identity. All three jointly walk C1–C11 and test every documented route at 360/768/1280, direct open/reload/Back, and each role.
8. My integrates the final build; all three review evidence-backed self-assessment. Keep client/dist and .git in the archive; exclude node_modules.

## 4. Interface agreements still needed

| Agreement | Coordinator | Required outcome |
|---|---|---|
| Demo accounts/error shape | My; all review | FRONTEND account table, token behavior and shared field-error schema match contract/mock |
| Campaign open-to-closed lifecycle | Thuy + My | Submission success and closed-campaign rejection precede valid confirmation in a reproducible fresh-mock walkthrough |
| Application record and CV/private notes | Thuy + Tiến | A01/A02 separate; applicant/interviewer never receive executive-only notes |
| Setup/schedule availability and duration | Tiến + My | One date, one 15/20/30-minute duration; qualification and people/room availability agree |
| Assessment/result/notification | Tiến + Thuy | Correct application references and own-data access; cited behavior where product owners clarify |
| Product-owner posts | All | Real links and answers recorded in FRONTEND; no invented scope decisions |

No member has completed their feature package merely because its directory exists. Acceptance evidence must come from the working API/browser flow.


## Thuý contract-first checkpoint

The user identified themself as Thuý and requested work on that allocation. Eight draft endpoints, typed fields/examples and integration dependencies are now in docs/api plus THUY-HANDOFF.md and THUY-EXAMPLE-LEDGER.md. User accepted the proposed demo credentials/shared error envelope for group review, not as other members' approval. The contract is partial and scenario ordering is not finalized; no mock/client feature implementation or commit followed it.


## All-member contract draft update

The user subsequently requested My/Tiến contracts as well. Resource drafts now cover 27 endpoints across 8 files; see [CONTRACT-INTEGRATION.md](CONTRACT-INTEGRATION.md), [My handoff](../handoffs/my/README.md) and [Tiến handoff](../handoffs/tien/README.md). This does not invent named-owner approval/contributions. Existing checkpoint f1f9173 remains local; new draft changes are uncommitted and push is on hold. Final lifecycle/product policies and live mock verification remain pending.


## Thuý component-only handoff

After the contract branch was published, the user requested Thuý implementation and selected component-only scope. Six screen modules and local validation now exist in Thuý's feature folders. My still owns auth/API/mock/router wiring. See [component integration](../handoffs/thuy/COMPONENT-INTEGRATION.md) and checks/pa3/THUY-COMPONENTS.md. No live flow/role/contract PASS or new commit/push claimed.
