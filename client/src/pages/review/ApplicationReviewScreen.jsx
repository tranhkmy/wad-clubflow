import { useApplicationReview } from './useApplicationReview.js';
import React from 'react';
import { Link } from 'react-router-dom';

import { DataState, ScreeningStatus, formatDateTime } from '../../components/FeatureUi.jsx';

const statusOptions = [
  ['all', 'All statuses'],
  ['submitted', 'Submitted'],
  ['shortlisted', 'Shortlisted'],
  ['rejected', 'Rejected'],
];
const sortOptions = [
  ['submittedAt-asc', 'Submitted, oldest first'],
  ['submittedAt-desc', 'Submitted, newest first'],
  ['name-asc', 'Applicant name, A to Z'],
  ['position-asc', 'Position, A to Z'],
];

function csvCell(value) {
  const text = String(value ?? '');
  const plain = /^[=+\-@\t\r\n]/.test(text) ? `'${text}` : text;
  return `"${plain.replaceAll('"', '""')}"`;
}

// Exports the rows currently shown by the filters. Only the safe summary columns are included.
function exportCsv(rows, campaignId) {
  const lines = [
    ['Application', 'Applicant', 'Position', 'Submitted', 'Status'],
    ...rows.map((row) => [
      row.id,
      row.applicant.fullName,
      row.position.title,
      row.submittedAt,
      row.status,
    ]),
  ];
  const url = URL.createObjectURL(
    new Blob([lines.map((line) => line.map(csvCell).join(',')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: `${campaignId ?? 'campaign'}-applications.csv`,
  });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

import { ApplicationDrawer } from '../../components/review/ApplicationDrawer.jsx';
export function ApplicationReviewScreen({
  state,
  error,
  onRetry,
  noCampaign,
  applications,
  campaignId,
  readOnly = false,
}) {
  const {
    rows,
    query,
    setQuery,
    status,
    setStatus,
    sort,
    setSort,
    setPage,
    selectedId,
    setSelectedId,
    counts,
    visible,
    pages,
    currentPage,
    pageRows,
    selected,
    onUpdated,
  } = useApplicationReview({ applications: applications });
  return (
    <section className="panel tiene-screen">
      <h1>Application review</h1>
      <p>
        Review each position application separately. Shortlisting passes CV screening; it does not
        publish a final result.
      </p>
      {readOnly && (
        <p className="tf-alert" role="status">
          The schedule is confirmed. Applications and internal notes are read-only.
        </p>
      )}
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={noCampaign || rows.length === 0}
        emptyMessage="No applications have been submitted yet."
      >
        <ul className="tiene-stats" aria-label="Application counts">
          <li>Total: {counts.total}</li>
          <li>Applicants: {counts.applicants}</li>
          <li>Submitted: {counts.submitted}</li>
          <li>Shortlisted: {counts.shortlisted}</li>
          <li>Rejected: {counts.rejected}</li>
        </ul>

        <div className="tiene-toolbar" role="search">
          <div>
            <label htmlFor="review-search">Search applicant, position or ID</label>
            <input
              id="review-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="review-status">Status</label>
            <select
              id="review-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {statusOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="review-sort">Sort by</label>
            <select id="review-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              {sortOptions.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => exportCsv(visible, campaignId)}
            disabled={visible.length === 0}
          >
            Export CSV
          </button>
        </div>

        <div className="tiene-split">
          <div className="tiene-screen">
            {visible.length === 0 ? (
              <p className="tf-alert">No applications match these filters.</p>
            ) : (
              <>
                <div className="tiene-scroll">
                  <table className="tiene-table">
                    <caption>Applications, {visible.length} shown</caption>
                    <thead>
                      <tr>
                        <th scope="col">Application</th>
                        <th scope="col">Applicant</th>
                        <th scope="col">Position</th>
                        <th scope="col">Submitted</th>
                        <th scope="col">Status</th>
                        <th scope="col">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageRows.map((row) => (
                        <tr key={row.id}>
                          <td>{row.id}</td>
                          <td>{row.applicant.fullName}</td>
                          <td>{row.position.title}</td>
                          <td>{formatDateTime(row.submittedAt)}</td>
                          <td>
                            <ScreeningStatus status={row.status} />
                          </td>
                          <td>
                            <button
                              type="button"
                              id={`review-application-${row.id}`}
                              onClick={() => setSelectedId(row.id)}
                              aria-label={`Open application ${row.id}`}
                              aria-pressed={selectedId === row.id}
                            >
                              Open
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <nav aria-label="Pagination" className="tiene-toolbar">
                  <button
                    type="button"
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                  >
                    Previous
                  </button>
                  <span>
                    Page {currentPage} of {pages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage >= pages}
                  >
                    Next
                  </button>
                </nav>
              </>
            )}
            <p>
              {counts.shortlisted >= 1 ? (
                <Link className="tiene-button" to="/exec/campaigns/current/schedule">
                  Continue to Interview Scheduling
                </Link>
              ) : (
                'Shortlist at least one application to continue to Interview Scheduling.'
              )}
            </p>
          </div>

          {selected && (
            <aside aria-label="Application details">
              <ApplicationDrawer
                key={selected.id}
                application={selected}
                readOnly={readOnly}
                onUpdated={onUpdated}
                onClose={() => {
                  setSelectedId(null);
                  requestAnimationFrame(() =>
                    document.getElementById(`review-application-${selected.id}`)?.focus(),
                  );
                }}
              />
            </aside>
          )}
        </div>
      </DataState>
    </section>
  );
}
