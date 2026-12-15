# ClubFlow - remaining team tasks

Updated December 15, 2026. This is a proposed remaining-work split, not a contribution-share or completion claim. It replaces the earlier broad feature assignment for planning purposes; historical ownership stays in plan.md and HARNESS.md.

## Already implemented - do not assign as new builds

The current local workspace contains F1-F11: published campaign, sign-in/roles, campaign editing/publication, interview setup, PDF submission, own applications, review, draft scheduling/conflicts, confirmation/locks, assigned interviews/assessments, results and own notifications. Public pages, staff Overview, shared components, migrations/seed and the generated API/architecture entry also exist.

Latest recorded checks: original backend tests 84/84 and default contract examples 118/118 across 27 endpoints. These are assistant-operated local results, not human acceptance or proof that PA6 submission/rehearsal is complete. See [API review](../../checks/pa6/api-docs/review.md) and [Overview/browser evidence](../../checks/pa6/overview/review.md).

## Remaining phases

| Phase | Thuy | Tien | My |
| --- | --- | --- | --- |
| 1. Human review and understanding | Check Applicant submission/own records/notifications; explain auth, schema and campaign flow | Check setup, private CV/review, assigned assessment and result rules | Check navigation/role guards, scheduling/conflicts/confirmation and Overview |
| 2. PA6 rehearsal and actual fixes | Operate Applicant; submit two example applications during the rehearsal; check reload/own results | Operate Interviewer; check assigned CV/assessment; support review/result steps | Operate Executive; take the flow from campaign/setup through review, conflicts, confirmation and publication |
| 3. Demo materials and oral preparation | Prepare backend/DB/auth architecture content and reconcile evidence references | Prepare one real workflow-history example and limitations; rehearse backend/security explanations | Prepare frontend/role-navigation content and capture the rehearsed main flow; coordinate slides/video assembly |

Only create a coding task when a concrete gap or reproducible bug is found. Record expected behavior, steps, owner, fix and meaningful verification; do not rebuild working modules or repeat green checks without a reason. Members should also understand teammates' code for the oral.

For phase 2, use separate signed-in role windows and an owned disposable demo environment. The preserved PA4 seed already contains studentA's Content/Communications applications: choose a verified demo fixture/account strategy that permits both submissions live. Do not reset shared data, edit DB rows during the demo or silently change the required PA4 seed. The full PA6 timed rehearsal is not yet established by the earlier automated browser checks.

Deliverables not found in the active repository during this review: English slides, the final main-flow recording (at most four minutes), and the filled/exported lecturer SELF_ASSESSMENT_REPORT.pdf template. Existing PA5 reports do not replace that template. External materials may exist and should be checked with the team before duplicating work. Template and examiner/team list remain unavailable in the recorded requirements guide.

Commit/push/final-tag/package/submission are operator decisions pending explicit authorization. This plan does not perform or approve them. Pending D8 wording remains a real unresolved requirement clarification.

Reference: [API + architecture](../api-architecture.md), [screen map](PA6-SCREEN-MODULES.md), [PA6 requirements](../assignment/PA6-REQUIREMENTS.md).
