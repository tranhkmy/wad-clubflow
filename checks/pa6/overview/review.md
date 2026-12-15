# Staff Overview verification — December 15, 2026

Source: local uncommitted working tree based on HEAD `01324b62b5b9612060eea6bd90290f10133b531f`, preserving prior work. Node v24.17.0, PostgreSQL, Microsoft Edge/Playwright. No commit, release, tag, remote CI or human acceptance is claimed.

## Scope and behavior

The user requested Overview instead of Home for Executive and Interviewer, with scheduling/interview statistics. Added basic operational counts and queue links from existing authorized reads, within the brief's application/scheduling/assessment flow. No advanced analytics, historical trend storage, new endpoint, seed, migration or database change was introduced.

Executive `/exec` now uses `ExecutiveOverviewPage.jsx` and `useExecutiveOverview.js`. It reads the current campaign and existing applications/schedule/results resources. Application/unique-applicant/review/shortlist counts, valid draft versus confirmed placement counts, unassigned/conflict rows, submitted assessment backlog and saved decisions/publication status remain distinct. A failure in one resource shows its own error/retry without fabricating successful zeros or blocking the other available sections.

Interviewer `/interviewer` is the new default landing page. `InterviewerOverviewPage.jsx` and `useInterviewerOverview.js` use only `/api/interviews/mine` for overview data. They show own assignments, distinct applicants, submitted/missing assessments and a pending queue linking to the existing interview detail page. `/interviews` remains the full assigned list. No global campaign applications/schedule/results endpoint or screening note is requested for this Overview.

For both staff roles, authenticated root `/` redirects to the role Overview and public navigation's Home item becomes Overview. Workspace wordmark/Profile workspace actions use the same landing page. Guest/Applicant public Home remains available, and Applicant's authenticated landing stays `/applications`. Protected/next-destination role checks remain in place.

`components/overview/OverviewStats.jsx` is shared; pure `utils/overview.js` calculations distinguish records from people, and do not infer attendance or completion from the browser clock. Refresh reloads real resources; there is no automatic cross-account cache or simulated data in pages.

## Checks

- `node --test checks/pa6/overview/statistics.test.mjs`: 7/7 pass (`statistics.txt`): missing versus empty data, one applicant/multiple positions, conflict/unassigned/incomplete assignments, draft/confirmed separation, partial unknown coverage, assessment/decision/publication separation, immutable queue ordering.
- Final built Overview browser: 24 checks pass, zero captured runtime exceptions (`browser-review.json`, `browser-review.txt`). It verifies both default landings, role-aware root/public navigation, real seed counters and refresh after screening, persisted genuine same-applicant conflict, confirmation, own assigned feedback, independent second interviewer counts, real saved/published decisions, partial API error/retry, no-campaign state and role/sign-in boundaries.
- Final built workflow regression: 31 checks pass, zero captured runtime exceptions (`workflow-review.json`, `.txt`). The task-local copy expects Overview as the new landing and opens the retained My interviews route for C10. Earlier evidence/scripts were not rewritten, and no original server assertion was changed.
- 8 axe-core 4.10.3 scans report zero WCAG 2 A/AA and 2.1 AA violations for Executive and Interviewer Overview at 1440/768/390/320px. Screenshots of both new views are retained in this directory. This is not complete physical-device or screen-reader certification.
- Formatter, lint, build and docs drift checks pass (`format.txt`, `lint.txt`, `build.txt`, `docs.txt`). Existing React Router module-directive build warnings remain visible.
- 377 protected files are byte-identical to task start (`preservation.json`): original server tests, canonical contracts, mock, archives, checker, PA4 evidence and existing SQL migrations. `git diff -- server/test docs/api mock` is empty.
- `git diff --check`: exit 0 with existing documentation line-ending advisories.
- No backend source changed and the original 84-test suite was not rerun for this frontend-only task; its previous pass is historical, not presented as a new run.

## Isolation and reproduction

Browser checks use the actual retained build through programmatic Vite preview on an ephemeral local port. The helper closes its listener in `finally` and does not start a CLI dev process or change the user's running port 5173. Browser API calls forward to the real Express app created by `createFixture`: randomized isolated schema, synthetic PDFs, cleanup in `finally`. The ordinary seeded demo database is unchanged. Partial schedule 500 and current-campaign 404 are explicitly synthetic intercepted read states, separate from real workflow mutations.

With the HARNESS disposable DB environment and installed Edge/Playwright (set `CLUBFLOW_PLAYWRIGHT` as needed), run from root:

```sh
node --test checks/pa6/overview/statistics.test.mjs
node --env-file=server/.env --env-file-if-exists=server/.env.test checks/pa6/overview/browser-review.cjs
```

The browser review loads the session's ignored local axe file `.tmp/public-design/axe.min.js`; tooling was not added as a runtime dependency. The workflow script accepts `CLUBFLOW_REVIEW_BASE` for an existing built preview, default 4173. This session used an ignored manager script that creates/closes an ephemeral programmatic preview and passes its address to that script.

No current demo database reset, private env change, new dependency, original test edit, commit/amend/push/PR/tag/ZIP/submission or contributor-share claim was made.
