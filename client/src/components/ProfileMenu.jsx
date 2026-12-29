import { displayName } from '../utils/displayName.js';
import React, { startTransition, useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { homes, useAuth } from '../context/AuthContext.jsx';
import '../styles/profile-menu.css';

function ProfileMenuContent({ initials }) {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const panelId = useId();
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return (
    <div
      className="cf-profile"
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        className="cf-profile-toggle"
        type="button"
        ref={toggle}
        aria-label="Profile"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {initials || (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
          </svg>
        )}
      </button>
      <div id={panelId} className="cf-profile-panel" hidden={!open}>
        <h2>{session ? displayName(session.user) : 'Welcome to ClubFlow'}</h2>
        {session ? (
          <>
            <p>
              {session.user.email}
              <br />
              <strong>{session.user.role}</strong>
            </p>
            {initials && <Link to="/recruitment">Public recruitment ↗</Link>}
            <Link to={homes[session.user.role]}>
              My workspace <span aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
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
          <>
            <p>Browse recruitment freely. Sign in to use your account’s features.</p>
            <Link to="/login">Sign in</Link>
          </>
        )}
      </div>
    </div>
  );
}
export function ProfileMenu({ initials }) {
  const location = useLocation();
  return <ProfileMenuContent initials={initials} key={location.key} />;
}
