import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { homes, useAuth } from '../../context/AuthContext.jsx';
import { ProfileMenu } from '../ProfileMenu.jsx';
import { PublicCampaignProvider } from '../../context/PublicCampaignContext.jsx';
import { Container } from './Ui.jsx';
import '../../styles/public.css';

const links = [
  ['/', 'Home'],
  ['/recruitment', 'Recruitment'],
  ['/about', 'About Us'],
];
function NavigationLinks({ onNavigate }) {
  const { session } = useAuth();
  const staff = session && ['executive', 'interviewer'].includes(session.user.role);
  return links.map(([to, label], index) => (
    <NavLink
      key={to}
      to={staff && index === 0 ? homes[session.user.role] : to}
      end={index === 0}
      onClick={onNavigate}
    >
      {staff && index === 0 ? 'Overview' : label}
    </NavLink>
  ));
}
export function MobileNavigation({ open, onClose, onEscape }) {
  return (
    <nav
      id="cf-mobile-navigation"
      className="cf-mobile-navigation"
      aria-label="Mobile primary navigation"
      hidden={!open}
      onKeyDown={onEscape}
    >
      <NavigationLinks onNavigate={onClose} />
    </nav>
  );
}
export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  function escape(event) {
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.current?.focus();
    }
  }
  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)');
    const close = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', close);
    return () => media.removeEventListener('change', close);
  }, []);
  return (
    <header className="cf-header" onKeyDown={escape}>
      <Container className="cf-navbar">
        <Link className="cf-brand" to="/" aria-label="ClubFlow home">
          <span className="cf-brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          clubflow
        </Link>
        <nav className="cf-desktop-navigation" aria-label="Primary navigation">
          <NavigationLinks />
        </nav>
        <div className="cf-nav-actions">
          <span className="cf-mobile-toggle">
            <button
              ref={toggle}
              type="button"
              className="cf-icon-button"
              aria-expanded={open}
              aria-controls="cf-mobile-navigation"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen(!open)}
            >
              <span aria-hidden="true">{open ? '×' : '☰'}</span>
            </button>
          </span>
          <ProfileMenu />
        </div>
      </Container>
      <MobileNavigation
        key={pathname}
        open={open}
        onClose={() => setOpen(false)}
        onEscape={escape}
      />
    </header>
  );
}
export function Footer() {
  return (
    <footer className="cf-footer">
      <Container>
        <div className="cf-footer-top">
          <div>
            <Link className="cf-brand" to="/">
              clubflow
              <span className="cf-footer-spark" aria-hidden="true">
                ✳
              </span>
            </Link>
            <p>
              A little curiosity.
              <br />A whole lot of possibility.
            </p>
          </div>
          <div className="cf-footer-links">
            <p>Make yourself at home.</p>
            <Link to="/">Home</Link>
            <Link to="/recruitment">Recruitment</Link>
            <Link to="/about">About Us</Link>
          </div>
          <div className="cf-footer-links">
            <p>Your next chapter</p>
            <Link to="/login">
              Sign in to ClubFlow <span aria-hidden="true">↗</span>
            </Link>
            <span>One club. Plenty of ways to belong.</span>
          </div>
        </div>
        <div className="cf-footer-bottom">
          <span>© {new Date().getFullYear()} ClubFlow</span>
          <span>Made for student communities.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </Container>
    </footer>
  );
}
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const titles = {
      '/': 'Find your people',
      '/recruitment': 'Recruitment',
      '/about': 'About Us',
      '/login': 'Sign in',
      '/sign-in': 'Sign in',
    };
    document.title = `${titles[pathname] || 'Welcome'} · ClubFlow`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
    const elements = document.querySelectorAll('.cf-reveal');
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('cf-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    elements.forEach((element) => {
      element.classList.add('cf-reveal-ready');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
export function PublicLayout() {
  const { pathname } = useLocation();
  return (
    <PublicCampaignProvider>
      <div className={pathname === '/' ? 'cf-public' : 'cf-public cf-compact'} id="top">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar key={pathname} />
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <RouteEffects />
      </div>
    </PublicCampaignProvider>
  );
}
