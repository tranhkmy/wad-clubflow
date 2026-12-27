import React, { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { homes, useAuth } from '../../context/AuthContext.jsx';
import { ProfileMenu } from '../ProfileMenu.jsx';
import { roleRoutes } from '../../app/routes.js';
import '../../styles/workspace.css';
import '../../styles/workspace-layout.css';

const workflow = [
  { links: [roleRoutes.executive[1]] },
  { links: [roleRoutes.executive[3], roleRoutes.executive[5]], label: 'Application Review' },
  { links: [roleRoutes.executive[4], roleRoutes.executive[2]], label: 'Interview Scheduling' },
];
export function WorkspaceLayout() {
  const { session } = useAuth();
  const { pathname } = useLocation();
  useEffect(() => {
    const route = Object.values(roleRoutes)
      .flat()
      .find(([path]) => path === pathname);
    document.title = `${route?.[1] || 'Workspace'} · ClubFlow`;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  const executive = session?.user.role === 'executive';
  const currentGroup = workflow.find(({ links }) => links.some(([path]) => path === pathname));
  const secondary = executive
    ? [roleRoutes.executive[0], ...(currentGroup?.links.length > 1 ? currentGroup.links : [])]
    : (roleRoutes[session?.user.role] || []).filter(([path]) => !path.includes(':'));
  return (
    <div className="cf-workspace">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="cf-workspace-header">
        <div>
          <Link className="cf-workspace-brand" to={session ? homes[session.user.role] : '/'}>
            clubflow
          </Link>
          <span>
            {session?.user.name} · {session?.user.role}
          </span>
        </div>
        <nav aria-label="Account navigation">
          <Link to="/recruitment">Public recruitment</Link>
          <ProfileMenu />
        </nav>
      </header>
      {executive && (
        <nav className="cf-workflow" aria-label="Recruitment workflow">
          {workflow.map(({ links, label }, index) => {
            const [[to, defaultLabel]] = links;
            return (
              <Link
                key={to}
                to={to}
                aria-current={
                  currentGroup?.links === links
                    ? pathname === to
                      ? 'page'
                      : 'location'
                    : undefined
                }
              >
                <span aria-hidden="true">0{index + 1}</span>
                {label ?? defaultLabel}
              </Link>
            );
          })}
        </nav>
      )}
      {session && (
        <nav className="cf-workspace-secondary" aria-label="Workspace navigation">
          {secondary.map(([to, label]) => (
            <NavLink key={to} end to={to}>
              {label}
            </NavLink>
          ))}
        </nav>
      )}
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
