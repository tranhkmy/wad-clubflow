# Self-assessment - PA#5 (current dossier claim)

Submitted by: 24127086 — Trần Hoàng Khánh My  
Submitted by: 24127248 — Nguyễn Trần Phương Thuý  
Submitted by: 24127308 — Nguyễn Hoàng Tiến

**Total we claim: 91 / 100**

Reassessed December 7, 2026 at the user's request after the merged source 01324b6 and current local dossier/setup corrections. This is a reasoned team claim prepared by Codex, not a lecturer grade or new teammate approval. The current corrections are uncommitted. The former 88-point claim is retained in Git at 01324b6; this increase is tied to the specific review evidence below. No PA4 total is transferred.

| Criterion | Max | We claim | Evidence |
|---|---:|---:|---|
| 1. Rules file and how it changed | 15 | 15 | [Active rules](AGENTS.md) now state current audit/review status, stack, actual commands, ownership and product never rules in about 500 words. [Timeline](checks/pa5/rules-timeline.md) and [all 14 exact committed revisions](checks/pa5/score91-rules-history.json) distinguish the uncommitted correction. Two current CV lines trace to I1/I3; the historical navigation rule traces to PA2 I4. Old pending-audit/review wording removed. Fresh Windows checkout pitfall is fixed by scoped LF attributes and documented clone setup. |
| 2. Gates that run and can fail | 25 | 21 | [New fresh detached-source replay](checks/pa5/score91-source-replay.txt) and [summary](checks/pa5/score91-source-replay.json): all three offline installs, formatter, lint, 84/84 tests and build exit 0, clean after build. [Actual default-Windows RED](checks/pa5/score91-default-windows-red.txt) and [proposed LF-fix check](checks/pa5/score91-line-ending-review.txt) preserve the real failure. Three original per-gate local RED/GREEN demos and push/PR CI parity remain. Actual earlier CI screenshot/inventories are retained; no red or multi-milestone CI exists in the reviewed history. Exact-final-tag replay is still pending; this stays in the 15-21 band. |
| 3. Self-review | 25 | 25 | [Four complete incident audits](checks/pa5/score91-incident-review.md), [exact commit/test/artifact checks](checks/pa5/score91-incident-review.json) and HARNESS section 5 identify assistant output, detector/control, real fix, rule response and log provenance across PA2 and PA4, including automated local failures. Exact CTA parent/fix and same-commit rule verified. Authorized S5 assertion correction is separated from the implementation and all checkpoint tests remain unchanged. The new uncommitted Windows finding and unverified PA3 lead are not used to invent another historical fix. |
| 4. Whole-project AI-LOG | 20 | 17 | [Root log](AI-LOG.md) retains PA2-PA5 and adds a dated correction for the actual current task. Existing entries are preserved verbatim relative to this task's starting tree. History and prior local archive comparisons remain; actual earlier submitted ZIPs/receipts are unavailable and some records are retrospective. No point is added merely for rewriting descriptions. |
| 5. Human gates | 10 | 10 | [HARNESS section 6](HARNESS.md#6-human-gates) now separates authorization, actual execution, rationale and repository evidence for every relevant operation. My's existing first-person confirmation, Tool: none entries, six PA4 commits and manual PA5 replay establish real retained acceptance/publication work. Current [redacted audit](checks/pa5/score91-secret-review.json) reviewed reachable history/current nonignored files; only test/CI fixtures were confirmed, no real-service credential. server/.env.example lists all five names without values; runnable defaults are separate. Synthetic assistant actions are not called human-only work; no real CV or production operator is invented. This does not claim future package inspection or submission. |
| 6. Harness commit history | 5 | 3 | Genuine rules/log/test history spans milestones. Gates and dossier remain bundled in 7da6f28; current edits are uncommitted, with no retrospective split/backdate. Existing .git is intact; inclusion in a final ZIP remains to be verified. |
| **Total** | **100** | **91** | 15 + 21 + 25 + 17 + 10 + 3. |

## What we did not manage

The visible historical Actions runs are PA5-only and green. A local failure demonstration or the new Windows checkout RED cannot create earlier red CI or multi-milestone runs. The final tag, exact-tag replay, final ZIP security/content inspection and submission remain outstanding and are not authorized by the current request. checks/gates-final.txt remains My's recorded committed-source replay at 3fd097a, not an exact-final-tag result.

The new 01324b6 replay uses a fresh clone with persisted core.autocrlf=false because default Windows conversion genuinely failed Prettier. The proposed .gitattributes fix was independently exercised through a disposable clone's local attribute override before checkout refresh; it is not yet committed. This distinction is recorded, not hidden. Runtime/gate code and original assertions are unchanged by the current task.

The credential scan covers known patterns in reachable Git and nonignored files, not ignored local environment/uploads, future ZIPs or every possible secret format. No complete earlier-submission comparison is available. Resource caps and OS-wide network isolation remain unverified; ESLint9 support warning remains disclosed. These limits are retained rather than converted into unsupported passes.

## What we would do differently

Set up scoped line-ending rules, formatter, lint, real HTTP tests and disposable-database CI at the first milestone. Keep exact task records, actual red/green URLs and human decisions alongside the work. Verify the documented fresh-checkout path on both Windows and Linux, then preserve independent exact-source replay before release.

## Assessment evidence and arithmetic

The previous 88-point claim was 14 + 21 + 24 + 17 + 9 + 3. The current claim adds one Rules point for corrected concise/current/checkout instructions, one Self-review point for exact complete incident verification, and one Human-gates point for resolved actor/rationale separation, current redacted review and value-free configuration template. AI-log/history deductions and the CI band ceiling stay unchanged.

[Current review record](checks/pa5/score91-review.json) records checks, changed scopes and remaining release boundaries. A 91-point claim is not a guaranteed awarded score. Do not use this report to claim tagging, packaging or submission happened; complete those separately against the actual approved final source before handing in.


Packaging update - December 7, 2026: the subsequent user ZIP request authorized creation and verification of a working-tree package. Its actual extracted installs/gates/84 tests/build pass; current output and sanitized Git-copy checks are recorded in checks/pa5/package-review.json. This supersedes the earlier pending ZIP-inspection status for this snapshot only. The corrections remain uncommitted; tag final, exact-tag replay and submission remain outstanding. The score stays 91 and is not a guarantee of release readiness or an awarded mark.
