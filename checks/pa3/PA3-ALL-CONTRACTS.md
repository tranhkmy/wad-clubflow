# All-member contract draft checks — November 29, 2026

## Actual deliverable

At the user's explicit request, added My-assigned auth/schedule and Tiến-assigned setup/review/CV/interview/assessment/Executive-results definitions. Expanded shared index/errors and updated Applicant final-read examples. Added My/Tiến handoffs and current integration review. Named owners were not falsely credited as authors or approvals; this work was requested by Thuý.

Existing local checkpoint: f1f9173. The user paused push before this task; no new commit or push was made. Client/mock implementation and dependencies are unchanged.

## Static checks executed

The isolated temporary audit reuses the original checker's parsing functions without main/send/login calls. It parsed 27 indexed endpoints, 8 resource files and 43 request/answer pairs. All indexed endpoints have an example; all parsed requests are indexed; JSON, multipart fields, demo placeholders, error envelopes, Changes and restricted-response private-field checks found no issues. Non-JSON CV example checks status only, as the official tool specifies.

Detailed parser results: all-contracts-static.json. This is not a new offline mode of the official tool and does not claim live API status, role isolation or mock behavior.

Cross-reference results: all-contracts-integration-static.json. Verified shared setup/slot/room/interviewer sample references, actual same-applicant overlap in the conflict example, non-overlapping adjacent A01/A02 assignments and absence of applicant/interviewer identity collision. Original checker and client/mock source unchanged; current Markdown links resolve.

## Known unresolved items

The resource contracts exist, but initial draft/published/startup-application lifecycle, clock progression to closure and completed interviews, published edits and other explicit policy proposals still require the integration review in docs/planning/CONTRACT-INTEGRATION.md. Examples are scenario-labelled; a static coverage result does not establish one executable fresh-mock sequence. The old Thuý-only ledger is retained with a supersession note.

No fictional product-owner post, reset/test-clock endpoint, relaxed C9 prerequisite or passing live result was introduced to hide these issues. Exact owner decisions/citations remain needed where the brief leaves behavior open.

## Not run

Official checker against a live mock; C1–C11/browser/role/form/three-width checks; rendered HTML validator; new build/preview. No runtime source changed and no mock server exists, so earlier scaffold results were not relabelled as new main-flow evidence. Final contract acceptance and feature scores remain unassessed.
