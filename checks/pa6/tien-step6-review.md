# PA6 candidate replay — December 20, 2026

Candidate: `4e809e7545c30cff9f904e9557c3db46f224db11` (`feat/tien-pa6`). Tested from an isolated Git archive on Windows with Node 22.23.5, PostgreSQL 17.12, locked packages installed with `npm ci --ignore-scripts`, and synthetic data. The browser used the rebuilt client and real Express API. No remote CI result, final-tag replay or human rehearsal is claimed.

| Check | Observed result |
| --- | --- |
| `npm run format:check` | Pass |
| `npm run lint` | Pass |
| `npm test` | 84 pass, 0 fail, 0 skipped; runner reported 88,993 ms |
| `npm run build` | Pass; same JS/CSS bundle names as the candidate; existing React Router directive warnings |
| `npm run docs:api:check` | Pass; all nine canonical sources match |
| `node checks/pa6/api-docs/replay.mjs` | 118/118 examples across 27 endpoints in default checker mode; fresh fixture schema per resource |
| Browser and real API | Fresh A04/A05 workflow and separate Applicant/layout regression both passed |

The full test log was retained in local scratch, and the existing replay script wrote its new outputs in the archive copy. Historical evidence in the working checkout was not overwritten. Contract, test, mock, and checker files match the pre-work baseline `ee0ecc2`.

## Automated main-flow timing

In a fresh fixture, Student B created **A04 and A05** for Content and Communications through the UI. The run shortlisted those two records, generated a draft, used the API to place both interviews in one slot, and observed that the UI disabled confirmation and the API refused it. It then resolved the conflict and confirmed through the UI. The assigned interviewers used their own API sessions to submit assessments; Executive decisions were recorded and published through the API. Student B opened both notices and saw the separate Pass and Fail decisions. The automated segment took **8.63 seconds** from before Executive sign-in to result checks, excluding server/browser startup. Several actions were driven directly by API; this is not a measurement of the team's demo time.

The separate browser regression checked preview without save, explicit persistence and publication, closure with retained form data, own CV access, visibility before and after publication, recipient isolation, and Applicant layout and filtering. Pagination reset and retry/empty views used controlled responses in that run.

## Suggested oral example

Use the Campaign Preview fix in `d9795af`: [request](../../brief.md), [Changed/Rejected record](../../AI-LOG.md), [form](../../client/src/components/campaign/CampaignEditorForm.jsx) and [hook](../../client/src/pages/campaign/useCampaignEditorForm.js). The earlier check observed an unintended PUT; the candidate replay confirmed no write on Preview, old data on reload, and persistence after explicit Save. The earlier RED exposed pre-existing behavior; do not use it as a W2.2 assistant-caused incident. Verify any claim about a pre-handoff checkpoint or human code review against the actual record.

## Human rehearsal still to run

Use the agreed demo commit with a disposable seed. Start the DB, API, and client before timing. Use separate signed-in role windows; Student B can create Content and Communications without altering the standard seed. Reject unrelated seeded submissions as needed before confirmation. Run all main-flow actions through the UI, including the overlap and resolution, and record stage times against the five-minute slot. The demonstrated commit's run should be the one referenced in the self-assessment.
