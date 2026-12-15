# PA6 screen and handler map

Reviewed against `docs/assignment/ClubFlow-final-project-brief.pdf`, sections 3–5, the PA4/PA6 reading guides and the canonical API contracts on December 15, 2026.

## The three brief screens

The brief's prototype screens are the Executive workflow: **Create Recruitment Campaign → Application Review → Interview Scheduling**. Home, Recruitment and About Us are public presentation additions requested separately; they are not substitutes for these three workflow screens. Final decisions/results happen after interviews, independently of schedule confirmation.

| Screen | Route | Page and handling module | Behavior |
| --- | --- | --- | --- |
| Create/Edit Recruitment Campaign | `/exec/campaigns/current` | `pages/campaign/CampaignEditorPage.jsx`, `useCampaignEditorPage.js`, `useCampaignEditorForm.js` | Existing host club; details/dates/instructions; departments/positions/quotas/requirements; draft, preview, validated publication; Applications/setup/public-view links after publication; confirmed configuration read-only |
| Application Review | `/exec/campaigns/current/applications` | `pages/review/ApplicationReviewPage.jsx`, `useApplicationReviewPage.js`, `useApplicationReview.js`, `useApplicationDrawer.js` | Live safe list; application and unique-applicant counts; search/status/sort/pagination; safe-summary CSV; CV/motivation/private note drawer; independent shortlist/reject; filters/focus retained on close; continue when shortlisted; confirmed review read-only |
| Interview Scheduling | `/exec/campaigns/current/schedule` | `pages/schedule/SchedulePage.jsx`, `useSchedule.js`, `utils/scheduling.js` | Setup link; generate shortlisted-only draft; assignments and actual server conflict/unassigned reasons; edit/resolve/check/save; CSV; blocker summary; API-derived confirmation availability; explicit confirmation dialog; read-only after confirm |

`components/workspace/WorkspaceLayout.jsx` keeps these three steps visible on every Executive route. `pages/executive/ExecutiveOverviewPage.jsx` replaces the generic fallback with an actual workflow entry, current campaign/availability/dates and links to the supported modules. It derives its summary from the API and does not invent advanced analytics.

## Supporting modules

| Feature | Page(s) | Separate handling | API boundary |
| --- | --- | --- | --- |
| F1 public campaign | `pages/public/RecruitmentPage.jsx` | `context/PublicCampaignContext.jsx` | Anonymous current-campaign read, published-only; selected-position Apply |
| Public Home/About | `pages/public/HomePage.jsx`, `AboutPage.jsx` | Same published-only campaign context | Presentation and published departments; no new backend business module |
| F2 authentication | `pages/auth/SignIn.jsx` | `useSignIn.js`, existing AuthContext and route guard | Login, session invalidation and validated role-aware return path |
| F4 interview setup | `pages/interview-setup/InterviewSetupPage.jsx` | `useInterviewSetupPage.js`, `useInterviewSetup.js`, `utils/interviewSetup.js` | Existing setup read/save; position qualification, shared slots, existing rooms |
| F5 application | `pages/applicant/ApplyPage.jsx` | `useApplyPage.js`, `useApplicationForm.js`, `utils/application.js` | Campaign/own applications/slots, multipart submit; original PDF/size/motivation/duplicate controls |
| F6 own list/detail | `pages/applicant/MyApplicationsPage.jsx`, `ApplicationDetailPage.jsx` | `useMyApplicationsPage.js`, `useMyApplicationsList.js`, `useApplicationDetailPage.js`, `useApplicationDetail.js` | Own applications, protected CV; separate screening/interview/published result per record |
| F10 assigned interviews | `pages/interviewer/InterviewListPage.jsx`, `InterviewDetailPage.jsx` | `useInterviewListPage.js`, `useInterviewDetailPage.js`, `useCvViewer.js`, `useAssessment.js` | Assigned-only reads/CV and one assessment; no screening note projection |
| F11 final results/notification | `pages/results/ResultsPage.jsx`, `pages/applicant/NotificationsPage.jsx` | `useResultsPage.js`, `useResults.js`, `useNotificationsPage.js` | Per-application decisions, atomic publication, own in-app notifications |

## Boundaries and reuse

- `App.jsx` registers pages and role guards. The former `FeatureRoutes.jsx` adapter collection is removed; resource loading and callbacks now belong to their page module.
- Route pages compose views. Module hooks own data loading, state and actions; existing pure validation/form helpers remain under `utils/`. View components/forms remain explicit; no generic schema-driven mega-form is introduced.
- `utils/useResource.js` handles abortable read/retry states and keys responses by path, token and retry attempt. `useCampaignResource.js` resolves the same current campaign before reading its child resources. API paths are shared under `api/`; requests still use the existing relative `/api` client and 401 behavior.
- Reusable public controls/layout/status, original illustrations, CampaignFeedback and ClosingCta remain under `components/public/`. The review drawer, campaign editor form/content, interviewer CV/assessment and application labels are named reusable/domain components.
- One club, one campaign, existing accounts/rooms, original D2 closure convention, all server locks, private CV checks and API payloads remain authoritative. Page extraction does not move authorization into the browser.
- Original test files, per-resource contracts, mock, supplied checker, archives and PA4 evidence are unchanged. Historical documentation/log paths are preserved rather than rewritten to look current.

See `checks/pa6/page-modules/review.md` for actual local verification and limitations. No new release, commit or human acceptance is claimed.


## Staff Overview update - December 15, 2026

Executive `/exec` now displays an operational Overview using existing campaign, application, schedule and results reads. Interviewer `/interviewer` is its new default landing route and summarizes only assigned confirmed interviews from `/api/interviews/mine`; `/interviews` remains the complete assigned list. Both have separate page/data hooks, shared OverviewStats and pure overview helpers. Staff root/public Home navigation leads to Overview; guest/Applicant Home remains public. This is basic workflow status/counting, not advanced analytics or a new business module. See checks/pa6/overview/review.md.
