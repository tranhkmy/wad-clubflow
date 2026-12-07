# PA4 transition archive

Recorded December 7, 2026 while preparing PA5 at the user's request.

## What is preserved

[root/](root/) holds byte-preserved copies of the active root documents after pulling origin/main to 92e698a and resolving documentation conflicts. These are working-tree snapshots, including earlier uncommitted edits, not proof of a submitted PA4 build or a clean commit. [The manifest](snapshot-manifest.json) records original paths, SHA256 hashes, sizes, branch, HEAD and starting Git status.

[pull-preservation/](pull-preservation/) contains the exact pre-resolution local and main Git blobs for AI-LOG and self-assessment. Its [manifest](pull-preservation/manifest.json) records provenance/hashes. Main's 94/100 PA4 assessment remains active; the local 96/100 draft is retained for review. Neither is a PA5 score. Both distinct AI-log additions were retained without duplicating the prior milestone bodies. The autostash was not dropped.

## Links and active records

Snapshot contents are intentionally unchanged, including relative links. Resolve those links from the original root path recorded in the manifest, not from root/ in this archive. Current run guides and evidence remain at their original locations:

- [BACKEND](../../BACKEND.md), [FRONTEND](../../FRONTEND.md), [brief](../../brief.md).
- [Active API contracts](../../docs/api/README.md), [PA4 checks](../../checks/pa4/).
- [PA4 handoffs](../../docs/handoffs/pa4/), [planning](../../docs/planning/).
- [Whole-project AI log](../../AI-LOG.md) and [PA5 allocation](../../plan.md).

No active files were moved, and PA2/PA3 archives are unchanged. The sole active AI-log, source/build, contract, tests, checker and evidence must stay available for PA5/PA6. Snapshot copies are not independent new evidence or newly performed historical work.

No local environment files, credentials, uploads, node_modules, temporary files or the excluded personal foundation prompt were copied. Archiving did not authorize gate implementation, commits, a final tag, packaging or submission.
