import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DataState,
  Failure,
  Field,
  ScreeningStatus,
  formatDateTime,
} from '../campaign/FeatureUi.jsx';
import '../campaign/features.css';

const ownHref = (id) => `/applications/${encodeURIComponent(id)}`;
function ResultLabel({ result }) {
  return (
    <>
      {result?.decision === 'pass'
        ? 'Pass'
        : result?.decision === 'fail'
          ? 'Fail'
          : 'No published result'}
    </>
  );
}
function InterviewLabel({ interview }) {
  return interview ? (
    <>
      {formatDateTime(interview.startsAt)} – {formatDateTime(interview.endsAt)}
      <br />
      {interview.room?.name}
    </>
  ) : (
    <>No confirmed interview</>
  );
}

export function MyApplications({
  applications = [],
  state = 'ready',
  error,
  onRetry,
  applicationHref = ownHref,
}) {
  const prefix = useId();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(0);
  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return applications.filter(
      (a) =>
        (filter === 'all' || a.status === filter) &&
        (!query ||
          `${a.id} ${a.position.title} ${a.campaignName}`.toLocaleLowerCase().includes(query)),
    );
  }, [applications, filter, search]);
  const pages = Math.max(1, Math.ceil(filtered.length / 5));
  const currentPage = Math.min(page, pages - 1);
  const visible = filtered.slice(currentPage * 5, currentPage * 5 + 5);
  return (
    <section className="thuy-feature tf-stack">
      <header>
        <p className="tf-eyebrow">Applicant</p>
        <h1>My applications</h1>
        <p className="tf-lead">
          Each application has its own screening status, confirmed interview and published result.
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
          {applications.length} application{applications.length === 1 ? '' : 's'}
        </p>
        <div className="tf-grid tf-grid-two">
          <Field prefix={prefix} name="search" label="Search your applications">
            {(props) => (
              <input
                {...props}
                type="search"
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
        {!filtered.length ? (
          <p className="tf-alert" role="status">
            No applications match your search and filter.
          </p>
        ) : (
          <div
            className="tf-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Your applications table"
          >
            <table>
              <caption>
                {filtered.length} matching application{filtered.length === 1 ? '' : 's'}; times in
                Asia/Saigon
              </caption>
              <thead>
                <tr>
                  <th scope="col">Application</th>
                  <th scope="col">Position and campaign</th>
                  <th scope="col">Screening</th>
                  <th scope="col">Interview</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">
                      <Link className="tf-link-button" to={applicationHref(a.id)}>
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

export function ApplicationDetail({
  application,
  state = 'ready',
  error,
  onRetry,
  onOpenCv,
  applicationsHref = '/applications',
}) {
  const [cvBusy, setCvBusy] = useState(false);
  const [cvError, setCvError] = useState('');
  const pending = useRef(false);
  useEffect(() => {
    setCvError('');
  }, [application?.id]);
  async function openCv() {
    if (pending.current || !onOpenCv || !application) return;
    pending.current = true;
    setCvBusy(true);
    setCvError('');
    try {
      await onOpenCv(application.id);
    } catch (error) {
      setCvError(Failure(error).message);
    } finally {
      pending.current = false;
      setCvBusy(false);
    }
  }
  return (
    <section className="thuy-feature tf-stack">
      <header>
        <p className="tf-eyebrow">My application</p>
        <h1>{application ? `Application ${application.id}` : 'Application details'}</h1>
        <Link className="tf-link-button" to={applicationsHref}>
          Back to my applications
        </Link>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!application}
        emptyMessage="This application is unavailable."
      >
        {application && (
          <>
            <section className="tf-card">
              <h2>{application.position.title}</h2>
              <p>{application.campaignName}</p>
              <ScreeningStatus status={application.status} />
              <p>Submitted {formatDateTime(application.submittedAt)} (Asia/Saigon)</p>
            </section>
            <section className="tf-card">
              <h2>Student information</h2>
              <dl>
                <dt>Full name</dt>
                <dd>{application.applicant.fullName}</dd>
                <dt>Student ID</dt>
                <dd>{application.applicant.studentId}</dd>
                <dt>Email</dt>
                <dd>{application.applicant.email}</dd>
              </dl>
            </section>
            <section className="tf-card">
              <h2>CV and motivation</h2>
              <p>
                {application.cv.fileName} ({Math.ceil(application.cv.sizeBytes / 1024)} KB)
              </p>
              {onOpenCv && (
                <button type="button" disabled={cvBusy} onClick={openCv}>
                  {cvBusy ? 'Opening CV…' : 'Open CV'}
                </button>
              )}
              {cvError && (
                <p className="tf-field-error" role="alert">
                  {cvError}
                </p>
              )}
              <h3>Motivation statement</h3>
              <p className="tf-prose">{application.motivation}</p>
            </section>
            <div className="tf-grid tf-grid-two">
              <section className="tf-card">
                <h2>Interview</h2>
                <p>
                  <InterviewLabel interview={application.interview} />
                </p>
                {application.interview && <p>Times are shown in Asia/Saigon (UTC+07:00).</p>}
              </section>
              <section className="tf-card">
                <h2>Final result</h2>
                <p>
                  <ResultLabel result={application.result} />
                </p>
                {application.result && (
                  <p>Published {formatDateTime(application.result.publishedAt)} (Asia/Saigon)</p>
                )}
              </section>
            </div>
          </>
        )}
      </DataState>
    </section>
  );
}

export function ApplicantNotifications({
  notifications = [],
  state = 'ready',
  error,
  onRetry,
  applicationHref = ownHref,
}) {
  return (
    <section className="thuy-feature tf-stack">
      <header>
        <p className="tf-eyebrow">Applicant</p>
        <h1>Notifications</h1>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!notifications.length}
        emptyMessage="You have no notifications."
      >
        <ul className="tf-notifications tf-stack">
          {notifications.map((n) => (
            <li key={n.id} className="tf-card">
              <p>{n.message}</p>
              <p className="tf-hint">{formatDateTime(n.createdAt)} (Asia/Saigon)</p>
              <Link className="tf-link-button" to={applicationHref(n.applicationId)}>
                View application {n.applicationId}
              </Link>
            </li>
          ))}
        </ul>
      </DataState>
    </section>
  );
}
