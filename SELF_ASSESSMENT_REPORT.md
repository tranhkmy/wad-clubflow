# Self-assessment - PA#5 (preliminary review candidate)

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Provisional total: 80 / 100**

Updated December 7, 2026 after the `5ecfaaa` merge and incorporation of Tiến's audit. This revises Thuý's 75-point draft for My's final review. The former PA4 report remains [preserved](archive/pa4/pull-preservation/main-92e698a-SELF_ASSESSMENT_REPORT.md).

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. Rules file and how it changed | 15 | 13 | [Active rules](AGENTS.md) and [14-revision timeline](checks/pa5/rules-timeline.md); CV rules trace to I1/I3 and PA2 navigation wording to I4. |
| 2. Gates that run and can fail | 25 | 20 | [HARNESS §§2–3](HARNESS.md), clean candidate gate logs, 84/84 tests, deliberate local RED/GREEN per gate, and successful [main workflow](https://github.com/tranhkmy/wad-clubflow/actions/runs/47824746906) using the same commands. No visible red Actions run, multi-milestone CI history, or final replay. |
| 3. Self-review | 25 | 23 | [HARNESS §5](HARNESS.md#5-self-review) records four incidents across PA2 and PA4, exact fixes, automated local detection for PA4, and a user report plus browser retest for PA2. The PA3 lead remains unverified. |
| 4. Whole-project AI-LOG | 20 | 16 | [Root log](AI-LOG.md) preserves PA2–PA4 and includes both PA5 work packages. Earlier actual submissions were not independently verified; some entries are explicitly retrospective. |
| 5. Human gates | 10 | 5 | [HARNESS §6](HARNESS.md#6-human-gates) and the [audit](checks/pa5/tien-evidence-packet.md) distinguish authorization, execution, merge accounts and redacted findings. An actual nondelegated task and corresponding log record are still missing. |
| 6. Harness commit history | 5 | 3 | Genuine timeline across milestones; gates and dossier were bundled in `7da6f28`, and some earlier changes also mix scopes. Final archive retaining `.git` is pending. |
| **Total** | **100** | **80** | 13 + 20 + 23 + 16 + 5 + 3. Provisional. |

## What we did not manage

The [visible Actions runs](checks/pa5/actions-post-merge.md) are all green and all from PA5; a genuine `checks/ci-runs.png` capture is still pending and cannot establish earlier milestones. `checks/gates-final.txt` awaits My's independent fresh exact-final replay. Nondelegated-work evidence, the final tag, packaging and submission are pending.

Thuý's local verification used Windows/Node 22/PostgreSQL 17 and browser interception. Ubuntu CI passed for the merged commit. Resource caps and OS-wide network isolation remain unverified. ESLint 9 carries an upstream support warning. The local PA4 ZIP and embedded logs matched preserved snapshots; their submission provenance was not independently checked.

## What we would do differently

Add all gates and push-triggered CI in PA2, retain actual red/green URLs and exact task records when work happens, and record human decisions separately from assistant actions. Plan independent replay before the deadline. Improve the score only when the missing evidence actually exists.

## Assessment evidence and arithmetic

See [HARNESS](HARNESS.md), [Thuý's preparation handoff](checks/pa5/THUY-HANDOFF.md), and [Tiến's audit](checks/pa5/tien-evidence-packet.md). The provisional 80/100 is before any lecturer adjustment and awaits final review.
