# ClubFlow — PA3 React Front-End

This repository is being prepared for PA3 from the PA2 responsive prototype. A buildable PA3 React scaffold now exists in client/ alongside the PA2 prototype. The PA3 business flow, executable contract and mock remain to be implemented.

## PA3 starting point

- [Implementation plan](docs/planning/PA3-IMPLEMENTATION-PLAN.md): proposed work packages, decisions and acceptance checks. Proposals are not approved team decisions.
- [FRONTEND.md](FRONTEND.md): PA3 documentation draft and implementation gaps.
- [Self-assessment](SELF_ASSESSMENT_REPORT.md): PA3 draft, not yet scored. The PA2 score does not apply to PA3.
- [Setup review](checks/pa3/PA3-SETUP-REVIEW.md): actual repository findings and outstanding inputs.
- [AGENTS.md](AGENTS.md): current PA3 repository rules.
- [brief.md](brief.md): PA3 requests only, with the original PA2 brief preserved in Git history and archive/pa2/brief.md. [AI-LOG.md](AI-LOG.md): PA2 history followed by `## PA#3` entries.

BrowserRouter and plain CSS are selected. Before business-feature implementation, confirm demo accounts, shared contract conventions and cited product decisions. The official rubric, final brief and checker were supplied from Downloads and cross-checked; reference copies are now in docs/assignment/ and the original checker is at root. Write and commit endpoint contracts before committing client code that uses them. No commit is made automatically by the assistant.

## Run the PA3 scaffold

Node `^20.19.0 || >=22.12.0` is required by the selected Vite version.

```sh
cd client
npm ci
npm run dev
```

For the build/preview:

```sh
# from client/
npm run build
npx vite preview --host 127.0.0.1
```

The routed app currently shows a setup page, plus a not-found screen for unknown paths. Standalone Thuý components are implemented in client/src/features/campaign and client/src/features/applicant; the user left auth/mock/router integration to My, so npm run dev does not display these components yet. It uses the user-selected BrowserRouter and plain CSS. Both Vite proxies forward `/api` to localhost:3001, but `mock/server.mjs` is not implemented yet. No C1–C11 feature or sign-in is claimed.

The supplied checker and README are now at root; rubric/final brief are in `docs/assignment/`. `docs/api/` now contains 27 endpoint review drafts for all three members across eight resources; final lifecycle/owner review and live verification remain pending. `mock/README.md` remains workspace instructions, not a server. See [Thuý handoff](docs/handoffs/thuy/README.md) for current work and integration dependencies. My and Tiến now have [My handoff](docs/handoffs/my/README.md) and [Tiến handoff](docs/handoffs/tien/README.md); shared review items are in [CONTRACT-INTEGRATION.md](docs/planning/CONTRACT-INTEGRATION.md). Run the live contract checker only after the finalized contract and a freshly started mock exist.

[Three-member work allocation and handoffs](docs/planning/TEAM-WORK.md) · [Executed scaffold checks](checks/pa3/PA3-SCAFFOLD.md)

## Folder structure

```text
client/                     React source, package-lock and built dist/
mock/                       Mock workspace and data/ (server not implemented)
docs/
  api/                      Partial draft API contract
  assignment/               Official PDFs
  planning/                 Implementation plan and three-member allocation
  handoffs/thuy/            Thuý handoff and example-state ledger
checks/pa3/                 Current PA3 evidence and JSON results
archive/pa2/                Preserved static prototype, docs, checks and screenshots
contract-check.mjs          Original supplied checker
contract-check-README.md    Original checker instructions
```

The required FRONTEND.md, brief.md, AI-LOG.md, SELF_ASSESSMENT_REPORT.md and AGENTS.md remain at root. See [documentation map](docs/README.md).

## Preserved PA2 prototype

Open [archive/pa2/index.html](archive/pa2/index.html) and follow its existing navigation. Its HTML/CSS/JS/assets and historical evidence were moved together without rewriting source or results. The old self-assessment and brief are in [archive/pa2/](archive/pa2/README.md); the historical 90/100 and old archive claims do not apply to PA3.

## PA3 verification and submission

Scaffold build and HTTP/proxy checks passed; PA3 business-flow and rendered-browser checks remain untested. Required checks include the C1–C11 flow, role restrictions, direct routes/reload/Back, four mock modes, contract examples, forms, rendered HTML validation and every route at 360/768/1280 px.

The final archive must include the repository folder and `.git`, retain `client/dist/`, and exclude `node_modules/`. Record actual build and preview results before claiming readiness. The supplied official rubric confirms November 30, 2026, 22:00 Asia/Saigon as the deadline.


## Thuý component handoff

[Component integration guide](docs/handoffs/thuy/COMPONENT-INTEGRATION.md) lists exports, props, callback response/error shapes and My's route/API mapping. [Component evidence](checks/pa3/THUY-COMPONENTS.md) records 7 model tests, 61 isolated browser assertions and screenshots; these are not live API or full-flow passes.
