# Class-demo deployment and smoke checks

## Status

| Step | Implementation and evidence |
| --- | --- |
| Render backend | Local [Blueprint](../../render.yaml) reviewed against the Render spec. Paid service, dedicated PostgreSQL 17 database and persistent private disk are configured in the Blueprint; hosted provisioning is unverified. |
| Demo seed and direct campaign check | Existing seed is ready; hosted seed and direct HTTPS verification have not run. |
| Vercel | Static `vercel.json` is pending the verified backend HTTPS origin and confirmation of the Vercel project root. The existing local `client/vercel.mjs` is a draft; use only one configuration file when deploying. |
| Live smoke and restart | [Smoke script](smoke.mjs) updated locally. Hosted browser, upload and post-restart results have not been recorded. |

## Runbook

1. Connect the GitHub branch containing `render.yaml` to Render. Confirm the `server` root, Node 22.12+ (Blueprint pins 22.23.5), `npm ci --ignore-scripts`, `npm start`, and host-provided `PORT`. Confirm the private `DATABASE_URL`, generated `JWT_SECRET`, `APP_TODAY=2026-11-29T09:00:00+07:00`, and `UPLOAD_DIR=/var/data/uploads` on the mounted `/var/data` disk. Keep host credentials out of Git and evidence.
2. Once the service is running, verify the disposable database target and disk mount in the service shell. From the backend package directory run `npm run seed` once (from the repository root: `npm --prefix server run seed`). This applies migrations and resets demo app data and seed-owned files. Never put it in the start or restart command. For non-demo use, run `npm run migrate` and provision authorized accounts and a campaign separately.
3. Request `GET https://<backend-host>/api/campaigns/current` directly and confirm HTTP 200, JSON, `campaign.id` of `CF-2026-01`, and a published, open campaign. Only then replace the draft with `vercel.json` in the configured Vercel project root (`client/vercel.json` for root `client`). Put `/api/:path*` → `https://<verified-backend-host>/api/:path*` first. Put the React fallback to `/index.html` next, excluding `api`, `assets`, and `fonts` as in the draft. Deploy the frontend, then open `/recruitment` in a browser and confirm the campaign renders.
4. Set `DEMO_EXEC_EMAIL` and `DEMO_EXEC_PASSWORD` in the smoke runner's environment using the seeded Executive account in [BACKEND.md](../../BACKEND.md#3-demo-accounts). For the last two commands also set `DEMO_APPLICANT_EMAIL` and `DEMO_APPLICANT_PASSWORD` using the seeded studentA account. Replace the sample origin with the actual Vercel origin and run from the repository root:

   ```sh
   node checks/deploy/smoke.mjs https://your-demo.vercel.app
   node checks/deploy/smoke.mjs https://your-demo.vercel.app --upload
   ```

   `--upload` creates studentA's Design application `A04` on the fresh demo. A duplicate is a failure; do not reseed just to rerun a check. After upload passes, restart **the backend** via the host and wait until it is serving requests again. Do not reseed. Then run:

   ```sh
   node checks/deploy/smoke.mjs https://your-demo.vercel.app --verify-uploaded A04
   ```

   The check verifies the owner read and exact PDF bytes through Vercel; it does not trigger or detect a restart. Record the deployed revision, hosts, restart event/time, and check results without saving credentials, tokens, or PDF bytes. The base check also requires the exact ClubFlow invalid-login JSON and an unknown API path to return JSON 404 instead of SPA HTML.

## Local verification

- The base, upload and readback modes passed against a loopback HTTP fixture serving the built SPA shell and simulated API responses. The fixture confirmed only one upload and rejected altered PDF bytes and SPA HTML on an unknown API path. This does not verify Vercel, PostgreSQL or disk persistence.
- The client built to temporary output after a clean locked install; lint, generated API-doc sync and the four existing backend foundation tests passed. The full backend suite was not run without a disposable PostgreSQL target. The standard formatter reported two unchanged files (`server/src/db/namespace.mjs` and `server/db/README.md`); both passed when checked with automatic line endings.

## Changes

- 2026-12-28: Extended deployment smoke routing to cover the recruitment deep link, synthetic multipart upload, owner detail and byte-for-byte protected CV retrieval. Added a read-only post-restart mode and documented the verified-host requirement for Vercel configuration. Existing smoke assertions, server tests and contract examples were retained. Hosted results are pending.
