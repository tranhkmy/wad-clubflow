# PA6 requirements reading guide

Source: [supplied PA6 rubric](PA6-rubric-final-demo-and-oral.pdf), read December 15, 2026. This guide summarizes the rubric; it does not authorize pushes, submission, database resets, or actions assigned to team members.

## Dates and deliverables

Online Google Meet: December 29, 2026, 13:30-17:10 Asia/Saigon. The former December 8 date and PA5-only demo restriction no longer apply. Submit English slides, a main-flow recording of at most four minutes, and the filled/exported `SELF_ASSESSMENT_REPORT.pdf` template by December 27 at 22:00. The user's accompanying announcement also requires one self-assessment form per team by that deadline. The template and examiner/team list have not been supplied here.

Prepare slides on scope/actual product-owner decisions, architecture (frontend/API/database/auth/roles), and remaining limitations; an optional fourth workflow slide is allowed. Use the lecturer's template rather than converting the PA5 Markdown score table.

## Build: 60 points

| Feature | Points |
| --- | ---: |
| F1 Published campaign | 3 |
| F2 Sign-in and roles | 6 |
| F3 Campaign draft/preview/publication | 6 |
| F4 Interview setup | 4 |
| F5 Apply, validation and duplicates | 7 |
| F6 Own applications | 4 |
| F7 Application review | 7 |
| F8 Draft schedule and conflicts | 8 |
| F9 Confirmation and API locks | 6 |
| F10 Assigned interviews and assessments | 5 |
| F11 Published results and own notification | 4 |

Full credit requires the real backend, the role's own signed-in window and data surviving reload. Partial is half weight; missing/faked behavior is zero. A rule enforced only in the UI makes its feature Partial.

Create both example applications during the demo; seeded accounts/setup/other applications are allowed. Continue through review, closure, conflict detection/resolution, confirmation, assessment and results. The existing PA4 seed already contains studentA's Content/Communications applications: plan the rehearsal honestly before claiming this fresh-submission flow. Do not silently change the required PA4 seed or edit database rows during the demo.

## Workflow: 40 points

| Row | Evidence | Points |
| --- | --- | ---: |
| W1.1 | Recorded assistant brief: goal, constraints and acceptance checks | 4 |
| W1.2 | Commit before handoff isolating the assistant diff | 2 |
| W1.3 | Post-change automated check and result | 4 |
| W1.4 | What was changed/rejected, why, and the commit | 4 |
| W1.5 | Matching AI-log Changed/Rejected entry | 2 |
| W2.1 | Test run for the demonstrated commit; explain any RED | 4 |
| W2.2 | A check RED because of the assistant and the fix commit | 4 |
| W2.3 | Enforced protection against weakening tests | 4 |
| W3.1 | Project-specific instructions | 2 |
| W3.2 | Instructions changed after an incident, with commit | 2 |
| W3.3 | A rule line and an actual later case it prevented | 2 |
| W4.1 | Concrete Changed/Rejected lines matching commits | 2 |
| W4.2 | Human gate, actual approver and evidence | 2 |
| W4.3 | Actual nondelegated task, Tool: none, and reason | 2 |

Present one real historical change end to end. The examiner may choose another from git log. The rubric does not require presenting every commit; it does use history to check workflow claims and individual contribution shares. PA5 is not marked again. Preserve the original historical paths in logs; use Git to inspect old versions after a source move.

## Slot and individual oral

Push the demonstrated commit before the slot; show `git log -1` and `git status`, with no uncommitted code. This requirement does not authorize the assistant to publish this cleanup. Join at least 15 minutes early. Every member uses their own computer with camera/microphone on and student ID ready; share the entire screen. Start the database/API/client beforehand and sign each role into a separate window. Keep the assistant closed on every team computer during questioning.

Planned sequence: commit check 30 seconds, slides 30 seconds, demo 5 minutes, workflow evidence 4 minutes, questions about 1.5 minutes per member. Questions can cover teammates' code, dependencies, tests, rules and logs. Explain in Vietnamese; documents remain English. No code writing from memory is required.

Individual factor is `min(1.2, n * contributionPercent / 100, oralCap)`, with the rubric's equal-share tolerance of five percentage points. Caps: A 1.2; B 1; C 0.75; D 0.5; E 0. Individual mark is `min(100, teamMark * factor)`. Examiners may correct declared shares using commits, logs and answers. Claims must be demonstrable during the slot; the course honesty adjustment applies.
