# Assessment remediation acceptance

December 7, 2026. Current implementation: 77d9988. The user first requested an uncommitted preparation, then explicitly approved the checkpoint and repair commits. No new push, PR, packaging/P16 or PA5 action is included. [Current self-assessment](../../SELF_ASSESSMENT_REPORT.md): 93/100 with seven remaining documentation/history points unclaimed.

## Genuine checkpoints and implementation

- 7539e47: corrected contract 04 and tests before implementation; [RED](thuy-remediation-red.txt), 13 PASS/5 FAIL. Two NUL cases returned 500; three genuine PDFs were incorrectly rejected by extension/MIME. Existing success controls worked.
- bb9e09b: [resource-ID RED](thuy-nul-ids-red.txt), authenticated campaign/resource reads worked but NUL IDs returned 500. Test committed before its guard; [GREEN](thuy-nul-ids-green.txt).
- 77d9988: shared JSON NUL guard with nested field errors; authenticated malformed-ID rejection preserving absent/invalid-token 401; byte-based PDF acceptance; safe display metadata; client header-byte validation and rebuilt dist.

The user requested fixes for the rubric's actual deductions. Official S5 requires accepting a real PDF named ../../index.js under a generated key, irrespective of extension/declared MIME. The contract Changes entry and explicit correction record explain replacing only the prior three incorrect refusal variants. Stronger acceptance tests verify exact saved/served bytes, generated private key, authorization and unchanged prior records. HTML/empty/size-boundary/oversize, rollback/disconnect/concurrency assertions and the frozen normal-file JSON oracle remain intact. All inherited teammate tests remain unchanged.

## Commands and actual results

| Verification | Result |
|---|---|
| Targeted NUL/submission tests | [18/18 PASS](thuy-remediation-green.txt), exit 0 |
| Resource-ID guard | [1/1 PASS](thuy-nul-ids-green.txt), exit 0, after real RED |
| Clean npm ci --offline --ignore-scripts | [Exit 0](thuy-remediation-clean-install.txt) |
| Final source-matched clean Node22 test run | [84/84 PASS](thuy-remediation-clean-tests.txt), 109.1 seconds, no skips/only/todo |
| Prior clean iteration | [83/83 PASS](thuy-remediation-clean-tests-83-first.txt); superseded by 84-case replay after additional ID guard |
| Independent assessment probes | [400 for NUL JSON, 201 for traversal-name PDF, private 200 with matching PDF bytes, stable duplicate 409](thuy-self-assessment-probes-fixed.json) |
| Static contract structure | [PASS, 27 endpoints/118 pairs](thuy-remediation-static-contract.json); documentation only |
| Original live checker, independent seed/listener per file | [All 118 examples PASS](thuy-fixed-contract-summary.json); default 01/04, strict-values 02/03/05/06/07/08 |
| Client build | [Exit 0](thuy-fixed-client-build.txt), existing React Router directive warnings retained |
| Built-client full walk | [41/41 PASS](thuy-fixed-browser.json), no runtime exceptions |
| Missing-secret startup | [Child exit 1/clear error; check exit 0](thuy-fixed-missing-secret.txt) |
| History/source secret audit | [No real secret/private-env path finding](thuy-fixed-secret-audit.json); two existing test-variable assignment candidates reviewed |

From server/ for targeted tests:

```sh
node --env-file-if-exists=.env --env-file-if-exists=.env.test --test --test-concurrency=1 test/nul-validation.test.mjs test/applications.test.mjs
```

Clean-copy command references original ignored env files rather than copying secrets:

```sh
npm ci --offline --ignore-scripts
node --env-file=../../server/.env --env-file=../../server/.env.test --test --test-concurrency=1
```

From root, on a separate disposable demo database:

```sh
node --env-file-if-exists=server/.env checks/pa4/run-fixed-contracts.mjs
node --env-file-if-exists=server/.env checks/pa4/run-fixed-browser.mjs
```

Checker files each start from explicit seed and a new production listener; prerequisites are API requests in that file. The supplied checker stays unmodified. It documents a bodyless PDF example; strict 04's byte-body mismatch remains a disclosed checker-mode limitation, not a reason to return an empty CV. Token notes are redacted, including truncated JWT text.

The browser uses built dist/preview/API proxy, real data and external-origin interception. It refuses HTML named .pdf before POST, accepts a real PDF named index.js, opens it through Tien's authorized reader, and covers C1-C11 plus real Unassigned/conflict/refused-confirmation displays and recovery. Restart preserves publication/application state; a changed signing key invalidates the old browser session. Screenshots/fixed-* contain the actual viewport states. The same bytes with different MIME/name are also checked through direct HTTP tests.

## Preservation and limitations

All server runtime/DB/test/helper files matched the final passing clean copy after newline normalization. No changes to the seed, frozen test oracle or supplied checker. No unlogged assertion relaxation or manufactured checkpoint: approved contract correction is isolated at 7539e47, additional ID regression at bb9e09b, implementation at 77d9988. PowerShell redirected text was converted from UTF-16 to UTF-8 without changing result lines. Existing raw-request deletions and prior brief removal remain honored; no missing record or history was fabricated.

BACKEND now uses the official S2 secret/startup and S3 CORS definitions, exact test names and repeatable commands. Source/score/handoff documents reference these verified corrections while preserving older results as history. Earlier 84/81 assessments refer to older or RED states; current claims do not erase them.

WSL discovery confirmed an Ubuntu installation but no inspected Linux Node/Docker/psql and no TCP path to the existing PostgreSQL on localhost/default gateway. No system/firewall/DB policy was changed. Linux slim, hard resource limits and OS-level network isolation remain unverified; only browser request blocking is reproduced. Source/history prompt gaps remain real and account for the remaining deductions. No final lecturer score or submission is claimed.
