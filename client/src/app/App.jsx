import React, { startTransition } from 'react';
import { Link, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, homes, useAuth } from '../features/auth/auth.jsx';
import { SignIn } from '../features/auth/SignIn.jsx';
import { roleRoutes } from './routes.js';
import { SchedulePage } from '../features/schedule/SchedulePage.jsx';

import {
  CampaignRoute,
  CampaignEditorRoute,
  ApplyRoute,
  OwnApplicationsRoute,
  OwnApplicationRoute,
  NotificationsRoute,
  InterviewSetupRoute,
  ApplicationReviewRoute,
  ResultsRoute,
  InterviewListRoute,
  InterviewDetailRoute,
} from './FeatureRoutes.jsx';

const screens = {
  '/exec/campaigns/current': CampaignEditorRoute,
  '/exec/campaigns/current/interview-setup': InterviewSetupRoute,
  '/exec/campaigns/current/applications': ApplicationReviewRoute,
  '/exec/campaigns/current/results': ResultsRoute,
  '/interviews': InterviewListRoute,
  '/interviews/:interviewId': InterviewDetailRoute,
  '/exec/campaigns/current/schedule': SchedulePage,
  '/apply/:positionId': ApplyRoute,
  '/applications': OwnApplicationsRoute,
  '/applications/:applicationId': OwnApplicationRoute,
  '/notifications': NotificationsRoute,
};

function RequireRole({ role }) {
  const { session } = useAuth();
  const { pathname, search, hash } = useLocation();
  if (!session) {
    const query = new URLSearchParams({ next: pathname + search + hash });
    return <Navigate replace to={`/sign-in?${query}`} />;
  }
  if (role !== session.user.role) return <Navigate replace to={homes[session.user.role]} />;
  return <Outlet />;
}

function Layout() {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header>
        <Link className="brand" to="/">
          ClubFlow
        </Link>
        <nav aria-label="Main navigation">
          {session ? (
            <>
              <Link to={homes[session.user.role]}>Home</Link>
              {session.user.role === 'applicant' && <Link to="/notifications">Notifications</Link>}
              <button
                onClick={() =>
                  startTransition(() => {
                    signOut();
                    navigate('/', { replace: true });
                  })
                }
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/sign-in">Sign in</Link>
          )}
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}

function Workspace({ role, title, home }) {
  const { session } = useAuth();

  return (
    <section className="panel">
      <h1>{title}</h1>
      <p>Signed in as {session.user.email}.</p>
      {home ? (
        <nav aria-label="Workspace">
          {roleRoutes[role]
            .slice(1)
            .filter(([path]) => !path.includes(':'))
            .map(([path, label]) => (
              <Link key={path} to={path}>
                {label}
              </Link>
            ))}
        </nav>
      ) : (
        <>
          <p>This screen is awaiting feature integration.</p>
          <Link to={homes[role]}>Back to home</Link>
        </>
      )}
    </section>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<CampaignRoute />} />
          <Route path="/sign-in" element={<SignIn />} />
          {Object.entries(roleRoutes).map(([role, routes]) => (
            <Route key={role} element={<RequireRole role={role} />}>
              {routes.map(([path, title]) => {
                const Screen = screens[path];
                return (
                  <Route
                    key={path}
                    path={path}
                    element={
                      Screen ? (
                        <Screen />
                      ) : (
                        <Workspace role={role} title={title} home={path === homes[role]} />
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
