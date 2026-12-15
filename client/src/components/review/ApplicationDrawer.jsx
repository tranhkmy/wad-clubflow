import { useApplicationDrawer } from '../../pages/review/useApplicationDrawer.js';
import React from 'react';

import { DataState, ErrorSummary, ScreeningStatus, formatDateTime } from '../FeatureUi.jsx';

export function ApplicationDrawer({ application, onUpdated, onClose, readOnly = false }) {
  const {
    id,
    detail,
    setAttempt,
    cv,
    note,
    setNote,
    pending,
    actionError,
    headingRef,
    act,
    current,
  } = useApplicationDrawer({ application: application, onUpdated: onUpdated, readOnly });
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
            disabled={detail.state !== 'ready' || pending || readOnly}
          />
          <button
            type="button"
            onClick={() => act({ reviewerNotes: note })}
            disabled={detail.state !== 'ready' || pending || readOnly}
          >
            Save note
          </button>
        </div>
      </div>

      <div className="tiene-toolbar">
        <button
          type="button"
          onClick={() => act({ status: 'shortlisted' })}
          disabled={pending || readOnly || detail.state !== 'ready' || current === 'shortlisted'}
        >
          Shortlist Candidate
        </button>
        <button
          type="button"
          onClick={() => act({ status: 'rejected' })}
          disabled={pending || readOnly || detail.state !== 'ready' || current === 'rejected'}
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
