# Self-assessment - PA#5 (release-source review)

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 88 / 100**

Updated December 7, 2026 after independent review on main 80f226e and My’s successful manual committed-source replay. This score assumes completion of the final evidence/tag/ZIP steps using the verified source. The former PA4 report remains [preserved](archive/pa4/pull-preservation/main-92e698a-SELF_ASSESSMENT_REPORT.md).

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. Rules file and how it changed | 15 | 14 | [Active rules](AGENTS.md) and [14-revision timeline](checks/pa5/rules-timeline.md); CV rules trace to I1/I3 and PA2 navigation wording to I4. My confirmed the 14 revisions locally. |
| 2. Gates that run and can fail | 25 | 21 | [Independent replay](checks/pa5/my-gates-replay.txt) and [My’s manual replay](checks/gates-final.txt), 84/84 tests, no skips, actual [Actions capture](checks/ci-runs.png), local RED/GREEN per gate, and six successful PA5 workflows using the same commands. No historical red or multi-milestone Actions run. Exact-tag replay remains a release step. |
| 3. Self-review | 25 | 24 | [HARNESS §5](HARNESS.md#5-self-review) records four incidents across PA2 and PA4, exact fixes, automated local detection for PA4, and a user report plus browser retest for PA2. The PA3 lead remains unverified. |
| 4. Whole-project AI-LOG | 20 | 17 | [Root log](AI-LOG.md) preserves PA2–PA4 and includes both PA5 work packages. My verified the local log history reaches PA2 and grows through PA3–PA5. Earlier actual submissions were not independently verified; some entries are explicitly retrospective. |
| 5. Human gates | 10 | 9 | [HARNESS §6](HARNESS.md#6-human-gates), [audit](checks/pa5/tien-evidence-packet.md) and [My confirmation](checks/pa5/MY-FINAL-REVIEW.md). My retained manual RED/GREEN review and Git commit/push; confirmed first-person on December 7 and corroborated by the six commits. My additionally ran the fresh-copy gates herself and checked tracked environment paths and rule/log history; see [HARNESS](HARNESS.md) and the dated Tool: none entry. Real CV and production decision operators remain unverified. |
| 6. Harness commit history | 5 | 3 | Genuine timeline across milestones; gates and dossier were bundled in `7da6f28`, and some earlier changes also mix scopes. Final archive retaining `.git` is pending. |
| **Total** | **100** | **88** | 14 + 21 + 24 + 17 + 9 + 3. |

## What we did not manage

The [visible Actions runs](checks/pa5/my-actions-replay.json) are all green and all from PA5; the included real screenshot cannot establish earlier milestones or red CI. The final tag, exact-tag replay and package validation remain manual release steps.

Thuý's local verification used Windows/Node 22/PostgreSQL 17. My's independent Linux/Node 24/PostgreSQL 17 replay passed 84 tests and 41 browser checks. Ubuntu CI passed for the merged commit. My’s Mac replay also passed all gates and build, with 84/84 tests and no skips. Resource caps and OS-wide network isolation remain unverified. ESLint 9 carries an upstream support warning. The local PA4 ZIP and embedded logs matched preserved snapshots; their submission provenance was not independently checked.

## What we would do differently

Add all gates and push-triggered CI in PA2, retain actual red/green URLs and exact task records when work happens, and record human decisions separately from assistant actions. Plan independent replay before the deadline. Improve the score only when the missing evidence actually exists.

## Assessment evidence and arithmetic

See [HARNESS](HARNESS.md), [Thuý's preparation handoff](checks/pa5/THUY-HANDOFF.md), and [Tiến's audit](checks/pa5/tien-evidence-packet.md). The 88/100 claim is before any lecturer adjustment and assumes the release steps are completed against the verified source.
