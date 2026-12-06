# Scheduling and real-backend verification

Baseline d06fe9f plus the My scheduling and client patches, verified on December 7, 2026 (Asia/Saigon).

- PostgreSQL 17.12, Node 24.22.3. `npm ci --ignore-scripts` succeeded for server and client.
- The unchanged four scheduling test cases passed. Full `npm test` passed 47/47, no skipped tests. See `MY-SCHEDULING-TESTS.txt`.
- On independent fresh seeds, the official default contract checker passed 9/10 examples in 05-schedule.md, 19/19 in 06-interviews.md and 24/24 in 07-results.md. The one 05 failure is APP-CLOSED, which requires the Applicant application submission route from P08 and returned 404. Every scheduling operation in 05 passed. No contract or fixture was modified.
- A real Express/DB API walkthrough shortlisted A01/A02, generated and confirmed their schedule, then opened I01 in Chromium through the built Vite preview. Restarted Express against the same database without seeding and with a new JWT key. The old browser session received 401, redirected to sign-in with a message and cleared sessionStorage. Re-sign-in restored the requested interview detail. Confirmed interview data survived restart. External browser requests were blocked.
- `npm run build` in client passed with the existing React Router module-directive warnings. The full scheduling UI on Express is still waiting on the current-campaign route from P06. The protected CV request uses the shared 401 handling.
- No changes to the base test files, mock, migrations, dependencies or API definitions. No final team score or full C1–C11 pass claimed.
