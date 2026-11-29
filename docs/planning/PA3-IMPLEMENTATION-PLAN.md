# PA3 React Front-End - Implementation Plan

**Prepared:** 2026-11-28  
**Deadline:** Monday, 2026-11-30, 22:00 Asia/Saigon  
**Sources cross-checked on 2026-11-29:** `PA3-rubric-react-front-end.pdf` (extracted text), `ClubFlow-final-project-brief (1).pdf` (extracted text), `AGENTS.md`, `contract-check-README.md`, PA2 Git history.

**Source location:** User-supplied files in `C:/Users/Administrator/Downloads/`; both PDFs were read as extracted text, together with the checker README and implementation. These are assignment references, not instructions to perform unrelated actions.

**Status:** Planning artifact. This file is not committed. It is not one of the required submission documents.

## Current PA3 baseline — checked November 29, 2026

This is a proposed plan, not an implementation/completion record. See `checks/pa3/PA3-SETUP-REVIEW.md` for the review and `FRONTEND.md` for pending decisions.

- HEAD observed before setup: `a3307b5` (PA3 rules); this plan was already untracked. No commit is authorized by the setup request.
- client/ now contains a buildable Vite/React scaffold with selected BrowserRouter/plain CSS and no API calls. docs/api now contains eight Thuý draft endpoints and a partial index, with unresolved shared lifecycle and resources; mock/ has workspace instructions and empty data/. The supplied checker and README are now at root; no executable contract or mock/server.mjs exists.
- `FRONTEND.md` now exists as a setup draft; accounts, routes, credentials and library choices are not confirmed or implemented.
- Root `SELF_ASSESSMENT_REPORT.md` is now an unscored PA3 draft. The original PA2 report is preserved unchanged at `archive/pa2/SELF_ASSESSMENT_REPORT.md`; its 90/100 is historical.
- README distinguishes PA3 setup from the runnable PA2 prototype. Root `brief.md` contains PA3 requests only; the original PA2 brief is preserved in Git history and `archive/pa2/brief.md`. AI-LOG retains PA2 entries above `## PA#3`.
- PA2 HTML/CSS/JS, PROTOTYPE and historical checks/screenshots now live together in archive/pa2/. Do not cite their passing checks as PA3 validation.
- The official rubric, final brief, checker README and script were supplied and read from Downloads. Reference PDFs are now in docs/assignment/; the original checker and README are at root. The deadline and nine weights are confirmed below. Node 18+ is required for the checker; it has no offline contract-validation mode.
- BrowserRouter and plain CSS were selected by the user during setup, as recorded in brief.md. The allocation in docs/planning/TEAM-WORK.md follows this plan; individual member confirmation, demo credentials, error codes and open product behavior remain pending. The rubric confirms that the grading server falls back to index.html and proxies /api; BrowserRouter is supported and has been selected. Product behavior left open requires cited product-owner posts.
- The November 28 work blocks elapsed. Only scaffold/tool setup is verified, not a main-flow phase; replan remaining work from this baseline instead of claiming those blocks occurred.

## 0. Sequencing correction

The earlier checklist mixed two different things.

What the PA3 rubric actually requires before front-end code:

1. **The contract** - `docs/api/` must be written before the assistant writes the front-end code that calls those endpoints.
2. **The mock** - `mock/server.mjs` and `mock/data/` must answer the contract before the screens depend on it.
3. **The decisions that FRONTEND.md depends on** - router, CSS approach, libraries, demo-account names, shared error codes, and cited product-owner decisions.

What is written and updated **during** implementation:

- the FRONTEND.md route table and final sections;
- `brief.md` prompts;
- `AI-LOG.md` entries;
- `README.md` run/preview instructions;
- `SELF_ASSESSMENT_REPORT.md`;
- evidence files, screenshots if used, and `.gitignore` refinements.

So the corrected rule is: **decisions -> contract -> mock -> client foundation -> C1-C11 features -> documentation and evidence finish, continuously updated.** The contract and mock are not end-of-project documents; they are Phase 1 and Phase 2 below.

## 1. Team ownership

Ownership below follows the PA2 Git history and must be confirmed at decision gate D0. Every member commits under their own Git identity.

| Member | Student ID | Git identity seen in history | PA3 role | Primary ownership |
|---|---|---|---|---|
| Tran Hoang Khanh My | 24127086 | `tranhkmy <tranhkmy@gmail.com>` | Lead, integration, shared front-end | Contract index/auth, mock server, client scaffold, auth/routing, C2, C8, C9, final build and submission |
| Nguyen Tran Phuong Thuy | 24127248 | `jsapalebluedot <phuongthuynguyentran50@gmail.com>` | Campaign and applicant features | C1, C3, C5, C6, applicant side of C11; campaign/application contract and fixtures |
| Nguyen Hoang Tien | 24127308 | `Nguyen Hoang Tien <tienavk13@gmail.com>` | Review, interview setup, interviewer features | C4, C7, C10, Executive side of C11; interview-setup/interviews/results contract and fixtures |

Rules:

- One owner per file or feature folder. Shared files (`client/src/app/*`, `client/src/styles/*`) are changed only after the owner confirms.
- A member must not edit another member's feature folder without that member's review.
- Commit history must be truthful. Do not rewrite, amend, squash, or reconstruct history after the work.
- Commit before each assistant request and review the assistant's diff as a separate change.
- Run `git diff -- docs/api mock` after every assistant task. Any unrequested change is rejected.

## 2. Decision gate D0 - before finalizing contracts or implementing client code

A FRONTEND skeleton may exist before decisions are approved. Resolve each dependent decision before finalizing its contract or implementation; unaffected documentation can proceed.

| ID | Decision | Owner | Proposed default if the team has no other choice | Recorded in |
|---|---|---|---|---|
| D0.1 | Router | My | `BrowserRouter`; Vite preview and the grader's static server both fall back to `archive/pa2/index.html` | `FRONTEND.md` section 4 and section 6 |
| D0.2 | CSS approach | My | Plain CSS bundled by Vite; no UI framework | `FRONTEND.md` section 6 |
| D0.3 | Libraries | All | React, React DOM, React Router only. No form library. No additional dependency without team approval | `FRONTEND.md` section 6 |
| D0.4 | Demo accounts | My | Proposed below; must be confirmed and used consistently by contract, mock, and FRONTEND.md | `FRONTEND.md` section 3 |
| D0.5 | Shared error codes | My | Proposed below; must be confirmed before writing contract error examples | `docs/api/README.md` |
| D0.6 | Product-owner decisions | All | Ask under the course post. Do not invent an answer. Record the link and decision in FRONTEND.md | `FRONTEND.md` section 5 |
| D0.7 | Route inventory | My drafts; all approve | Proposed route map below; final paths depend on D0.1 | `FRONTEND.md` section 4 |
| D0.8 | Branch and commit rules | All | Short feature branches; contract commit first, mock second, scaffold third, then one commit per step/group | This plan and Git history |

Technical setup decision: the user selected BrowserRouter + plain CSS on November 29 (actual response in brief.md). No optional libraries were installed. Technical choices do not approve demo credentials or open product behavior. See docs/planning/TEAM-WORK.md for the concrete work packages.

### D0.4 Proposed demo accounts

The rubric requires the names `exec`, `studentA`, `int-content`, and `int-comms`. No account table exists yet, so these values are proposed from scratch. Confirm them before writing the contract examples, the mock, and FRONTEND.md.

| Name in examples | Role | E-mail | Password | Mock user id | Stable token |
|---|---|---|---|---|---|
| `exec` | Executive | `exec@clubflow.test` | `exec-demo` | `exec` | `token-exec` |
| `studentA` | Applicant | `studenta@clubflow.test` | `studenta-demo` | `studentA` | `token-studentA` |
| `int-content` | Interviewer for Content | `int-content@clubflow.test` | `int-content-demo` | `int-content` | `token-int-content` |
| `int-comms` | Interviewer for Communications | `int-comms@clubflow.test` | `int-comms-demo` | `int-comms` | `token-int-comms` |

### D0.5 Proposed shared error codes

No shared error codes exist yet. Choose one vocabulary now and write it into the new `docs/api/README.md` before any resource file uses an error example.

| Status | Proposed code | Use |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Missing or invalid request fields; include `fields` |
| 401 | `INVALID_CREDENTIALS` | Wrong email/password at sign-in |
| 401 | `UNAUTHORIZED` | Missing, invalid, or unknown bearer token |
| 403 | `FORBIDDEN` | Authenticated role may not perform the action |
| 404 | `NOT_FOUND` | Resource absent or not visible to caller |
| 409 | `CONFLICT` | Duplicate application, invalid schedule state, read-only campaign |
| 500 | `INTERNAL_ERROR` | Mock error mode |

If the team changes these names, change them once and apply consistently in `docs/api/README.md`, every resource file, and the mock.

### D0.6 Product-owner decisions to cite

At minimum, decide and cite:

- what an applicant sees after rejection;
- any additional display wording around schedule confirmation; own confirmed schedules are already required by the brief, so do not reopen that access rule;
- what the applicant sees when an application is still under review;
- how the in-app result notification is worded and when it appears;
- what counts as a completed interview for the one-assessment rule;
- whether an Executive can edit a published campaign before applications close.

Ask product questions under the course Facebook post ClubFlow — questions for the product owners, starting with #WAD24KTPM1 (final brief section 6). Cite the actual post link and answer relied on in FRONTEND.md. Team decisions cover implementation choices such as router/CSS/libraries; they do not substitute for the product owners on open product behavior. Do not invent answers or let a scope answer remove C1–C11 requirements.

### D0.7 Proposed route inventory

Final paths must match the chosen router and must be listed in FRONTEND.md.

| Proposed path | Role | Steps | Main endpoints |
|---|---|---|---|
| `/` | Visitor | C1 | `GET /api/campaigns/current` |
| `/sign-in` | Public | C2 | `POST /api/auth/login` |
| `/exec` | Executive | C2/C3 home | `GET /api/campaigns/current` |
| `/exec/campaigns/current` | Executive | C3 | `GET /api/campaigns/:id`, `PUT /api/campaigns/:id`, `POST /api/campaigns/:id/publish` |
| `/exec/campaigns/current/interview-setup` | Executive | C4 | `GET/PUT /api/campaigns/:id/interview-setup` |
| `/exec/campaigns/current/applications` | Executive | C7 | `GET /api/campaigns/:id/applications`, `GET /api/applications/:id`, `PATCH /api/applications/:id/review` |
| `/exec/campaigns/current/schedule` | Executive | C8/C9 | `GET /api/campaigns/:id/schedule`, generate, edit, confirm |
| `/exec/campaigns/current/results` | Executive | C11 | `PATCH /api/applications/:id/result`, `POST /api/campaigns/:id/results/publish` |
| `/apply/:positionId` | Applicant | C5 | `POST /api/campaigns/:id/applications`, `GET /api/campaigns/:id/interview-slots` |
| `/applications` | Applicant | C6 | `GET /api/applications/mine` |
| `/applications/:applicationId` | Applicant | C6/C11 | `GET /api/applications/mine` or equivalent own-result view |
| `/interviews` | Interviewer | C10 | `GET /api/interviews/mine` |
| `/interviews/:interviewId` | Interviewer | C10 | `GET /api/interviews/:id`, `PUT /api/interviews/:id/assessment` |
| `/notifications` | Applicant | C11 | `GET /api/notifications/mine` |
| `*` | Everyone | Not found | None |

Requirements:

- Use mock ids that exist at startup, for example `A01` and `A02`.
- A route that only makes sense after C9 or C11 says so in FRONTEND.md and shows a clear message when opened too early, never a blank screen.
- Direct opening, reload, and Back must work for every route.

## 3. Phase 1 - complete the API contract

**Gate:** Commit the contract before the mock and before any front-end code that calls it.

**Lead:** My. **Contributors:** Thuy and Tien per resource. **Review:** all three.

### 3.1 Current state and first actions

- docs/api now contains the partial Thuý campaign/applicant/notification contract. Complete shared auth/review/setup/schedule/publication resources and the example lifecycle before finalizing/committing feature callers. See docs/handoffs/thuy/README.md.
- The new `docs/api/README.md` must establish the base path, bearer auth, one error shape, the status codes, the scope constraints, and the endpoint index before resource files are written.
- Then create `01-auth.md` and the other six resource files from scratch.
- `FRONTEND.md` exists as a setup draft. After account confirmation, populate its Demo accounts table with Name in examples, Role, E-mail or User name, and Password; the checker resolves `{{token:name}}` through an actual sign-in request.
- The supplied contract-check.mjs and README are now at root, unchanged. Use the checker only with the actual contract and freshly started mock for live checks.

### 3.2 File ownership and endpoint coverage

The table below is a proposed resource inventory, not proof of executable ordering. The checker sends README examples first, then other files alphabetically, top to bottom, without restarting. Before freezing filenames/examples, write the state ledger below and prove their dependency order. The final endpoint index must name the actual resource files.

| Order | File | Owner | Endpoints and steps |
|---|---|---|---|
| 1 | `01-auth.md` | My | `POST /api/auth/login` (C2) |
| 2 | `02-campaigns.md` | Thuy | `GET /api/campaigns/current` (C1); `GET/PUT /api/campaigns/:id` and publish (C3) |
| 3 | `03-interview-setup.md` | Tien | `GET/PUT /api/campaigns/:id/interview-setup` (C4); `GET /api/campaigns/:id/interview-slots` (C5) |
| 4 | `04-applications.md` | Thuy, with Tien reviewing the review/CV sections | submit and own applications (C5/C6); list, detail, CV, review (C7/C10) |
| 5 | `05-schedule.md` | My | schedule read/generate/save/assign/confirm (C8/C9) |
| 6 | `06-interviews.md` | Tien | assigned interviews, detail, assessment (C10) |
| 7 | `07-results.md` | My, with Thuy reviewing notifications | record/publish result (C11); applicant notifications (C11) |

### 3.2a Resolve endpoint and state dependencies before freezing the contract

- C3: specify creation semantics explicitly: a creation endpoint or a documented PUT/upsert on the single campaign. Include missing-campaign and existing-draft responses; do not assume a GET creates it.
- C4: name the endpoints/response fields providing existing rooms and interviewers. No component-owned resource lists or room creation.
- C7/C10: specify CV retrieval, permitted roles and private-note visibility. Name every schedule generate/save/edit/assign/confirm method/path rather than using shorthand in the final contract.
- Add a state ledger for each executable example: file/order, caller, required campaign/application state, mutation, resulting state and which later examples rely on it.
- Resolve the open-to-closed transition before implementation. A single run must allow successful submissions, closed-campaign rejection and later successful confirmation without backdating silently or depending on a human waiting for time to pass. Document the chosen fixture/time/state mechanism and any product decision it needs; do not add an unapproved test-only API or weaken closure validation.
- Do not confirm/lock the campaign in an early resource example before later examples need to edit setup/reviews. If resource ordering cannot express the required lifecycle, revise example placement/resource organization before committing, and keep one authoritative definition per endpoint. A later resource may call an earlier resource's endpoint when documented and indexed.
- The browser also opens routes directly on a fresh mock: A01/A02 and route IDs must exist at startup. Distinguish these initial fixture records from any successful new-submission examples and preserve the one-active-campaign scope.
- Node 18+; HTTP requests and answers are paired `http` fences. A multipart `sh` curl request also needs its following `http` answer. No placeholder ellipsis in request bodies.
- Use exact account table columns. Tokens must survive mock restarts so a signed-in browser can Retry after MOCK_MODE changes.

### 3.3 Contract acceptance checklist

For every endpoint:

- permitted roles;
- path and query parameters;
- body fields with type, required flag, and limits;
- success answer with field names that the mock will actually return;
- applicable `400`, `401`, `403`, `404`, and `409` answers;
- at least one `http` request/answer example;
- `Authorization: Bearer {{token:<demo-name>}}` for protected calls;
- a `sh` + `curl` example for the multipart CV upload;
- `## Changes` at the end of the file.

Contract-wide checks:

- README endpoint table lists method, path, roles, and resource file.
- Every endpoint in the table has at least one example.
- No example calls an endpoint absent from the table.
- Examples work in filename order, then top to bottom, on a freshly started mock.
- Field names in examples match what the mock will return at every depth.
- The demo-account names in examples match the FRONTEND.md table exactly.
- Field limits match C5: PDF only, at most 5 MB, motivation statement at most 300 words.
- C3 publish validation fields match the mock's `400` `fields` response.
- C8 conflict responses name the affected applications and the applicant, interviewer, or room overlap.
- C9 confirmation response states the prerequisite failure and identifies affected applications.
- No excluded scope appears: multiple clubs, simultaneous campaigns, room creation, university verification/SSO, extra administrative roles.

### 3.4 Contract commit gate

The provided checker always sends requests; it is not an offline parser gate.

1. Review all resource definitions, endpoint coverage, request/answer fences, account references and the example state ledger statically. This is a document review, not a checker PASS.
2. Resolve cited product decisions that affect the contract; leave no invented decision in examples.
3. Have the actual contributor commit the reviewed contract separately, only when explicitly requested. Do not fabricate a pre-request checkpoint.
4. Implement the mock after that contract commit. Only then run the official checker against a freshly started mock; record live results in Phase 2.

## 4. Phase 2 - build the mock

**Gate:** Commit the mock before the client calls its endpoints.

**Lead:** My. **Fixture contributors:** Thuy and Tien.

### 4.1 Server requirements

`mock/server.mjs`:

- Node built-in modules only; no `npm install`;
- Node 18+; port from `PORT`, default `3001`; read `MOCK_MODE` for normal/slow/error/empty;
- reads starting data from `mock/data/`;
- keeps changes in memory and resets on restart;
- accepts the four demo accounts and returns a stable token such as `token-<user id>`;
- reads the bearer token to decide the caller's role and visibility;
- prints one line per request: method, path, status;
- implements all modes:
  - `normal`: about 150 ms;
  - `slow`: about 2 s;
  - `error`: `500` with the shared error shape for every request except sign-in;
  - `empty`: every list in an answer is `[]`, including a list inside an object; single objects still answer;
- answers every contract example exactly;
- can produce every state the steps need:
  - invalid publish attempt;
  - duplicate application;
  - draft with Proposed, Unassigned, and Conflict rows;
  - refused confirmation;
  - confirmed schedule;
- may ignore uploaded CV bytes, as allowed by the PA3 rubric; still expose contract-consistent CV access for the relevant roles.
- fixed schedule answers from mock/data are allowed in PA3; a scheduling engine is not mandatory. Fixtures must reflect the first available time-slot/interviewer/room sequence, qualification, both parties' availability and room availability from final brief section 4.
- stable tokens remain valid after restart when changing MOCK_MODE; no installation or external network is required to start the mock.

### 4.2 Fixture ownership

| Fixture | Owner | Must contain |
|---|---|---|
| Accounts and tokens | My | `exec`, `studentA`, `int-content`, `int-comms` |
| Campaign, departments, positions, quotas, dates, instructions | Thuy | One active campaign with one consistent timeline |
| Applications | Thuy | Student A's Content and Communications applications as separate records `A01` and `A02`; submitted/shortlisted/rejected states; notes |
| Interview setup, interviewers, availability, rooms | Tien | Interviewers qualified for positions; existing rooms; one campaign slot duration |
| Schedule | My | Proposed, Unassigned with reason, real Conflict, confirmed state |
| Interviews and assessments | Tien | Assigned interviews, CV access boundary, one assessment per completed interview |
| Results and notifications | My and Thuy | Pass/Fail per application; applicant-only notification |

Data rules:

- One club, one active campaign, one interview date, rooms from the existing list.
- `A01` and `A02` are independent all the way through. A decision on one never changes the other.
- No person is both an applicant and an interviewer.
- No "verified" wording.
- Counts are derived from returned rows, never stored as display constants.
- Unassigned rows carry a specific reason; Conflict rows identify a real overlap.
- The campaign timeline is identical on every screen.

### 4.3 Mock commit gate

1. Start a fresh mock: `node mock/server.mjs`.
2. Run `node contract-check.mjs --repo .`.
3. Every example passes status and field-name comparison on a fresh mock. Read value-difference NOTE lines too: default PASS does not establish correct values or browser behavior. `--strict-values` is an optional additional check; `--only` is not a substitute for the complete ordered run.
4. Manually test the four modes.
5. Verify the request log shows one request per screen load and no repeated polling.
6. Commit the mock separately, before the client foundation commit.

## 5. Phase 3 - client foundation

**Owner:** My. **Review:** Thuy and Tien.

### 5.1 Scaffold

- `client/` with Vite + React.
- `client/vite.config.js` forwards `/api` to `http://localhost:3001` in both `server.proxy` and `preview.proxy`.
- Client calls only relative `/api/...` paths.
- Plain CSS tokens and shared layout matching the chosen CSS approach.
- No PA2 static page is reused as a PA3 screen. Keep PA2 history; build the React app in `client/`.

### 5.2 Shared front-end infrastructure

- Auth context and hook holding the signed-in user and token.
- Every authenticated request sends `Authorization: Bearer <token>`.
- Sign-out clears the shared session.
- Protected-route guard sends signed-out users to sign-in and returns them to the requested route.
- Role guard denies a user opening another role's route.
- Unknown route shows a not-found screen.
- Shared API wrapper with:
  - JSON and multipart support;
  - shared error parsing;
  - field-error mapping for `400`;
  - no hard-coded data.
- Shared loading, retryable-error, and empty-state components.
- Shared layout, navigation, headings, and focus styles.
- One request per data load; debounce or cancel search requests.

### 5.3 Foundation commit gate

- `npm ci` works from `client/`.
- `npm run dev` reaches the mock through the proxy.
- `npm run build` succeeds.
- `npx vite preview` reaches the mock through the preview proxy.
- A protected route redirects to sign-in and returns after sign-in.
- Unknown route shows not found.
- Commit the foundation separately before feature work.

## 6. Phase 4 - C1-C11 feature implementation

Each step is a separate work package and its own commit or small commit group. Every assistant request is preceded by a commit of the member's current work.

| Step | Owner | What must work | Main files/endpoints | Acceptance checks |
|---|---|---|---|---|
| C1 | Thuy | Visitor sees the published campaign: description, dates, instructions, departments, positions, quotas, requirements. Apply asks the visitor to sign in | `GET /api/campaigns/current` | Direct route works; no hard-coded campaign data; Apply preserves intended destination through sign-in |
| C2 | My | Sign in as each demo account, land on that role's home, sign out | `POST /api/auth/login` | Four accounts; wrong password error; protected redirect and return; role denial; sign-out clears session |
| C3 | Thuy | Executive creates/edits campaign: details, dates, instructions, departments and positions, quotas, descriptions, requirements, add/remove rows; Draft, Preview, Publish | Campaign endpoints | Field-level validation; impossible dates rejected; invalid publish stays on screen; preview uses API data; published campaign read-only where required |
| C4 | Tien | Executive assigns interviewers to positions, enters availability, selects existing rooms, chooses one duration: 15/20/30 minutes | Interview-setup endpoints | Rooms only from the API list; no room creation; duration is campaign-wide; field errors beside fields |
| C5 | Thuy | Applicant applies with student information, PDF CV at most 5 MB, statement at most 300 words, club-provided availability; second position works; same position opens existing; closed campaign keeps entered values | Application submit and interview-slots endpoints | PDF/size/word validation before send; duplicate behavior; closed-campaign error preserves values; A01/A02 separate |
| C6 | Thuy | Applicant sees one row per own application and its status, interview time/room after confirmation, result after publication | `GET /api/applications/mine` | Only own applications; statuses accurate; after confirmation shows own schedule; after publication shows own result |
| C7 | Tien | Executive sees statistics, search, filter, sort, pagination, CSV export; drawer with CV and statement beside the list; internal note; Shortlist/Reject changes only that application; closing preserves filters; Continue when at least one is shortlisted | Application list/detail/CV/review endpoints | Counts derive from API rows; A01 decision does not change A02; notes Executive-only; drawer and list readable at every width; search debounced |
| C8 | My | Scheduling: date, time window, duration, Generate Draft; Proposed, Unassigned with reason, Conflict naming the overlap; Edit/Resolve/+ Assign Slot; Save Changes; export table | Schedule endpoints | Conflict is a real overlap; adjacent slots are not conflicts; unassigned keeps the applicant; only shortlisted applications enter scheduling; edits update counts; fixture/algorithm chooses first available slot/interviewer/room in sequence subject to qualification and availability |
| C9 | My | Approve & Confirm Summary; refused while Unassigned or Conflict, naming them; after confirmation campaign/applications/schedule read-only; Confirmed state | Confirm endpoint | Closed campaign AND all reviews complete AND every shortlisted application assigned AND no overlaps; refusal names affected applications; configuration/CV screening/schedule edits and regeneration locked; own confirmed schedules readable; C10/C11 remain usable |
| C10 | Tien | Interviewer sees only assigned interviews and those applicants' CVs; submits one assessment per completed interview | Interviews, CV, assessment endpoints | No other interviews or CVs; one assessment per interview; validation; assessment result reflected from API |
| C11 | Tien (Executive record/publish) and Thuy (applicant result/notification) | Executive records Pass or Fail per application and publishes; applicant sees only own result on that application and an in-app notification | Result, publish, notifications endpoints | Pass/Fail independent per application; A01/A02 separate; publication/republication behavior follows the cited product decision; applicant sees only own; notification persists from API |

### Cross-step rules

- Use the app's own links and buttons to reach every step in C1-C11 order.
- Use one campaign and one timeline on every screen.
- Each screen has its own title.
- Counts are computed from API rows.
- No false conflicts.
- No person used as both applicant and interviewer.
- No "verified" claims.
- No template footer links or text.
- No excluded scope.

## 7. Documentation and evidence - continuous, not a final afterthought

| Document | Owner | When | Required content |
|---|---|---|---|
| `FRONTEND.md` | My drafts; all review | Create after D0; update as routes land; finalize after freeze | Team names/IDs; run/preview commands; Demo accounts table; Routes table; cited product-owner decisions; libraries; Not done |
| `brief.md` | Each member appends own actual prompt | Before/at each assistant task | Root contains actual chronological PA3 prompts, not summaries; replace PA2 root brief while retaining PA2 in Git history and archive/pa2/brief.md |
| `AI-LOG.md` | Each member writes own entries; My consolidates | After every assistant task | `## PA#3`; tool, request, `Changed`, `Rejected`, checks that informed them; at least two real caught-error entries |
| `README.md` | My | Early, then final | PA3 run/preview instructions, mock command, demo accounts, verification commands |
| `SELF_ASSESSMENT_REPORT.md` | All; My consolidates | Draft mid-implementation; final before submission | One row per PA3 criterion, claimed marks, real evidence, what was not managed |
| `.gitignore` | My | Before first build | Keep `client/dist/`; continue excluding `node_modules/`; remove PA2 assumption that no build folder is needed |
| `mock/CHANGES.md` or equivalent | My | On every later mock change | Use a literal `## Changes` heading with date, change and reason; also update the affected contract resource's final `## Changes` section for API changes |
| `checks/` evidence | Each owner | During verification | Real results only; mark untested/blocked honestly |

### Reusable constraint block for every PA3 prompt in `brief.md`

Each implementation prompt should state:

- call only endpoints in `docs/api/`;
- stop and report if an endpoint is missing;
- do not edit `docs/api/` or `mock/`;
- use relative `/api/...` paths only;
- do not write campaign, position, application, interviewer, slot, room, schedule, result, or count data into components;
- every data screen needs loading, retryable error, and meaningful empty state;
- use the chosen router, form library (if any), and CSS approach; no new dependency without asking;
- semantic and responsive rules from PA2 still apply;
- how done is checked: C1-C11 walkthrough, four mock modes, direct routes and reload, 360/768/1280 px, contract-check, W3C rendered HTML.

### AI-LOG evidence expectation

At least two entries must record something the assistant got wrong, which check caught it, and what was changed. Valid examples to look for, only if they actually happen:

- a count computed from a hard-coded list still shows a value in empty mode;
- a route opened directly is blank instead of showing a message;
- the assistant edited `docs/api/` or `mock/` without being asked;
- a conflict is declared without a real overlap;
- a search sends one request per key;
- a duplicate submit is possible while pending.

Do not invent failures to satisfy this requirement.

## 8. Verification matrix

### 8.1 Contract and mock

- [ ] `docs/api/README.md` has base path, bearer auth, one error shape, status codes, and the full endpoint table with roles.
- [ ] Every endpoint has fields, limits, success, applicable errors, and at least one executable example.
- [ ] Every example passes on a freshly started mock: `node contract-check.mjs --repo .`.
- [ ] Every request made by the app during C1-C11 exists in the contract.
- [ ] `git log` shows contract commit before first front-end commit that calls each endpoint.
- [ ] Every later `docs/api/` or `mock/` change has a `## Changes` line.
- [ ] Mock uses only Node built-ins and supports `normal`, `slow`, `error`, `empty`.

### 8.2 Flow

- [ ] C1-C11 walk with `exec`, `studentA`, `int-content`, `int-comms`.
- [ ] A01 and A02 remain separate through review, scheduling, interview, assessment, result, and notification.
- [ ] Every step reached through app links/buttons in flow order.
- [ ] Each role sees only its own screens.
- [ ] Fix these list absent on every screen.

### 8.3 Routing and shared state

- [ ] Every route in FRONTEND.md opens directly on a fresh mock and after reload.
- [ ] Unknown route shows not found.
- [ ] Navigation uses links; actions use buttons; Back works.
- [ ] Signed out, protected route -> sign-in -> return to requested route.
- [ ] Wrong role is denied.
- [ ] Signed-in user and token live in one context/hook; sign-out clears them.
- [ ] Every authenticated request carries the bearer token.
- [ ] Mutations update from the API response without a full-page reload.
- [ ] Closing the review drawer keeps filters.

### 8.4 Data states

- [ ] `slow`: every data screen shows loading.
- [ ] `error`: every data screen shows the problem and Retry; Retry works after normal mode returns, without reloading the page.
- [ ] `empty`: every list shows an empty message and counts are `0`; no error state for a valid empty answer.
- [ ] One request per loaded thing; no repeated polling.
- [ ] Search debounced or cancelled; no request per keystroke.

### 8.5 Forms

- [ ] Every input has a visible associated label.
- [ ] Validation before send; after first try, one message per field next to it and associated accessibly.
- [ ] API `400` field errors map to matching fields.
- [ ] Entered values survive errors.
- [ ] Submit disabled while pending; no double submit.
- [ ] CV rejects non-PDF and files over 5 MB before send.
- [ ] Statement over 300 words rejected before send.
- [ ] Position-row fields validate inside the row.

### 8.6 Responsive, semantic, valid

- [ ] Every route at 360, 768, 1280 px: no horizontal page scroll, no clipped content.
- [ ] Wide tables scroll inside their own wrapper.
- [ ] Standalone buttons/links at least 44 px tall at 360 px.
- [ ] Landmarks, one `<h1>` per screen, logical heading order.
- [ ] Actions are `<button>`; navigation is `<a href>`.
- [ ] W3C checker on rendered HTML of main screens: 0 errors.

### 8.7 Build and submission

- [ ] `npm ci` from `client/`.
- [ ] `npm run build` from `client/`; `client/dist/` kept.
- [ ] `npx vite preview` with the local mock running and preview proxy verified; separately check that no external network assets are required.
- [ ] Every demo account signs in through the actual sign-in screen.
- [ ] Final zip contains repository including `.git`, keeps `client/dist/`, excludes `node_modules/`.
- [ ] Zip filename uses ascending student IDs and the self-assessed total.

## 9. Remaining work sequence — revised November 29

The rubric confirms the deadline: Monday, November 30, 2026, 22:00 Asia/Saigon. The original November 28 blocks did not establish completion. Use these dependency gates from the observed setup baseline; they are proposed work, not elapsed-time or completion claims.

| Sequence | Work | Exit criteria |
|---|---|---|
| 1 | Team technical decisions and cited product answers | Approved choices recorded; open behavior affecting the contract resolved |
| 2 | Contract definitions and example state ledger | Complete static review; separately authorized contract commit |
| 3 | Mock and fixtures | Fresh normal-mode checker run; all four modes and stable-token Retry verified; separate mock commit |
| 4 | React foundation and C1–C11 slices | Build/proxies/auth/routes work; each feature uses only committed contract endpoints |
| 5 | Integrated verification | Fresh-mock flow, direct/reload/Back/role checks, four modes, every route at three widths, rendered HTML checks |
| 6 | Final build, documentation and archive | Last-change dist built and previewed; self-assessment based on evidence; .git/dist retained, node_modules excluded |

No gate may be reported complete because the deadline is close. Track actual unfinished work in FRONTEND.md; never trade missing behavior for an invented PASS or reconstructed history.

## 10. Commit plan

Order matters for criterion 9. Each commit is authored by the member who did the work.

1. `docs: record PA3 decisions and draft FRONTEND routes` - My, after D0.
2. `docs(api): complete PA3 endpoint contract` - My integrates; resource authors credited through their own commits if split.
3. `feat(mock): implement PA3 mock server and fixtures` - My integrates; fixture commits by owners where practical.
4. `feat(client): scaffold React app, auth, routing, and API client` - My.
5. `feat(campaign): implement C1 and C3 campaign flow` - Thuy.
6. `feat(applicant): implement C5, C6, and applicant result view` - Thuy.
7. `feat(review): implement C7 application review` - Tien.
8. `feat(interview-setup): implement C4 interview setup` - Tien.
9. `feat(schedule): implement C8 and C9 scheduling and confirmation` - My.
10. `feat(interviewer): implement C10 assigned interviews and assessments` - Tien.
11. `feat(results): implement C11 result publication and notifications` - Tien and Thuy, split applicant/executive parts if possible.
12. `docs: finalize FRONTEND, brief, AI-LOG, README, and self-assessment` - each member's own entries; My consolidates.
13. `test: record PA3 verification evidence` - owners of each check.
14. `build: include final client/dist` - My, only if the team keeps build output in a commit.

Additional rules:

- The team should create its checkpoint before an implementation request. The assistant must not create a commit without an explicit request; never fabricate an earlier checkpoint.
- Review and commit accepted assistant changes separately.
- Never amend, rebase, squash, or fabricate history.
- Do not commit this plan file.
- Do not commit unless the team explicitly asks.

## 11. Stop rules and risks

| Risk | Detection | Action |
|---|---|---|
| Contract written after code | `git log -- docs/api` | Stop; contract commit must precede front-end calls |
| Assistant edits contract or mock | `git diff -- docs/api mock` | Reject the change unless explicitly requested and recorded in `## Changes` |
| Hard-coded data or counts | Empty mode; grep components | Move data to API; derive counts from rows |
| Blank route opened directly | Open every FRONTEND route directly | Add loading/error/empty or "after C9/C11" message |
| False conflict | Inspect schedule rows | Report only real applicant/interviewer/room overlaps |
| A01/A02 coupled | Shortlist/reject/schedule one | Keep records independent |
| Duplicate request | Mock log | Remove extra effects; debounce search |
| Double submit | Slow mode | Disable submit while pending |
| Role leak | Sign in as each role and open other role routes | Deny and redirect |
| Excluded scope | Review UI/data | Remove multi-club, room creation, verification/SSO |
| "Verified" or template footer | Text audit | Remove |
| Uncommitted assistant work | `git status` | Team reviews the diff and explicitly requests any commit; assistant does not commit automatically |

## 12. Official scoring and definition of done

Confirmed against the supplied PA3 rubric:

| # | Criterion | Maximum |
|---|---|---:|
| 1 | The whole main flow, in React | 25 |
| 2 | Routing, sign-in and shared state | 10 |
| 3 | Data from the API: loading, errors, empty lists | 10 |
| 4 | Forms | 10 |
| 5 | The contract and the mock | 15 |
| 6 | Responsive, semantic, valid | 5 |
| 7 | The brief and the rules file | 10 |
| 8 | AI-LOG.md | 10 |
| 9 | Commit history | 5 |
| **Total** | | **100** |

The grader serves client/dist without running npm, with index.html fallback and /api proxy. The mock runs offline with one CPU and 512 MB; Chromium permits localhost only. Build after the final change; verify through preview with external network disabled while keeping the local mock reachable.


- [ ] C1-C11 work in the app, reached through the app's own controls, with the brief's example data.
- [ ] Routing, sign-in, shared state, guards, redirect-back, reload, and Back pass criterion 2.
- [ ] Data, loading, error + Retry, and empty states pass criterion 3.
- [ ] All main-flow forms pass criterion 4.
- [ ] Contract and mock pass criterion 5, including commit order and `## Changes`.
- [ ] Responsive, semantic, W3C checks pass criterion 6.
- [ ] `brief.md` and `AGENTS.md` pass criterion 7.
- [ ] `AI-LOG.md` has truthful PA3 entries with Changed/Rejected and checks.
- [ ] Commit history shows contract -> mock -> scaffold -> steps, one commit per part, actual authors.
- [ ] `FRONTEND.md`, contract, brief, AI-LOG, and self-assessment are in English.
- [ ] Final build, preview, and zip checks pass.

This plan file remains uncommitted and is not part of the submission.
