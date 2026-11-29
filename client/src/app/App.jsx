import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';

function SetupPage() {
  return (
    <section aria-labelledby="setup-title">
      <h1 id="setup-title">ClubFlow PA3 setup</h1>
      <p>The React development scaffold is ready.</p>
      <p>Campaign, applicant and interviewer features will be connected after the API contract and mock are ready.</p>
      <p>This page checks the development setup. It does not display campaign data or provide sign-in.</p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p>This address is not available.</p>
      <Link to="/">Return to setup</Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header>
        <nav aria-label="Main"><Link to="/">ClubFlow</Link></nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<SetupPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
