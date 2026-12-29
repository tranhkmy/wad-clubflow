import { displayName } from '../../utils/displayName.js';
import Archive from 'lucide-react/icons/archive';
import React, { useEffect } from 'react';
import LayoutDashboard from 'lucide-react/icons/layout-dashboard';
import Megaphone from 'lucide-react/icons/megaphone';
import ClipboardList from 'lucide-react/icons/clipboard-list';
import CalendarDays from 'lucide-react/icons/calendar-days';
import Settings2 from 'lucide-react/icons/settings-2';
import Award from 'lucide-react/icons/award';
import Bell from 'lucide-react/icons/bell';
import MessagesSquare from 'lucide-react/icons/messages-square';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { homes, useAuth } from '../../context/AuthContext.jsx';
import { ProfileMenu } from '../ProfileMenu.jsx';
import { roleRoutes } from '../../app/routes.js';
import { initials } from '../overview/Recruitment.jsx';
import '../../styles/workspace.css';
import '../../styles/workspace-layout.css';
import '../../styles/redesign.css';
import '../../styles/campaign.css';
import '../../styles/overview.css';
import '../../styles/owned-page-layout.css';

const { executive } = roleRoutes;
const icons = {
  '/exec': LayoutDashboard,
  '/exec/campaigns/history': Archive,
  '/interviewer': LayoutDashboard,
  '/interviewer/history': Archive,
  '/applications': ClipboardList,
  '/notifications': Bell,
  '/interviews': MessagesSquare,
  '/exec/campaigns/current': Megaphone,
  '/exec/campaigns/current/applications': ClipboardList,
  '/exec/campaigns/current/schedule': CalendarDays,
  '/exec/campaigns/current/interview-setup': Settings2,
  '/exec/campaigns/current/results': Award,
};
const steps = [
  [executive[1], 'Campaign'],
  [executive[3], 'Applications', 'Application Review'],
  [executive[4], 'Schedule', 'Interview Scheduling'],
];
function item([path, title], label = title, accessible) {
  const Icon = icons[path];
  return (
    <NavLink key={path} to={path} end aria-label={accessible}>
      {Icon && <Icon size={18} aria-hidden="true" />}
      {label}
    </NavLink>
  );
}
export function WorkspaceLayout() {
  const { session } = useAuth();
  const { pathname } = useLocation();
  const role = session?.user.role;
  const isExec = role === 'executive';
  const route = roleRoutes[role]?.find(([path]) => path === pathname);
  useEffect(() => {
    document.title = (route?.[1] || 'Workspace') + ' · ClubFlow';
    document
      .querySelector('#workspace-links [aria-current]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, route]);
  return (
    <div className="cf-workspace redesign workspace-theme">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="top">
        <div className="topin">
          <Link className="brand" to={role ? homes[role] : '/'}>
            <span className="mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            clubflow
          </Link>
          <nav id="workspace-links" className="nav" aria-label="Workspace navigation">
            {isExec ? (
              <>
                {item(executive[0])}
                <nav className="contents!" aria-label="Recruitment workflow">
                  {steps.map((args) => item(...args))}
                </nav>
                {item(executive[2])}
                {item(executive[5])}
                {item(executive[6])}
              </>
            ) : (
              roleRoutes[role]?.filter(([path]) => !path.includes(':')).map((entry) => item(entry))
            )}
          </nav>
          <div className="user">
            <div className="identity">
              <b>{displayName(session?.user)}</b>
              <small>{role}</small>
            </div>
            <ProfileMenu initials={initials(displayName(session?.user))} />
          </div>
        </div>
      </header>
      <main id="main" className="layout" tabIndex={-1}>
        {isExec && route && (
          <div className="crumb">
            {pathname === '/exec' ? 'Recruitment workspace' : 'Recruitment'} /{' '}
            <span>{route[1]}</span>
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
