# Scheduling RED checkpoint

Baseline: main d06fe9f, with only the new scheduling tests. PostgreSQL 17.12, Node 24.22.3. The tests create independent schemas and use real HTTP sign-in, review and setup operations.

Ran:

```sh
cd server
node --test test/schedule-r5.test.mjs test/schedule-r6.test.mjs test/schedule-r7.test.mjs
```

All four tests failed at their first scheduling request, which returned 404 before the router existed. These establish missing functionality; they are not independent evidence that the old code mishandled each specific overlap or lock. The test bodies retain the allowed requests and the exact later assertions.
