# My — contract handoff

Prepared at the user's request; not claimed authorship or approval by My.

Assigned steps: C2, C8, C9. Resource drafts: 01-auth.md, 05-schedule.md and shared API index/errors. Read [the API index](../../api/README.md), [all-member integration review](../../planning/CONTRACT-INTEGRATION.md) and [work allocation](../../planning/TEAM-WORK.md).

Review the field/role/error definitions and explicit policies before implementation. Coordinate auth hook/guards, shared API wrapper, lifecycle/time, mock integration and final build. Shared contracts are uncommitted in this task, no mock exists, and no live checker result is claimed. Do not implement in archive/pa2 or bypass shared auth with a local role/token.

After an explicitly authorized contract commit, implement the assigned resource to the contract, verify fresh-mock examples/all modes, then connect client features. Record genuine prompts, Changed/Rejected/checks and update FRONTEND. New folder/resource presence does not mean C1–C11 is finished.


## Thuý modules ready for your integration

The user selected Thuý component-only implementation; auth/mock/router wiring remains yours. See [Thuý component integration](../thuy/COMPONENT-INTEGRATION.md) for ready exports, canonical-response callbacks, error shapes, role guards and state/data requirements. Do not replace them with mock entities or another session system. The production app still has only its setup route until you wire these screens.
