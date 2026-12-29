import React from 'react';
import { Link, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, homes, useAuth } from '../context/AuthContext.jsx';
import { SignIn } from '../pages/auth/SignIn.jsx';
import { roleRoutes } from './routes.js';
import { PublicLayout } from '../components/public/PublicLayout.jsx';
import { HomePage } from '../pages/public/HomePage.jsx';
import { RecruitmentPage } from '../pages/public/RecruitmentPage.jsx';
import { AboutPage } from '../pages/public/AboutPage.jsx';
import { WorkspaceLayout } from '../components/workspace/WorkspaceLayout.jsx';
import { LoadingState } from '../components/LoadingState.jsx';

function PageLoadError() {
  return (
    <div role="alert">
      <p>Could not load this page.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload page
      </button>
    </div>
  );
}

function lazyPage(load, name) {
  return React.lazy(() =>
    load().then(
      (module) => ({ default: module[name] }),
      () => ({ default: PageLoadError }),
    ),
  );
}

const ExecutiveOverviewPage = lazyPage(
  () => import('../pages/executive/ExecutiveOverviewPage.jsx'),
  'ExecutiveOverviewPage',
);
const InterviewerOverviewPage = lazyPage(
  () => import('../pages/interviewer/InterviewerOverviewPage.jsx'),
  'InterviewerOverviewPage',
);
const SchedulePage = lazyPage(() => import('../pages/schedule/SchedulePage.jsx'), 'SchedulePage');
const CampaignEditorPage = lazyPage(
  () => import('../pages/campaign/CampaignEditorPage.jsx'),
  'CampaignEditorPage',
);
const ApplyPage = lazyPage(() => import('../pages/applicant/ApplyPage.jsx'), 'ApplyPage');
const MyApplicationsPage = lazyPage(
  () => import('../pages/applicant/MyApplicationsPage.jsx'),
  'MyApplicationsPage',
);
const ApplicationDetailPage = lazyPage(
  () => import('../pages/applicant/ApplicationDetailPage.jsx'),
  'ApplicationDetailPage',
);
const NotificationsPage = lazyPage(
  () => import('../pages/applicant/NotificationsPage.jsx'),
  'NotificationsPage',
);
const InterviewSetupPage = lazyPage(
  () => import('../pages/interview-setup/InterviewSetupPage.jsx'),
  'InterviewSetupPage',
);
const ApplicationReviewPage = lazyPage(
  () => import('../pages/review/ApplicationReviewPage.jsx'),
  'ApplicationReviewPage',
);
const ResultsPage = lazyPage(() => import('../pages/results/ResultsPage.jsx'), 'ResultsPage');
const InterviewListPage = lazyPage(
  () => import('../pages/interviewer/InterviewListPage.jsx'),
  'InterviewListPage',
);
const InterviewDetailPage = lazyPage(
  () => import('../pages/interviewer/InterviewDetailPage.jsx'),
  'InterviewDetailPage',
);

const screens = {
  '/exec': ExecutiveOverviewPage,
  '/interviewer': InterviewerOverviewPage,
  '/interviewer/history': lazyPage(
    () => import('../pages/interviewer/InterviewHistoryPage.jsx'),
    'InterviewHistoryPage',
  ),
  '/exec/campaigns/current': CampaignEditorPage,
  '/exec/campaigns/history': lazyPage(
    () => import('../pages/campaign/CampaignHistoryPage.jsx'),
    'CampaignHistoryPage',
  ),
  '/exec/campaigns/current/interview-setup': InterviewSetupPage,
  '/exec/campaigns/current/applications': ApplicationReviewPage,
  '/exec/campaigns/current/results': ResultsPage,
  '/interviews': InterviewListPage,
  '/interviews/:interviewId': InterviewDetailPage,
  '/exec/campaigns/current/schedule': SchedulePage,
  '/apply/:positionId': ApplyPage,
  '/applications': MyApplicationsPage,
  '/applications/:applicationId': ApplicationDetailPage,
  '/notifications': NotificationsPage,
};

function RequireRole({ role }) {
  const { session } = useAuth();
  const { pathname, search, hash } = useLocation();
  if (!session) {
    const query = new URLSearchParams({ next: pathname + search + hash });
    return <Navigate replace to={`/login?${query}`} />;
  }
  if (role !== session.user.role) return <Navigate replace to={homes[session.user.role]} />;
  return <Outlet />;
}

function HomeEntry() {
  const { session } = useAuth();
  if (session && ['executive', 'interviewer'].includes(session.user.role)) {
    return <Navigate replace to={homes[session.user.role]} />;
  }
  return <HomePage />;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomeEntry />} />
          <Route path="/recruitment" element={<RecruitmentPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/sign-in" element={<SignIn />} />
        </Route>
        <Route element={<WorkspaceLayout />}>
          {Object.entries(roleRoutes).map(([role, routes]) => (
            <Route key={role} element={<RequireRole role={role} />}>
              {routes.map(([path]) => {
                const Screen = screens[path];
                return (
                  <Route
                    key={path}
                    path={path}
                    element={
                      Screen ? (
                        <React.Suspense fallback={<LoadingState label="Loading page…" />}>
                          <Screen />
                        </React.Suspense>
                      ) : (
                        <Navigate to={homes[role]} replace />
                      )
                    }
                  />
                );
              })}
            </Route>
          ))}
          <Route
            path="*"
            element={
              <section className="panel">
                <h1>Page not found</h1>
                <Link to="/">Go to ClubFlow</Link>
              </section>
            }
          />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
