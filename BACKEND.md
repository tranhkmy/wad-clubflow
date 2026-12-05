# ClubFlow — PA4 backend design draft

This is the schema and seed specification for PostgreSQL 17. The [committed API contracts](docs/api/README.md) define observable behavior. The PA3 mock is a historical reference, not the source of the PA4 seed. The schema and seed command are not implemented yet; the future backend and seed will use `DATABASE_URL` as their sole database connection setting.

## Data model

The table names below are proposed. Store instants as `timestamptz`; use `Asia/Ho_Chi_Minh` to construct interview slots from the local date and window and render sample timestamps with `+07:00`. Preserve the contract's public IDs independently of internal database keys.

| Tables | Relationships and constraints |
|---|---|
| `users`, `clubs` | Users have a stable ID, display name, unique normalized email, password hash, and one role: `executive`, `applicant`, or `interviewer`. The Executive and interviewer/room catalogues belong to the host club. A person is never both an applicant and an interviewer. |
| `campaigns`, `departments`, `positions` | A club has at most one current campaign; departments belong to a campaign and positions to a department in that campaign. Keep public IDs stable when editing. Drafts may have blank text, null dates or quotas, and empty department/position lists. A supplied quota must be a positive integer. Publication checks all required data and leaves an invalid draft unchanged. Saving a published, unconfirmed campaign back to draft must not delete established application or setup references. |
| `interview_setups`, `slots`, `rooms`, `selected_rooms`, `room_availability`, `interviewer_positions`, `interviewer_availability` | One setup per campaign, with a single interview date, local window, and shared duration (15, 20, or 30 minutes). Slots come from that setup; selections and availability link existing rooms and interviewer accounts to the same campaign's slots and positions. Unconfigured setups may have null settings and empty selections. Reject edits that invalidate existing application availability or schedule references; do not migrate them silently. |
| `applications`, `application_availability`, `cvs` | Each application links a user to a position in the same campaign. Enforce `UNIQUE (campaign_id, applicant_id, position_id)`; A01 and A02 are separate rows. Keep submitted contact details, motivation, submission time, screening status, and the private screening note on that row. Availability links it to the campaign's slots. One CV per application stores the public CV ID, display filename, media type, byte count, and private storage key. An invalid submission leaves neither a row nor a stored file. |
| `schedules`, `schedule_assignments`, `interviews` | At most one schedule per campaign and one assignment per application in that schedule. Draft assignments can lack a placement or contain overlapping placements. Keep unassigned reasons and derive conflicts from half-open time intervals and shared applicants, interviewers, and rooms; do not prevent conflicts with a draft-level overlap constraint. Confirmation checks current roster, closure, availability, qualification, and conflicts in one transaction; it locks configuration and screening and creates confirmed interviews linked to their assignments. |
| `assessments`, `result_decisions`, `result_publications`, `notifications` | One assessment per confirmed interview, by its assigned interviewer after completion. A decision belongs to an application, independently of screening and assessment; rejected applications need decisions without interviews. One publication per campaign makes decisions visible and creates one notification per application in the same transaction. Repeated publication must not create duplicates. The recipient is the application's owner. |

Use foreign keys that enforce shared campaign ownership of referenced records. The review note must be selected only for Executive responses. CVs are private: the Executive, the owning applicant, or the assigned interviewer after confirmation can read the corresponding PDF. Store the bytes under a server-generated key in `UPLOAD_DIR`, outside `server/src/`; the display filename is metadata, never a storage path.

## Demo accounts

These are public demo credentials matching [FRONTEND.md](FRONTEND.md#3-demo-accounts). The future seed stores salted password hashes only, not the passwords below. Use the account name in `{{token:<name>}}`; the caller signs in to obtain a JWT.

| Name in examples | Role | E-mail | Password |
|---|---|---|---|
| `exec` | Executive | `exec@clubflow.test` | `exec-demo` |
| `studentA` | Applicant | `studenta@clubflow.test` | `studenta-demo` |
| `studentB` | Applicant | `studentb@clubflow.test` | `studentb-demo` |
| `int-content` | Interviewer | `int-content@clubflow.test` | `int-content-demo` |
| `int-comms` | Interviewer | `int-comms@clubflow.test` | `int-comms-demo` |

## Seed and reset

### Fresh state

- **Campaign:** `CF-2026-01`, ClubFlow Recruitment 2026, hosted by `club-tech-media` (Tech & Media Club). It starts published, accepting applications, and unconfirmed. Use the text from [CAM-READ-PUBLIC](docs/api/02-campaigns.md#cam-read-public--publishedopen-scenario) and its Content (`dept-content`, `content-member`, quota 3), Communications (`dept-communications`, `communications-member`, quota 3), and Design (`dept-design`, `design-member`, quota 2) entries. With the default seed clock the advertised dates are `2026-11-20T00:00:00+07:00` and `2026-11-30T18:00:00+07:00`.
- **Interview setup:** December 1, 2026, 09:00–10:00 local time, 20 minutes per slot: `slot-0900`, `slot-0920`, and `slot-0940`. Select `R01` and `R02`; both rooms and both interviewers are available for all three slots. `int-content` covers Content and Design; `int-comms` covers Communications. See [setup examples](docs/api/03-interview-setup.md) for the full projection.
- **Applications:** Both students have fixture contact details from the contracts: Student A (`24120001`) and Student B (`24120002`) use their demo emails. Each row starts with `slot-0900` and `slot-0920` selected and the sample motivation `I would like to contribute to the club through this position.`

| ID | Applicant | Position | Screening status | Submitted at (default seed) | CV ID / display filename |
|---|---|---|---|---|---|
| `A01` | `studentA` | Content | `submitted` | `2026-11-28T10:00:00+07:00` | `cv-A01` / `CV_StudentA_A01.pdf` |
| `A02` | `studentA` | Communications | `submitted` | `2026-11-28T10:00:00+07:00` | `cv-A02` / `CV_StudentA_A02.pdf` |
| `A03` | `studentB` | Design | `rejected` | `2026-11-29T09:00:00+07:00` | `cv-A03` / `CV_StudentB_A03.pdf` |

A01's seeded Executive-only note is exactly `Relevant writing experience.` A02 and A03 start with no note; the A03 review example writes its note in-file. The seed must create openable synthetic PDFs (not real student documents or signature-only stand-ins). Use `application/pdf` and match the contract's 1,024-byte fixture size with valid PDF content; derive stored metadata from the bytes. The next new application is `A04` with `cv-A04`; neither is seeded. Start with no schedule, assignments, interviews, assessments, result decisions, publication, or notifications.

### Clock and persistence

Initialize the demo clock from `APP_TODAY=2026-11-29T09:00:00+07:00`. Derive fixtures from that anchor using local calendar offsets (opening nine days before, advertised closure the next day, interviews two days later); A01 and A02 are submitted the previous day at 10:00, and A03 at the initial instant. Only successful lifecycle actions advance the persisted workflow clock: generation closes applications at `2026-11-30T18:00:00+07:00`; confirmation records that instant as `confirmedAt` and advances the clock to `2026-12-01T10:00:00+07:00`; results publication records `2026-12-01T10:05:00+07:00` in the default scenario. Keep this reference clock separate from actual JWT expiry time. No public clock or reset endpoint is needed.

`npm run seed` is a deliberate reset of the ClubFlow data in the configured disposable demo/test database. It must create the schema when absent, clear prior ClubFlow workflow data, restore references and ID allocation, and recreate the seed-owned CV files. Use an app-owned directory under `UPLOAD_DIR` for fixture and demo uploads; reconcile it during reseed so stale demo uploads and missing fixture files do not survive as part of the fresh state. Do not delete unrelated files. Report seed success only after the database and seed CVs are ready. Salted hashes need not be byte-identical across reseeds; credentials and API-visible state must be equivalent. Ordinary server startup must never run the reset or overwrite the persisted clock.

### Verification once the backend exists

1. Run `npm run seed` against an empty disposable PostgreSQL 17 database. Check the expected fixture IDs and roles, successful demo login with hash-only storage, open campaign/setup, separate application ownership, and the exact A01 note in Executive responses only. Open each seed CV through an authorized endpoint and check the PDF renders and matches its metadata.
2. Create A04 and later workflow records in appropriate scenarios; check that a normal stop/start without seeding preserves created records, CV bytes, and lifecycle time. Then reseed and compare the logical state with the initial snapshot: A04 and later workflow data are gone, seed PDFs are restored, and the next application is again A04. Run the seed again to verify repeatability.
3. For PA4 contract verification, stop, reseed, and start before each resource file, then run `node contract-check.mjs --repo . --only <file.md>` against Express. Collect that evidence separately from the PA3 mock baseline.
