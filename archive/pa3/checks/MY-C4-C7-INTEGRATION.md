# Executive setup, review and scheduling integration

Baseline: main at 856f4b7. Tiến's 4465738 branch contains contract and documentation changes. This patch adds shared runtime handlers against the contracts on main.

A fresh mock passed a targeted HTTP walkthrough. The test saved Room 2 as the selected room, rejected A02 and generated a draft with A01 alone in Room 2. After A02 was shortlisted again, confirmation was refused until the draft was regenerated. The regenerated list placed A01 and A02 in adjacent slots. Confirmation then succeeded, and both setup and review writes returned 409. The owning Applicant could read the confirmed interview without receiving the private review note. The test also checked rejection of a slot duration change that would invalidate references, an invalid duration, confirmation while open and a wrong-role review write.

The full official checker on a separate fresh instance returned 38/89 passed. It covered the current main examples, which include additional error scenarios. The complete contract sequence, remaining mock resources, C4/C7/C10 React components and result publication are pending.
