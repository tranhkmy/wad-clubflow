# CV storage integration

December 7 update: Tien's existing protected reader is integrated with Thuy's submission writer. Actual code is in server/src/features/applications/{multipart,repository,router}.mjs and features/application-review/cv-file.mjs. New generated keys are clubflow/cv/<UUID>.pdf, relative to UPLOAD_DIR; legacy seed/... keys remain relative to UPLOAD_DIR/clubflow. Both open after existing role/owner authorization. The compatibility correction has real HTTP RED/GREEN coverage in thuy-integration.test.mjs. No protected reader or publication writer was duplicated.

[Current backend guide](../../../BACKEND.md) and [acceptance](../../../checks/pa4/THUY-MERGED-ACCEPTANCE.md) supersede the unimplemented proposal below. Its proposed helper signatures were not adopted as an API contract, and no teammate sign-off is invented.

## Earlier coordination proposal


Prepared by Thu?'s assistant on December 7, 2026 during P08 review. Not implemented or approved by Tien. This document records the boundary so Tien can review it locally; no message has been sent on anyone's behalf.

## Existing persisted contract

Migration 001 cvs: id, application_id, file_name, mime_type (application/pdf), size_bytes (1..5,242,880), storage_key. A04 uses cv-A04. Applicant DTO exposes only id/fileName/mimeType/sizeBytes; storage_key and disk paths never occur in HTTP output. All normal paths resolve under config.uploadDir from the sole environment module; no extra env variable or public static upload mount.

## Proposed implementation boundary

Thu? implements bounded multipart ingestion and a shared private storage module; Tien owns the protected GET /api/applications/:applicationId/cv handler and its role/assignment authorization. Parser candidate is approved busboy 1.6.0. The storage module will generate opaque keys, validate containment and reject unsafe paths/symlinks; original filenames remain display metadata only. The module must support reading seed keys such as clubflow/seed/A01.pdf alongside newly generated upload keys.

Proposed operations (signatures to settle with implementation): stage a validated PDF with bytes/name/MIME metadata; persist it under a generated clubflow CV key; discard pending bytes on validation, duplicate, transaction or request-abort failure; open an existing stored key after Tien's handler has independently authorized the application. Never construct a key from filename/application request fields or trust a caller-provided disk path. A cleanup operation must be safe only for the current request's newly generated key and never delete an existing committed CV on duplicate/retry.

Write transaction allocates application/cv IDs, contact/motivation/slot rows and private CV metadata atomically. Move/persist file before DB commit with compensation on rollback; never delete a committed accepted file merely because the response disconnects afterwards. Bounded ingestion may retain one <=5 MB buffer before durable write; no partial public files. Rejected uploads leave no metadata, file or allocated ID state. Concurrent duplicates rely on serialized campaign/owner-position checks plus the existing unique constraint, not a frontend guard.

Tien's reader uses stored metadata and a safe open operation, sets application/pdf, and enforces Executive / owning Applicant / assigned Interviewer rules in backend code. This proposal neither supplies that endpoint nor records its tests as passed. Coordinate shared campaign-row locks with My's generation/confirmation writer; the absent writer is a genuine integration dependency.

## Review still needed

Tien should review the storage helper's actual signatures and authorization integration once P08 has passed its test gate. Full CV permission tests with a confirmed assignment require My's API; prepared fixture guards must remain labelled. No contract change or teammate sign-off is inferred from this proposal.
