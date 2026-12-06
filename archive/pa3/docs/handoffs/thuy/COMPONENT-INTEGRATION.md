# Thuý components — integration handoff to My

**Scope selected by the user:** implement Thuý components only; My connects shared auth, API/mock and router. Components are implemented and harness-tested, but are NOT registered in the app or connected to live endpoints. `npm run dev` still opens the existing setup page. Do not label C1/C3/C5/C6/C11 finished until integrated and verified.

## Imports and ownership

```jsx
import { PublicCampaign, CampaignEditor } from './features/campaign/index.js';
import { ApplicationForm, MyApplications, ApplicationDetail, ApplicantNotifications } from './features/applicant/index.js';
```

Paths above assume an importing module in src/. Adjust the relative prefix from src/app/. Both feature indexes import scoped plain CSS. No new dependency, auth context, router registration, API helper or mock server was added. Components need an existing BrowserRouter ancestor and a shell with main/navigation. Each screen renders one h1; do not nest under the setup screen's h1.

## Adapter mapping

| Component | Data/state props | My's API adapter / route guard |
|---|---|---|
| PublicCampaign | campaign, state, error, onRetry; optional applyHref(positionId) | GET current campaign; published 404 maps to ready/null. Apply link goes through My's signed-out redirect/return flow. |
| CampaignEditor | campaign (null for new), club (existing API-provided club if no campaign), state/error/onRetry; onSave(payload), onPublish(id) | Executive guard; onSave returns PUT current campaign's `{campaign,serverTime}` response; onPublish returns POST publish response. Never invent a club ID in a wrapper. |
| ApplicationForm | campaign, position, existingApplications, slots; state/error/onRetry; applicationsState/Error/onRetryApplications; slotsState/Error/onRetrySlots; initialStudent; onSubmit(formData); onOpenApplication(id) | Applicant guard; load own applications before form to detect duplicates, club slots from setup API. onSubmit posts the provided multipart body with shared bearer auth; return `{application,created}` unchanged. Do not manually set its multipart Content-Type. |
| MyApplications | applications, state/error/onRetry, optional applicationHref(id) | Applicant guard; GET own list. Search/filter/pagination are local to API-returned rows; no request per keystroke. |
| ApplicationDetail | application, state/error/onRetry, onOpenCv(id), optional applicationsHref | Applicant guard; GET own detail. CV callback performs protected bearer fetch and manages/revokes object URLs. Only explicit safe fields render, not extra review fields. |
| ApplicantNotifications | notifications, state/error/onRetry, optional applicationHref(id) | Applicant guard; GET own notifications; render exact API text and own-application link. No notification delivery/read-state mutation. |

state values: ready/loading/error. Empty state derives from null campaign/detail or empty arrays. Pass real API error payloads, not a fabricated success object. Callbacks must reject with the shared `{error:{code,message,fields}}` body or an Error carrying message/fields. Fields are matched by exact contract names and row-index paths. Mutation state belongs to the form; do not replace the whole page with loading/error and lose inputs during submission. Keep prior loaded props during a refresh so a slot retry does not discard typed information.

## Callback and form behavior

- Campaign draft save permits incomplete strings/null quotas; invalid types/dates/quota values are rejected before callback. Publish validates all required campaign/row fields first, then saves the current draft and calls publish with the API-assigned ID. Preview also saves first and renders the canonical response. It does not preview stale props or publish as a side effect.
- Existing campaign/row IDs are retained; local React row keys and server-owned state flags are stripped from request payloads. New rows send null IDs. Every async mutation has a synchronous pending guard as well as disabled controls; failure preserves local form values and maps field messages beside inputs.
- An externally confirmed campaign is read-only. Published/unconfirmed edit policy remains unresolved in the contract: default component mode displays it read-only; set canEditPublished only after the actual policy and endpoint behavior are agreed. This is an integration gate, not a claimed product-owner decision.
- Application form waits for existingApplications (undefined means not loaded). Match duplicate using campaign AND position; when found, onOpenApplication receives its ID and no submit callback fires. Another position remains independent. onOpenApplication should navigate using My's router.
- Full name/student ID/email, nonempty .pdf/application/pdf CV <=5 MiB, nonblank motivation <=300 whitespace-separated words and selected current slot IDs validate before callback. A closed/error response keeps student fields, motivation, selected file and slots. Do not pass other users' data into any Applicant component.
- Adapter defaults expect `/apply/:positionId`, `/applications`, `/applications/:id`; override href builders only if actual FRONTEND routes differ. Role guards/redirect-back, Back/reload persistence and authenticated requests are My's integration work, not simulated by these components.

## Verification and next steps

Component evidence: checks/pa3/THUY-COMPONENTS.md, thuy-model.test.mjs, thuy-components-browser.json and screenshots/thuy-component-*.png. Test harness uses contract-derived props and synthetic callbacks, not an API implementation. No sample entities live inside production components.

After My's shared mock/auth/API/router are ready, register these screen components, finalize open contract decisions and run actual C1/C3/C5/C6/Applicant C11 in all mock modes and roles. Then update FRONTEND routes and build dist again. Existing dist is still the unchanged setup page because no route import was requested. Full W3C route validation, auth privacy/security and live contract/flow checks remain pending.
