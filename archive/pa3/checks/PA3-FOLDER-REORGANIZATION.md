# PA3 folder reorganization — November 29, 2026

## Requested change

User asked to organize folders for PA3. Moved historical prototype/evidence into archive/pa2; grouped planning under docs/planning, Thuý handoff/state ledger under docs/handoffs/thuy, and current evidence under checks/pa3. Required root submission documents, checker commands, client source/dist, docs/api and mock/data remain in their expected locations.

## Preservation and checks

- 90 files relocated, including 81 historical PA2 files. Pre-move SHA256 values are in folder-move-manifest.json; all 81 archived files retained exact bytes after relocation.
- Original PA2 README and AI-LOG snapshots were copied from the existing HEAD blob for archive context, not reconstructed from memory. Root AI-LOG still retains its PA2 entries.
- HTML navigation/local resources resolve in the archive. Existing relative paths work because HTML/CSS/JS/assets moved together. No historical test output, image or source content was rewritten.
- Current Markdown links updated. A link scan initially found the not-yet-written reorganization report; wrote this report and repeated the scan. Final results: folder-reorganization-results.json.
- API resource Changes entries record link-only updates; no endpoint, request/response example, permission or schema changed. Mock README change is documentation only.
- Checker remains at root, unchanged byte-for-byte; client/dist is not ignored and node_modules remains ignored. No commit was created.

## Scope limits

Folder checks are not PA3 browser/main-flow or live-contract verification. Client code is unchanged; a post-move production build verifies that the documented client directory still builds. Full C1–C11, mock, browser/role/viewport and W3C checks remain pending as previously documented.

## Final executed results

All nine preservation/location/link checks passed. Static contract recheck parsed 8 endpoints and 14 example pairs with no issues. Post-move npm run build from client succeeded and retained dist; the pre-existing React Router use-client directive warnings remain. git diff --check passed. No browser or live API tests were run for this reorganization.
