# Self-assessment — PA#3

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 75 / 100**

Assessment baseline: ClubFlow `main` at `5bf5e44` (merged PR #13), November 30, 2026.

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. The whole main flow, in React | 25 | 19 | The team manually walked the preview without a blocking screen. `client/src/app/App.jsx` registers the role screens. The fixture-based schedule, interview and results flow is available. Campaign draft writes and new application submission are incomplete on this baseline. |
| 2. Routing, sign-in and shared state | 10 | 8 | `client/src/features/auth/` and `client/src/app/App.jsx` implement session persistence and protected routes. All four demo accounts signed in. The normal-mode preview audit opened routes directly at three widths. Interview details loaded for their assigned Interviewers after confirmation. |
| 3. Data from the API: loading, errors, empty lists | 10 | 7 | `client/src/shared/api.js` and `client/src/app/FeatureRoutes.jsx` connect screens to the API. Targeted checks on `GET /api/campaigns/current` verified normal, slow, error and empty modes. Screen-by-screen coverage across all modes is incomplete. |
| 4. Forms | 10 | 7 | `checks/pa3/THUY-COMPONENTS.md` records field validation, error handling and form retention in the component harness. The live checker exercised the assessment endpoints. Campaign saves and valid new application submission remain incomplete on this baseline. |
| 5. The contract and the mock | 15 | 10 | `docs/api/` and `mock/server.mjs` document and serve the integrated API. On a fresh mock, `node contract-check.mjs --repo .` passed 73/87 examples. Fourteen examples failed, and the checker also reported that campaign publication lacked an executable example. |
| 6. Responsive, semantic, valid | 5 | 4 | The normal-mode preview audit recorded 63 direct visits at 360, 768 and 1280 px with one `h1` per view and no page-level horizontal overflow. Formal rendered HTML validation and the complete tap-target audit were not verified. |
| 7. The brief and the rules file | 10 | 8 | `brief.md` records implementation requests and integration scope. `AGENTS.md` covers contract-first work, restricted data and verification rules. Prompt detail varies by entry. |
| 8. AI-LOG.md | 10 | 8 | `AI-LOG.md` records tools, requests, changes, rejected approaches and checks. The Thuý component entry documents corrections from harness and code review. Verification detail varies across entries. |
| 9. Commit history | 5 | 4 | Contract setup (`4721057`), Thuý components (`9761bce`), shared integration (PR #12) and Tiến's features (PR #13) appear in Git history. Several commits combine multiple steps. |
| **Total** | **100** | **75** | |

## What we did not manage

The mock starts with a published campaign. Creating and saving a campaign draft, publishing a new campaign and submitting a new application were not complete on this baseline. The successful fixture walkthrough did not exercise those writes. The full checker remained at 73/87, and we did not independently verify every screen under each mock mode or finish formal rendered HTML validation.

## What we would do differently

Agree on a single runnable contract sequence earlier. Test campaign creation and a fresh applicant submission on the shared mock before relying on seeded scheduling data. Record the checker, browser and fixture results against the same commit throughout integration.
