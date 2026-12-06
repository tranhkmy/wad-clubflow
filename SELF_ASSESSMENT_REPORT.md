# Self-assessment — PA#4

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 0 / 100**

Preparation baseline: `5b47257` plus the December 6, 2026 repository cleanup. This is an unscored working template: zero means no PA4 marks assessed yet, not a final submission claim. Foundation implementation now has scoped runtime evidence; this is still not a final PA4 score. Assess each row against genuine evidence before submission.

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. The contract, served | 15 | 0 | Not assessed. Login implemented, live auth 3/3; 26 domain endpoints remain. See checks/pa4/FOUNDATION-ACCEPTANCE.md. |
| 2. The rules R1–R8 | 15 | 0 | Not assessed. Requires direct HTTP checks and tests of all eight rules. |
| 3. The whole flow on the real API | 10 | 0 | Not assessed. Retained client/dist/ has not been checked against Express. |
| 4. Structure, database and seed | 5 | 0 | Not assessed. PostgreSQL schema/seed and clean install verified for foundation; full submission rehearsal pending. |
| 5. Sign-in, JWT and roles | 10 | 0 | Not assessed. Five-account login/JWT/helper checks pass; per-resource access and client integration pending. |
| 6. The five security flaws S1–S5 | 15 | 0 | Not assessed. Requires attack and authorized-success requests plus code/history review. |
| 7. Tests | 10 | 0 | Not assessed. 25 original foundation tests pass. Setup/404 failures are not meaningful security RED; genuine test-only checkpoints preserved. |
| 8. The brief and the rules file | 5 | 0 | Not assessed. Foundation rules/run guide/handoff updated; submission brief/log completeness needs separate review. |
| 9. AI-LOG.md | 10 | 0 | Not assessed. Existing PA4 entries retained and cleanup recorded; prior entries archived by explicit user instruction, differing from the rubric. |
| 10. Commit history | 5 | 0 | Not assessed. Four authorized test-only checkpoints exist; preparation/implementation publication is authorized. Consult actual Git history; no final score assessed. |
| **Total** | **100** | **0** | Working template, not a final score. |

## What we did not manage

The 26 non-login endpoints, production uploads/CV privacy, full R1–R8 and per-resource S1/S4/S5, C1–C11 integration and rebuilt client/dist remain unfinished. Foundation tests, clean-copy install, seed/PDF, JWT/helper and live auth checks are recorded in checks/pa4/FOUNDATION-ACCEPTANCE.md. Node 22 Windows passed; Linux slim/resource/network-cap rehearsal and full submission packaging remain pending. BACKEND.md has nine sections with explicit not-done rows; no full PA4 completion or final score is claimed.

## What we would do differently

Before each rule's implementation, write and run a meaningful failing HTTP test, record the actual failure, and commit only with explicit authorization. Keep resource ownership clear, preserve the agreed contract/seed and original assertions, and collect fresh-seed and restart evidence throughout integration.
