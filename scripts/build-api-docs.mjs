import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sources = [
  'README.md',
  '01-auth.md',
  '02-campaigns.md',
  '03-interview-setup.md',
  '04-applications.md',
  '05-schedule.md',
  '06-interviews.md',
  '07-results.md',
  '08-notifications.md',
];
const introduction = `# ClubFlow — architecture and API contract

This is the single reading entry for the current architecture and the complete resource contracts. Generate it with \`npm run docs:api\`; verify it with \`npm run docs:api:check\`. The canonical per-resource files remain in [api/](api/README.md), as required by PA3/PA4 and the original checker. Edit those sources for contract changes; never hand-edit this generated file.

## 1. Architecture

One React SPA calls one Express application. PostgreSQL stores workflow state; PDFs live under a private upload root. Domain modules share the same application, database and authentication boundary.

\`\`\`mermaid
flowchart TD
    UI[React pages and BrowserRouter] --> HTTP[Shared API client: relative /api]
    HTTP --> ROUTES[Express routes: JWT and role middleware]
    ROUTES --> CONTROLLERS[Controllers: validation and HTTP responses]
    CONTROLLERS --> REPO[Repositories: ownership, workflow transactions and SQL]
    CONTROLLERS --> FILES[Services: bounded PDF parsing and private CV reads]
    REPO --> MODEL[Service: scheduling and conflict model]
    REPO --> DB[(PostgreSQL 17)]
    FILES --> PRIVATE[Private UPLOAD_DIR]
\`\`\`

| Layer | Location | Responsibility |
| --- | --- | --- |
| Screens | client/src/pages/ | Public Home/Recruitment/About, campaign, applicant, review, scheduling, interviews and results |
| Router | client/src/app/ | Browser paths and role guards; each route imports its own page |
| Page handlers | client/src/pages/*/use*.js | Module-specific loading, form state and actions; shared abortable resource reads in utils/ |
| Shared UI/session | client/src/components/, context/ | Form/state UI and one sessionStorage-backed auth context |
| API clients/form helpers | client/src/api/, utils/ | Per-module endpoints/methods/payloads; shared bearer/401 handling, protected CV requests and pure form models |
| Routes | server/src/routes/ | Paths, middleware and controller wiring |
| Controllers | server/src/controllers/ | Request validation, repository/service calls and HTTP results |
| Repositories | server/src/repositories/ | Bound SQL, authorization projections and transactional business rules |
| Services | server/src/services/ | Pure scheduling model, multipart parsing and private file resolution |
| Validators/shared | server/src/validators/, shared/ | Campaign/setup inputs, shared validation/errors/password hashing |
| Database | server/src/db/, server/db/ | Pool, campaign locks, namespace handling, migrations and explicit seed |
| Configuration | server/src/config/env.mjs | Sole runtime environment reader |

Repositories currently keep SQL and transactional workflow rules together. There is no artificial pass-through service layer. Upload transaction callbacks remain in the submission controller so rollback cleanup and aborted-write behavior keep their existing order.

### Runtime and security boundaries

- React/Vite/BrowserRouter/plain CSS; Express; PostgreSQL 17 through pg. Node 22.12+ is the project minimum. No new framework, ORM, runtime download or dependency is introduced by source organization.
- Client dev/preview proxy relative /api to localhost:3001. API PORT is configurable and listens on all interfaces. Only config/env.mjs reads DATABASE_URL, JWT_SECRET, PORT, APP_TODAY and UPLOAD_DIR.
- Login uses salted scrypt hashes and signs HS256 JWTs. Middleware checks signature, algorithm and expiry; role and record ownership are enforced on the server. A missing signing secret prevents startup. The shared client session handles a backend 401.
- JSON uses the shared error envelope. PDF uploads are checked by actual bytes and the 5 MB bound, given generated keys, and removed after rejected writes. CV reads are authorized before file access; no static public upload route exists.
- Parameterized SQL, campaign row locks and database constraints preserve independent applications, scheduling conflicts, confirmation locks and atomic result publication. Internal notes never appear in Applicant/Interviewer projections.
- Startup never migrates or seeds. Explicit \`npm run db:migrate\` applies pending registered SQL without fixture resets; the explicit development seed shares the migration helper and retains its transactional synthetic-file reset. See [database guide](../server/db/README.md). Tests use disposable randomized schemas; explicit demo seed is destructive and must target an owned disposable database. Keep the PA4 fixture and fresh-seed-per-resource convention.

### Public website

Home (/, with authenticated Executive/Interviewer redirected to their role Overview) and About Us (/about) are presentation pages; Recruitment (/recruitment) is the published campaign view. They share scoped plain-CSS components and bundled licensed typography; see [DESIGN.md](../DESIGN.md). Public campaign requests are anonymous and render published responses only. Sign-in (/login, with /sign-in compatibility) uses the existing authentication context, role guards and validated return destination. The shared Profile menu opens sign-in for visitors and shows account, workspace and sign-out actions for authenticated users. Applying preserves the selected position; campaign availability remains server-derived. No new backend endpoint or business module is introduced.

### Functional screen modules

The brief's three prototype screens are Executive campaign creation, application review and interview scheduling. They share persistent workflow navigation; Home/Recruitment/About remain public additions. Each route has its own page and module handlers instead of a central FeatureRoutes adapter collection. The complete F1–F11 page/handler/API mapping is in [PA6 screen modules](planning/PA6-SCREEN-MODULES.md). Backend endpoints, payloads, authorization and transactional rules remain unchanged.

### Role Overview

Executive (/exec) summarizes current campaign applications, scheduling and results through the existing authorized reads. Interviewer (/interviewer) summarizes only /api/interviews/mine; /interviews remains its full assigned list. Staff Home entry leads to Overview, and guest/Applicant public Home remains available. Counts distinguish applications/applicants, draft/confirmed assignments and assessments/decisions; no new endpoint, database change, attendance inference or advanced analytics is introduced.

### Domain map

| Domain | Routes/controller | Repository | Helper |
| --- | --- | --- | --- |
| Login | auth | auth | shared passwords/validation |
| Campaign | campaigns | campaigns | validators/campaigns.mjs |
| Submission/own reads/notifications | applications | applications | services/submission.mjs |
| Screening/private CV | application-review | application-review | services/private-cv.mjs |
| Interview setup | interview-setup | interview-setup | validators/interview-setup.mjs |
| Scheduling/confirmation | scheduling | scheduling | services/scheduling.mjs |
| Assessments/results | interview-results | interview-results | controller input checks |

The structure takes folder and documentation conventions from [FitLife](https://github.com/htham-eituc/ADBS_FitLife) and [Tutor Assistant](https://github.com/htham-eituc/Wecamp-Meomeo-Tutor-Assistant). Their database, authentication, frameworks and upload policies do not replace ClubFlow's PA requirements.

## 2. Contract conventions

All 27 endpoints belong to eight modules below. Each module starts with a method/path/role table; expand its full contract for DTOs, limits, success/error examples and scenario prerequisites. This layout follows the [FitLife API/architecture reference](https://github.com/htham-eituc/ADBS_FitLife/blob/main/docs/module-01-api-architecture.md), with ClubFlow's existing stack and contracts.

Use [the short team task table](planning/PA6-TASKS.md) for ownership and [the screen map](planning/PA6-SCREEN-MODULES.md) for page/handler paths. Historical milestone status lines are omitted from this generated reading view; the canonical sources retain their original wording/history. Current implementation verification and unresolved limits are recorded in [the December 15 audit](../checks/pa6/api-docs/review.md).

`;

function rewriteLinks(text) {
  return text.replace(/\]\(([^)]+)\)/g, (match, target) => {
    if (/^(?:https?:|#|mailto:)/.test(target)) return match;
    const rewritten = path.posix.normalize(path.posix.join('api', target));
    return `](${rewritten})`;
  });
}

const titles = [
  'Authentication',
  'Campaigns',
  'Interview setup',
  'Applications and screening',
  'Scheduling',
  'Interviews and assessments',
  'Results',
  'Notifications',
];
const index = await fs.readFile(path.join(root, 'docs/api/README.md'), 'utf8');
const normalizedIndex = index.replaceAll('\r\n', '\n');
const conventions = normalizedIndex
  .split('## Base path and identity')[1]
  .split('## PA4 fresh seed, lifecycle and action policies')[0]
  .replace(
    'No production security, durable persistence or external delivery claimed.',
    'The Express/PostgreSQL implementation persists workflow state; no production deployment or external delivery is claimed.',
  )
  .replace('these drafts generally use no query', 'these contracts generally use no query');
const endpointRows = normalizedIndex
  .split('\n')
  .filter((line) => /^\| (GET|POST|PUT|PATCH|DELETE) \|/.test(line));
let output = introduction + rewriteLinks(conventions.trim()).replace(/^## /gm, '### ') + '\n\n';
output += '## Module index\n\n';
for (let i = 0; i < titles.length; i += 1) {
  const anchor = `${i + 3}-${titles[i].toLowerCase().replaceAll(' ', '-')}`;
  output += `- [${i + 3}. ${titles[i]}](#${anchor})\n`;
}
output += '\n';
for (const [i, name] of sources.slice(1).entries()) {
  const original = await fs.readFile(path.join(root, 'docs/api', name), 'utf8');
  const body = original
    .replaceAll('\r\n', '\n')
    .split(/^## Changes\s*$/m)[0]
    .replace(/^# .+\n/, '')
    .replace(/^\*\*Status:\*\*.*\n/m, '')
    .trim();
  const rows = endpointRows.filter((line) => line.includes(`](${name})`));
  output += `## ${i + 3}. ${titles[i]}\n\n`;
  output += '| Method | Endpoint | Access |\n| --- | --- | --- |\n';
  output += rows.map((line) => line.split('|').slice(0, 4).join('|') + '|').join('\n');
  output += `\n\nSource: [api/${name}](api/${name}).\n\n`;
  output +=
    '<details>\n<summary>Full contract: DTOs, validation, workflow and executable examples</summary>\n\n';
  // HTTP/curl fences are retained verbatim. Only headings and relative links move.
  output += rewriteLinks(body).replace(/^(#{2,5}) /gm, '#$1 ');
  output += '\n\n</details>\n\n';
}
const scenario = normalizedIndex
  .split('## PA4 fresh seed, lifecycle and action policies')[1]
  .split('## Endpoint index')[0]
  .trim();
output += `## 11. Scenario and execution\n\n${rewriteLinks(scenario)}\n\n`;
output +=
  'Stop/reseed/restart independently for each original resource file, or use the disposable fixture replay described in the audit. Run the unchanged checker with `node contract-check.mjs --repo . --only <file.md>`. Do not execute the combined document as one stateful sequence. Default checker success compares status and field shapes; value notes are not strict-value acceptance.\n\n';
output +=
  'Local checks: `npm run format:check`, `npm run lint`, `npm test`, `npm run build`, `npm run docs:api:check`. Setup and evidence boundaries: [BACKEND](../BACKEND.md), [FRONTEND](../FRONTEND.md), [HARNESS](../HARNESS.md). Preserved PA3 mock behavior and historical status/decision notes remain in the [canonical index](api/README.md) and [integration record](planning/CONTRACT-INTEGRATION.md).\n\n';
output +=
  '## Changes\n\n- 2026-12-15: Organized the single reading file into architecture, shared conventions and eight module endpoint tables with expandable complete contracts, following the FitLife reference. Kept canonical sources, API semantics and executable examples unchanged; separated historical milestone status from current verification.\n';
const target = path.join(root, 'docs/api-architecture.md');
if (process.argv.includes('--check')) {
  const actual = await fs.readFile(target, 'utf8').catch(() => '');
  if (actual.replaceAll('\r\n', '\n') !== output) {
    console.error('API/architecture documentation is stale. Run npm run docs:api.');
    process.exitCode = 1;
  } else console.log('Combined API/architecture documentation matches all nine canonical sources.');
} else {
  await fs.writeFile(target, output);
  console.log('Generated docs/api-architecture.md from all nine canonical sources.');
}
