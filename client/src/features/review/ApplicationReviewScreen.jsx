import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/auth.jsx';
import { api } from '../../shared/api.js';
import {
  DataState,
  ErrorSummary,
  Failure,
  ScreeningStatus,
  formatDateTime,
} from '../campaign/FeatureUi.jsx';
import { fetchCvUrl } from './cvUrl.js';

const PAGE_SIZE = 10;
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

function ApplicationDrawer({ application, onUpdated, onClose }) {
  const { session } = useAuth();
  const id = application.id;
  const [detail, setDetail] = useState({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [cv, setCv] = useState({ state: 'loading' });
  const [note, setNote] = useState('');
  const [pending, setPending] = useState(false);
  const [actionError, setActionError] = useState(null);
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    setDetail({ state: 'loading' });
    setActionError(null);
    api(`/api/applications/${encodeURIComponent(id)}`, {
      token: session.token,
      signal: controller.signal,
    })
      .then((data) => {
        setDetail({ state: 'ready', app: data.application });
        setNote(data.application.reviewerNotes ?? '');
      })
      .catch((error) => {
        if (!controller.signal.aborted) setDetail({ state: 'error', error });
      });
    return () => controller.abort();
  }, [id, attempt, session.token]);

  useEffect(() => {
    const controller = new AbortController();
    let url = null;
    setCv({ state: 'loading' });
    fetchCvUrl(id, session.token, controller.signal)
      .then((objectUrl) => {
        if (controller.signal.aborted) {
          URL.revokeObjectURL(objectUrl);
          return;
        }
        url = objectUrl;
        setCv({ state: 'ready', url: objectUrl });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setCv({ state: 'error', message: error.message });
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, session.token]);

  async function act(body) {
    if (pending) return;
    setPending(true);
    setActionError(null);
    try {
      const data = await api(`/api/applications/${encodeURIComponent(id)}/review`, {
        token: session.token,
        method: 'PATCH',
        body,
      });
      onUpdated(data.application);
      setDetail((current) =>
        current.state === 'ready'
          ? { state: 'ready', app: { ...current.app, ...data.application } }
          : current,
      );
      if (body.reviewerNotes !== undefined) setNote(data.application.reviewerNotes ?? '');
    } catch (error) {
      setActionError(Failure(error));
    } finally {
      setPending(false);
    }
  }

  const current = application.status;
  return (
    <section className="tiene-drawer" aria-labelledby={`drawer-${id}`}>
      <h2 id={`drawer-${id}`} tabIndex={-1} ref={headingRef}>
        Application {id}: {application.applicant.fullName}
      </h2>
      <p>
        {application.position.title}, submitted {formatDateTime(application.submittedAt)}
      </p>
      <p>
        <ScreeningStatus status={current} />
      </p>

      {cv.state === 'loading' && <p role="status">Loading CV...</p>}
      {cv.state === 'error' && (
        <p className="tf-alert tf-alert-error" role="alert">
          {cv.message}
        </p>
      )}
      {cv.state === 'ready' && (
        <>
          <iframe
            className="tiene-cv"
            src={cv.url}
            title={`CV of ${application.applicant.fullName} for application ${id}`}
          />
          <p>
            <a className="tiene-button" href={cv.url} target="_blank" rel="noopener">
              Open CV in a new tab
            </a>
          </p>
        </>
      )}

      <DataState state={detail.state} error={detail.error} onRetry={() => setAttempt((n) => n + 1)}>
        {detail.state === 'ready' && (
          <section aria-labelledby={`statement-${id}`}>
            <h3 id={`statement-${id}`}>Motivation statement</h3>
            <p>{detail.app.motivation}</p>
          </section>
        )}
      </DataState>

      <ErrorSummary errors={actionError?.fields ?? {}} message={actionError?.message} />

      <div className="tiene-toolbar">
        <div>
          <label htmlFor={`note-${id}`}>Internal note (Executive only)</label>
          <textarea
            id={`note-${id}`}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            disabled={detail.state !== 'ready' || pending}
          />
          <button
            type="button"
            onClick={() => act({ reviewerNotes: note })}
            disabled={detail.state !== 'ready' || pending}
          >
            Save note
          </button>
        </div>
      </div>

      <div className="tiene-toolbar">
        <button
          type="button"
          onClick={() => act({ status: 'shortlisted' })}
          disabled={pending || current === 'shortlisted'}
        >
          Shortlist Candidate
        </button>
        <button
          type="button"
          onClick={() => act({ status: 'rejected' })}
          disabled={pending || current === 'rejected'}
        >
          Reject
        </button>
        <button type="button" onClick={onClose}>
          Close details
        </button>
      </div>
    </section>
  );
}

export function ApplicationReviewScreen({
  state,
  error,
  onRetry,
  noCampaign,
  applications,
  campaignId,
}) {
  const [rows, setRows] = useState(applications ?? []);
  useEffect(() => setRows(applications ?? []), [applications]);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('submittedAt-asc');
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);

  // Search runs over rows the API already returned, so each keystroke sends no request.
  useEffect(() => {
    const timer = setTimeout(() => setSearch(query.trim().toLowerCase()), 300);
    return () => clearTimeout(timer);
  }, [query]);
  useEffect(() => setPage(1), [search, status, sort]);

  const counts = useMemo(
    () => ({
      total: rows.length,
      submitted: rows.filter((row) => row.status === 'submitted').length,
      shortlisted: rows.filter((row) => row.status === 'shortlisted').length,
      rejected: rows.filter((row) => row.status === 'rejected').length,
    }),
    [rows],
  );

  const visible = useMemo(() => {
    const [key, direction] = sort.split('-');
    const sign = direction === 'desc' ? -1 : 1;
    const valueOf = (row) =>
      key === 'name'
        ? row.applicant.fullName
        : key === 'position'
          ? row.position.title
          : row.submittedAt;
    return rows
      .filter((row) => status === 'all' || row.status === status)
      .filter(
        (row) =>
          !search ||
          [row.id, row.applicant.fullName, row.position.title]
            .join(' ')
            .toLowerCase()
            .includes(search),
      )
      .sort((a, b) => String(valueOf(a)).localeCompare(String(valueOf(b))) * sign);
  }, [rows, search, status, sort]);

  const pages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const pageRows = visible.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const selected = rows.find((row) => row.id === selectedId) ?? null;

  function onUpdated(updated) {
    setRows((current) =>
      current.map((row) => (row.id === updated.id ? { ...row, status: updated.status } : row)),
    );
  }

  return (
    <section className="panel tiene-screen">
      <h1>Application review</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={noCampaign || rows.length === 0}
        emptyMessage="No applications have been submitted yet."
      >
        <ul className="tiene-stats" aria-label="Application counts">
          <li>Total: {counts.total}</li>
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
                onUpdated={onUpdated}
                onClose={() => setSelectedId(null)}
              />
            </aside>
          )}
        </div>
      </DataState>
    </section>
  );
}
