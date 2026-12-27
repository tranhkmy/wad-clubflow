import { useMyApplicationsList } from './useMyApplicationsList.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { DataState, Field, ScreeningStatus } from '../../components/FeatureUi.jsx';
import '../../styles/campaign.css';
import { ResultLabel, InterviewLabel } from '../../components/applicant/ApplicationLabels.jsx';
const ownHref = (id) => `/applications/${encodeURIComponent(id)}`;
export function MyApplications({
  applications = [],
  state = 'ready',
  error,
  onRetry,
  applicationHref = ownHref,
}) {
  const {
    prefix,
    search,
    setSearch,
    filter,
    setFilter,
    setPage,
    filtered,
    pages,
    currentPage,
    visible,
  } = useMyApplicationsList({ applications: applications });
  const hasSearch = search.trim().length > 0;
  return (
    <section className="thuy-feature tf-stack cf-daisy">
      <header>
        <p className="tf-eyebrow">Applicant</p>
        <h1>My applications</h1>
        <Link className="tf-link-button" to="/recruitment">
          Browse positions
        </Link>
        <p className="tf-lead">
          Each position has a separate application. A shortlist means you passed CV screening; it
          does not confirm an interview or mean you have been accepted.
        </p>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!applications.length}
        emptyMessage="You have no applications yet."
      >
        <p>
          {applications.length} application{applications.length === 1 ? '' : 's'} · Times in
          Asia/Saigon
        </p>
        <div className="tf-grid tf-grid-two tf-application-filters">
          <Field prefix={prefix} name="search" label="Search your applications">
            {(props) => (
              <input
                {...props}
                type="search"
                className="cfui-input"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
              />
            )}
          </Field>
          <Field prefix={prefix} name="status" label="Screening status">
            {(props) => (
              <select
                {...props}
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(0);
                }}
              >
                <option value="all">All statuses</option>
                <option value="submitted">Submitted</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
              </select>
            )}
          </Field>
        </div>
        <div role="status">
          {hasSearch && (
            <p>
              {filtered.length} matching application{filtered.length === 1 ? '' : 's'}
            </p>
          )}
        </div>
        {!filtered.length ? (
          <p className="tf-alert cfui-alert" role="status">
            No applications match your search and filter.
          </p>
        ) : (
          <div
            className="tf-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Your applications table"
          >
            <table className="cfui-table">
              <caption>Application status by position</caption>
              <thead>
                <tr>
                  <th scope="col">Application</th>
                  <th scope="col">Position and campaign</th>
                  <th scope="col">CV screening</th>
                  <th scope="col">Confirmed interview</th>
                  <th scope="col">Published result</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">
                      <Link className="tf-link-button cfui-btn" to={applicationHref(a.id)}>
                        {a.id}
                      </Link>
                    </th>
                    <td>
                      {a.position.title}
                      <br />
                      <span className="tf-hint">{a.campaignName}</span>
                    </td>
                    <td>
                      <ScreeningStatus status={a.status} />
                    </td>
                    <td>
                      <InterviewLabel interview={a.interview} />
                    </td>
                    <td>
                      <ResultLabel result={a.result} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filtered.length > 0 && (
          <nav className="tf-actions" aria-label="Application pages">
            <button
              className="cfui-btn"
              type="button"
              disabled={currentPage === 0}
              onClick={() => setPage(currentPage - 1)}
            >
              Previous
            </button>
            <span aria-live="polite">
              Page {currentPage + 1} of {pages}
            </span>
            <button
              className="cfui-btn"
              type="button"
              disabled={currentPage + 1 >= pages}
              onClick={() => setPage(currentPage + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </DataState>
    </section>
  );
}
