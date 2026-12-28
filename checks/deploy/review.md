# Class-demo deployment and smoke checks

## Status

| Step | Implementation and evidence |
| --- | --- |
| Backend | Temporary demo uses local Express, PostgreSQL and private CV files through a Cloudflare Quick Tunnel. The paid [Render Blueprint](../../render.yaml) is an optional alternative. |
| Demo seed and direct campaign check | Existing local demo returns HTTP 200 with the published, open `CF-2026-01` campaign through the tunnel. No reseed was needed for routing. |
| Vercel | Root confirmed as `client`; [vercel.json](../../client/vercel.json) is prepared for the `deploy` branch. Redeployment and live routing checks are pending. |
| Live smoke and restart | [Smoke script](smoke.mjs) updated locally. Hosted browser, upload and post-restart results have not been recorded. |

## Runbook

1. For a new local demo, configure `server/.env` as described in [HARNESS.md](../../HARNESS.md#3-how-to-run-them), with a verified disposable PostgreSQL database, a private local `UPLOAD_DIR`, and `PORT=3001`. From the repo root, run `npm run db:seed` once, then `npm --prefix server start`. Seed resets demo app data and seed-owned files. Keep the existing data if the demo backend is already seeded and running.
2. Expose only the synthetic demo API with `cloudflared tunnel --url http://127.0.0.1:3001`. Verify `GET https://<tunnel-host>/api/campaigns/current` returns HTTP 200 JSON with the published, open `CF-2026-01` campaign. Keep the local backend, database and tunnel running for the duration of the demo.
3. Deploy the `deploy` branch to the existing Vercel project with root `client`. The config forwards `/api/:path*` to the tunnel before the React fallback. If the tunnel URL changes, update the destination and redeploy. Check `/recruitment` in a browser and confirm the campaign renders. Stop the tunnel after the demo.
4. Set `DEMO_EXEC_EMAIL` and `DEMO_EXEC_PASSWORD` in the smoke runner's environment using the seeded Executive account in [BACKEND.md](../../BACKEND.md#3-demo-accounts). For the last two commands also set `DEMO_APPLICANT_EMAIL` and `DEMO_APPLICANT_PASSWORD` using the seeded studentA account. Replace the sample origin with the actual Vercel origin and run from the repository root:

   ```sh
   node checks/deploy/smoke.mjs https://your-demo.vercel.app
   node checks/deploy/smoke.mjs https://your-demo.vercel.app --upload
   ```

   `--upload` creates studentA's Design application `A04` on the fresh demo. A duplicate is a failure; do not reseed just to rerun a check. For the optional hosted persistence rehearsal, restart **Express only**, keeping PostgreSQL, the upload folder, and the tunnel in place. Do not reseed. Once the backend is serving again, run:

   ```sh
   node checks/deploy/smoke.mjs https://your-demo.vercel.app --verify-uploaded A04
   ```

   The check verifies the owner read and exact PDF bytes through Vercel; it does not trigger or detect a restart. Record the deployed revision, hosts, restart event/time, and check results without saving credentials, tokens, or PDF bytes. The base check also requires the exact ClubFlow invalid-login JSON and an unknown API path to return JSON 404 instead of SPA HTML.

## Local verification

- The base, upload and readback modes passed against a loopback HTTP fixture serving the built SPA shell and simulated API responses. The fixture confirmed only one upload and rejected altered PDF bytes and SPA HTML on an unknown API path. This does not verify Vercel, PostgreSQL or disk persistence.
- The client built to temporary output after a clean locked install; lint, generated API-doc sync and the four existing backend foundation tests passed. The full backend suite was not run without a disposable PostgreSQL target. The standard formatter reported two unchanged files (`server/src/db/namespace.mjs` and `server/db/README.md`); both passed when checked with automatic line endings.

## Changes

- 2026-12-28: Extended deployment smoke routing to cover the recruitment deep link, synthetic multipart upload, owner detail and byte-for-byte protected CV retrieval. Added a read-only post-restart mode and documented the verified-host requirement for Vercel configuration. Existing smoke assertions, server tests and contract examples were retained. Hosted results are pending.

- 2026-12-28: Added `client/vercel.json` for the temporary tunnel-backed demo. The public campaign endpoint was verified directly at the tunnel; Vercel redeployment and smoke verification remain pending. No smoke assertions changed.
