# Verification evidence

| Location | Evidence |
| --- | --- |
| [deploy/review.md](deploy/review.md) | Class-demo deployment runbook, smoke checks and hosted verification status |
| [pa6/cleanup-review.md](pa6/cleanup-review.md) | Local source reorganization, preservation checks and verification results |
| [pa6/tien-step6-review.md](pa6/tien-step6-review.md) | Exact-candidate gate, contract and automated fresh-application workflow replay |
| [pa6/daisy-integration-review.md](pa6/daisy-integration-review.md) | Integrated daisyUI candidate gates, contracts and role workflow verification |
| [pa5/](pa5/) | PA5 candidate, independent reviews, gate demonstrations, source/package checks |
| [pa4/](pa4/) | Original backend RED/GREEN, HTTP, browser and integration evidence |
| [PA3 checks](../archive/pa3/checks/) | Historical client/mock verification |
| [PA2 checks](../archive/pa2/checks/) | Historical prototype/layout verification |

Keep each result tied to the source and environment it actually tested. Old passes do not prove the current demo commit. `gates-final.txt` and `ci-runs.png` retain their recorded PA5 scope; a local source run is not an exact-final-tag replay or a new Actions run. See [HARNESS.md](../HARNESS.md) for provenance and unresolved release steps.

Use only your own disposable test database and synthetic PDFs. Tests create and remove their own randomized schemas; seed commands reset demo state and require a verified disposable target.
