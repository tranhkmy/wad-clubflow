# Self-assessment — PA#4

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 0 / 100**

December 7 integration review: this remains an unscored working template. Zero means no final marks assessed, not a submission score. Current implementation/evidence is recorded below; Linux/resource-cap and submission preparation limits remain explicit. See checks/pa4/THUY-MERGED-ACCEPTANCE.md.

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. The contract, served | 15 | 0 | Not assessed. All 27 routes present; independently seeded default checker 118/118; strict JSON resources also checked, with PDF/auth limitations documented. |
| 2. The rules R1–R8 | 15 | 0 | Not assessed. HTTP tests cover R1-R8; original teammate assertions preserved; real API confirmation/publication integration added. |
| 3. The whole flow on the real API | 10 | 0 | Not assessed. Rebuilt client/dist; Chromium C1-C11 walkthrough, private CV and restart/session checks passed (30/30 harness checks). |
| 4. Structure, database and seed | 5 | 0 | Not assessed. PostgreSQL 17; repeatable schema/seed; clean offline installation and 78/78 Node22 tests in about 141 seconds. Linux/caps pending. |
| 5. Sign-in, JWT and roles | 10 | 0 | Not assessed. Five demo logins, signature/algorithm/expiry/role tests and rejected browser-session handling verified. |
| 6. The five security flaws S1–S5 | 15 | 0 | Not assessed. S1-S5 code/HTTP checks, valid controls, upload rollback/concurrency/disconnect tests and pattern-based secret/history review. |
| 7. Tests | 10 | 0 | Not assessed. 78 unchanged/original-plus-added assertions pass with no skip/only/todo. Genuine integration REDs retained; missing-route RED limitations disclosed. |
| 8. The brief and the rules file | 5 | 0 | Not assessed. Current rules, polished English request restatements, nine-section BACKEND and integrated handoff/evidence updated. |
| 9. AI-LOG.md | 10 | 0 | Not assessed. New domain/integration work recorded; earlier setup/foundation exclusion and PA4-only archive deviation remain explicit. |
| 10. Commit history | 5 | 0 | Not assessed. Real test checkpoints precede implementation; My/Tien history preserved by merge dc26771. Consult Git history for final local integration commits; no remote push. |
| **Total** | **100** | **0** | Working template, not a final score. |

## What we did not manage

Linux node:22-slim and enforced CPU/RAM/process caps, server-wide network isolation and separate non-reset migration upgrade tooling were not reproduced/supplied. Packaging/P16, submission, PA5 and remote publication are outside this request. The strict checker treats a bodyless PDF example as a value mismatch even when the actual protected PDF correctly returns 200 and valid bytes; default 04 and byte-level HTTP tests pass. Notification wording still lacks product-owner confirmation. The root log intentionally excludes earlier setup chat and archives earlier assignments, so complete rubric log compliance is not claimed. All earlier failed verification attempts are retained and explained in the integration report.

## What we would do differently

Before each rule's implementation, write and run a meaningful failing HTTP test, record the actual failure, and commit only with explicit authorization. Keep resource ownership clear, preserve the agreed contract/seed and original assertions, and collect fresh-seed and restart evidence throughout integration.
