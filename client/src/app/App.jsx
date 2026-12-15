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
import { ExecutiveOverviewPage } from '../pages/executive/ExecutiveOverviewPage.jsx';
import { InterviewerOverviewPage } from '../pages/interviewer/InterviewerOverviewPage.jsx';
import { SchedulePage } from '../pages/schedule/SchedulePage.jsx';

import { CampaignEditorPage } from '../pages/campaign/CampaignEditorPage.jsx';
import { ApplyPage } from '../pages/applicant/ApplyPage.jsx';
import { MyApplicationsPage } from '../pages/applicant/MyApplicationsPage.jsx';
import { ApplicationDetailPage } from '../pages/applicant/ApplicationDetailPage.jsx';
import { NotificationsPage } from '../pages/applicant/NotificationsPage.jsx';
import { InterviewSetupPage } from '../pages/interview-setup/InterviewSetupPage.jsx';
import { ApplicationReviewPage } from '../pages/review/ApplicationReviewPage.jsx';
import { ResultsPage } from '../pages/results/ResultsPage.jsx';
import { InterviewListPage } from '../pages/interviewer/InterviewListPage.jsx';
import { InterviewDetailPage } from '../pages/interviewer/InterviewDetailPage.jsx';

const screens = {
  '/exec': ExecutiveOverviewPage,
  '/interviewer': InterviewerOverviewPage,
  '/exec/campaigns/current': CampaignEditorPage,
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
                    element={Screen ? <Screen /> : <Navigate to={homes[role]} replace />}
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
