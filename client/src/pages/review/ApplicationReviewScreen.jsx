import Inbox from 'lucide-react/icons/inbox';
import { buttonVariants } from '@heroui/styles';
import { Metrics } from '../../components/overview/Recruitment.jsx';
import { useLocation } from 'react-router-dom';
import { Button as HeroButton } from '@heroui/react/button';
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
  const { state: navState } = useLocation();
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
  } = useApplicationReview({ applications, initialId: navState?.reviewId });
  return (
    <section className="review-page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>Application review</h1>
        {counts.shortlisted >= 1 && (
          <Link
            className={buttonVariants({ variant: 'outline' })}
            to="/exec/campaigns/current/schedule"
          >
            Continue to Interview Scheduling
          </Link>
        )}
      </div>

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
        emptyFallback={
          <div className="record-panel review-empty">
            <span className="record-icon">
              <Inbox size={26} aria-hidden="true" />
            </span>
            <div role="status">
              <h2>Your review queue is empty</h2>
              <p>No applications have been submitted yet.</p>
            </div>
            <Link
              to="/exec/campaigns/current"
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Campaign settings
            </Link>
          </div>
        }
      >
        <Metrics
          items={[
            ['Total applications', counts.total, 'Applicants: ' + counts.applicants],
            ['Awaiting review', counts.submitted, 'Submitted applications'],
            ['Shortlisted', counts.shortlisted, counts.rejected + ' rejected'],
          ]}
        />
        <div className="tabs">
          {statusOptions.map(([key, title]) => (
            <HeroButton
              size="sm"
              type="button"
              key={key}
              variant={status === key ? 'primary' : 'ghost'}
              aria-pressed={status === key}
              onPress={() => setStatus(key)}
            >
              {key === 'all' ? 'All' : title}
              <span className="count">{key === 'all' ? counts.total : counts[key]}</span>
            </HeroButton>
          ))}
        </div>

        <div className="card">
          <div className="tiene-toolbar toolbar" role="search">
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
              <label htmlFor="review-sort">Sort by</label>
              <select
                id="review-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                {sortOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <HeroButton
              variant="secondary"
              type="button"
              onPress={() => exportCsv(visible, campaignId)}
              isDisabled={visible.length === 0}
            >
              Export CSV
            </HeroButton>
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
                            <td data-label="Application">{row.id}</td>
                            <td data-label="Applicant">{row.applicant.fullName}</td>
                            <td data-label="Position">{row.position.title}</td>
                            <td data-label="Submitted">{formatDateTime(row.submittedAt)}</td>
                            <td data-label="Status">
                              <ScreeningStatus status={row.status} />
                            </td>
                            <td data-label="Details">
                              <HeroButton
                                type="button"
                                variant={selectedId === row.id ? 'primary' : 'outline'}
                                size="sm"
                                id={`review-application-${row.id}`}
                                onPress={() => setSelectedId(row.id)}
                                aria-label={`Open application ${row.id}`}
                                aria-pressed={selectedId === row.id}
                              >
                                Open
                              </HeroButton>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <nav aria-label="Pagination" className="tiene-toolbar">
                    <HeroButton
                      variant="secondary"
                      type="button"
                      onPress={() => setPage(currentPage - 1)}
                      isDisabled={currentPage <= 1}
                    >
                      Previous
                    </HeroButton>
                    <span>
                      Page {currentPage} of {pages}
                    </span>
                    <HeroButton
                      variant="secondary"
                      type="button"
                      onPress={() => setPage(currentPage + 1)}
                      isDisabled={currentPage >= pages}
                    >
                      Next
                    </HeroButton>
                  </nav>
                </>
              )}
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
        </div>
      </DataState>
    </section>
  );
}
