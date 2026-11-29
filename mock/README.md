# ClubFlow mock workspace

**Status:** Directory setup only. `server.mjs` is not implemented. No request can be sent here yet.

After the reviewed contract has its separately authorized commit, implement `server.mjs` using Node built-ins only and fixtures in `data/`. Required configuration: PORT (default 3001), MOCK_MODE normal/slow/error/empty, stable tokens, in-memory mutations reset on restart and method/path/status request logs. Use the supplied checker against a freshly started server; do not change contracts silently to match code.

Ownership and acceptance checks: [TEAM-WORK.md](../docs/planning/TEAM-WORK.md).

## Changes

- 2026-11-29: Added workspace instructions and an empty data directory during setup; no server or fixture behavior implemented.

- 2026-11-29: Updated the work-allocation link after moving planning documents; no mock behavior or fixture changes.
