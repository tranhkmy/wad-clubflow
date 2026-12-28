import { ProfileBand } from '../RecordUi.jsx';
import { LoadingState } from '../LoadingState.jsx';
import X from 'lucide-react/icons/x';
import { buttonVariants } from '@heroui/styles';
import { Button as HeroButton } from '@heroui/react/button';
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
      <div className="drawer-heading">
        <h2 id={`drawer-${id}`} tabIndex={-1} ref={headingRef}>
          Application {id}
        </h2>
        <HeroButton
          variant="ghost"
          type="button"
          isIconOnly
          aria-label="Close details"
          title="Close details"
          onPress={onClose}
        >
          <X size={18} aria-hidden="true" />
        </HeroButton>
      </div>
      <ProfileBand
        name={application.applicant.fullName}
        subtitle={application.position.title}
        meta={'Submitted ' + formatDateTime(application.submittedAt)}
      >
        <ScreeningStatus status={current} />
      </ProfileBand>
      {cv.state === 'loading' && <LoadingState variant="compact" label="Loading CV…" />}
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
            <a
              className={buttonVariants({ variant: 'outline' })}
              href={cv.url}
              target="_blank"
              rel="noopener"
            >
              Open CV in a new tab
            </a>
          </p>
        </>
      )}

      <DataState state={detail.state} error={detail.error} onRetry={() => setAttempt((n) => n + 1)}>
        {detail.state === 'ready' && (
          <section aria-labelledby={`statement-${id}`}>
            <h3 id={`statement-${id}`}>Motivation statement</h3>
            <p className="record-notes">{detail.app.motivation}</p>
          </section>
        )}
      </DataState>

      <ErrorSummary errors={actionError?.fields ?? {}} message={actionError?.message} />

      <div className="review-note">
        <label htmlFor={`note-${id}`}>Internal note (Executive only)</label>
        <textarea
          id={`note-${id}`}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          disabled={detail.state !== 'ready' || pending || readOnly}
        />
        <HeroButton
          variant="outline"
          size="sm"
          type="button"
          onPress={() => act({ reviewerNotes: note })}
          isDisabled={detail.state !== 'ready' || pending || readOnly}
        >
          Save note
        </HeroButton>
      </div>

      <div className="review-actions">
        <HeroButton
          type="button"
          onPress={() => act({ status: 'shortlisted' })}
          isDisabled={pending || readOnly || detail.state !== 'ready' || current === 'shortlisted'}
        >
          Shortlist Candidate
        </HeroButton>
        <HeroButton
          variant="danger-soft"
          type="button"
          onPress={() => act({ status: 'rejected' })}
          isDisabled={pending || readOnly || detail.state !== 'ready' || current === 'rejected'}
        >
          Reject
        </HeroButton>
      </div>
    </section>
  );
}
