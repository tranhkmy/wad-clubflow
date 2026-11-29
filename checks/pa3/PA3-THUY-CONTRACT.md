# Thuý contract review — November 29, 2026 (Asia/Saigon)

## Work and scope

User: identified themself as Thuý, requested their contract-first work, and accepted the proposed four demo accounts/error envelope for group review. Actual prompts are in brief.md. Wrote eight draft endpoints in 02-campaigns, 04-applications and 08-notifications, plus the partial API index, handoff and explicit state ledger. Updated FRONTEND's draft account table and current documentation. No mock/client feature implementation or Git commit was made.

## Actual static checks

Used a local temporary copy of the official checker's parser functions without its main invocation; it parsed files/examples/index/demo accounts and JSON, but did not call send, login or any API. The original supplied tool is unchanged. This is a custom static audit, not a new official checker mode.

- Parsed 8 endpoint definitions and 14 request/answer pairs; all indexed endpoints have a parsed example and no parsed example targets an unindexed endpoint.
- Parsed response JSON, HTTP and multipart curl fields; referenced token names resolve to the draft demo table.
- Error envelopes and applicant response screening states/limits/private-field exclusions checked statically. This does not establish server privacy or authorization.
- Changes sections present. Single shell continuation backslashes verified. Result: checks/pa3-thuy-contract-static.json, issues: [].

### Tooling failures and corrections

The initial generator command exceeded the Windows command-line length limit and did not execute. Split the temporary generator into shorter commands; corrected missing newlines between appended script sections after Python reported a syntax error. No partial contract from a failed script execution was claimed.

The custom escape-check condition initially flagged correct single curl continuation backslashes. Inspected actual trailing-character counts, changed the predicate to explicitly detect two backslash characters and reran; no issues remained. These are generation/check-tool failures, not application bugs or evidence of a browser flow.

## Contract-design findings (not runtime tests)

Published startup A01/A02 records and the draft creation/save scenarios are not yet a coherent one-mock lifecycle. The closed-submit scenario must avoid colliding with a duplicate A03, and duplicate/validation/closed precedence is not settled. Auth/login, slots/CV/private review, confirmation and Executive publication are other owners' missing resources. Documented in docs/THUY-EXAMPLE-LEDGER.md; no reset API, fictional product-owner answer or weakened C9 was introduced to conceal them.

## Preservation checks

- PASS: Eight indexed endpoints and fourteen parsed example pairs.
- PASS: Official checker unchanged.
- PASS: PA2 source and current rules unchanged.
- PASS: Mock server still absent; no fake live verification.
- PASS: PA2 archives match committed originals.
- PASS: Relative links resolve.
- PASS: Current HEAD unchanged; no invented commit.

## Not run

Official contract-check against a live mock, npm/build/browser/C1–C11/responsive/W3C checks for these features. Client source did not change, so the earlier scaffold build was not repeated as evidence of new feature behavior. These drafts are not final contract acceptance, UI completion or criterion-5 PASS. Claims and feature scores remain unassessed.
