# Self-assessment — PA3 (draft)

**Status:** Repository preparation only, reviewed November 29, 2026 (Asia/Saigon). Scaffold and standalone Thuý components build; isolated component browser checks pass. Auth/API/router integration and full PA3 flow checks remain pending.

| Team member | Student ID |
|---|---|
| Trần Hoàng Khánh My | 24127086 |
| Nguyễn Trần Phương Thuý | 24127248 |
| Nguyễn Hoàng Tiến | 24127308 |

**Total we claim:** Not assessed. No PA3 score is claimed.

The PA2 report and its 90/100 claim are preserved unchanged in [archive/pa2/SELF_ASSESSMENT_REPORT.md](archive/pa2/SELF_ASSESSMENT_REPORT.md). PA2 source, tests and submission claims do not establish PA3 completion.

## Criterion-by-criterion assessment

The following criterion names and maximum marks were verified against the user-supplied PA3 rubric on November 29, 2026. Maximum marks total 100; claimed marks remain unassessed until implementation and verification provide evidence.

| # | Criterion | Maximum | Claimed | Current evidence and gaps |
|---|---|---|---|---|
| 1 | The whole main flow, in React | 25 | Not assessed | Thuý screen components implemented/tested in isolation; not registered or API-connected. No full C1–C11 verification. |
| 2 | Routing, sign-in and shared state | 10 | Not assessed | BrowserRouter scaffold exists; auth context/guards and rendered navigation checks are not implemented/verified. |
| 3 | Data from the API: loading, errors, empty lists | 10 | Not assessed | No PA3 API client or mock. |
| 4 | Forms | 10 | Not assessed | Campaign/application component validation, field errors/input retention and pending guards tested with synthetic callbacks; live API form behavior unverified. |
| 5 | The contract and the mock | 15 | Not assessed | 27 all-member endpoint drafts/8 resources/43 parsed examples; lifecycle/policy acceptance incomplete. No mock server or live checker run; static checks do not claim rubric completion. |
| 6 | Responsive, semantic, valid | 5 | Not assessed | Six Thuý component screens checked at 360/768/1280 in isolated harness; actual routed screens/W3C validation remain untested. |
| 7 | The brief and the rules file | 10 | Not assessed | `AGENTS.md` covers PA3; actual setup prompt recorded in `brief.md`; implementation prompts remain future work. |
| 8 | AI-LOG.md | 10 | Not assessed | PA2 history retained; PA3 setup entry in `AI-LOG.md`; no PA3 runtime checks claimed. |
| 9 | Commit history | 5 | Not assessed | Setup and all-member contract checkpoint 4721057 is published. Thuý component changes are uncommitted; no reconstructed checkpoint or live-feature completion claimed. |
| **Total** | | **100** | **Not assessed** | Complete implementation and collect evidence before assigning a total. |

## What is not done

Business-feature React application, executable contracts/mock, account/shared-schema/product decisions, browser/main-flow verification and final archive. A scaffold build and original checker are present; checks/pa3/PA3-SCAFFOLD.md records their limited verification scope. See [FRONTEND.md](FRONTEND.md) and [checks/pa3/PA3-SETUP-REVIEW.md](checks/pa3/PA3-SETUP-REVIEW.md).

## Submission checks still required

- [x] Confirm all nine official criterion names and maximum marks against the supplied rubric (25/10/10/10/15/5/10/10/5).
- [ ] Assign evidence-backed marks and verify the total.
- [ ] Complete C1–C11, route, role, mock-mode, form, responsive and rendered HTML checks.
- [ ] Build and verify `client/dist/` through Vite preview with the API proxy.
- [ ] Inspect the actual archive for `.git`, `client/dist/` and absence of `node_modules/`.
- [ ] Confirm the final archive name and submission against official instructions.
