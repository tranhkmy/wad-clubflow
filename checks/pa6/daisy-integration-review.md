# daisyUI integration verification — December 21, 2026

The local merge candidate combines Tiến’s `4e809e7` with My’s `e00dada`. The code and built assets were replayed from isolated staged tree `a6cd0efb00e2913fa905fbf2040ac1b2793bdaa6`, before this documentation was added. Runtime: Node 22.23.5, PostgreSQL 17.12, and Microsoft Edge. The database and PDF fixtures were disposable and synthetic.

| Check | Result |
| --- | --- |
| Locked installs (`npm ci --ignore-scripts` in root, client, and server) | Pass |
| `npm run format:check`, `npm run lint`, `npm run docs:api:check` | Pass |
| `npm test` | 86/86 pass; zero skipped, including My’s two added draft-scheduling tests |
| `npm run build` | Pass; generated `index-7nEzdfIj.css` and `index-CRAQPaxd.js`; existing React Router directive warnings |
| Default canonical contract replay | 118/118 examples across 27 endpoints; isolated fixture per resource |

Browser checks passed for keyboard department disclosure at 390, 768, and 1440 px, automatic opening of a department with a validation error, no write on Preview, and persistence only through the explicit draft action. Applicant checks covered submissions and duplicate redirects, own CV, status and result visibility, recipient-only notices, and filter sizing and keyboard operation.

The fresh-application replay created A04 and A05 in the UI. Executive screening, generation, discard and save, confirmation, assigned interviewer assessments, result decisions, and publication were exercised through the UI; the overlap was injected through the real scheduling API and checked through both UI and API. Both new results were opened from the Applicant notifications screen. The first UI-driven run stopped on a browser harness response-capture race during navigation; the rerun passed after the harness read assignment metadata directly from the API. This was automated verification, not the timed human rehearsal.
