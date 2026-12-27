import { buttonVariants } from '@heroui/styles';
import { Button as HeroButton } from '@heroui/react';
import { useApplicationDetail } from './useApplicationDetail.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { DataState, ScreeningStatus, formatDateTime } from '../../components/FeatureUi.jsx';
import '../../styles/campaign.css';
import '../../styles/owned-page-layout.css';
import { ResultLabel, InterviewLabel } from '../../components/applicant/ApplicationLabels.jsx';

export function ApplicationDetail({
  application,
  state = 'ready',
  error,
  onRetry,
  onOpenCv,
  applicationsHref = '/applications',
}) {
  const { cvBusy, cvError, openCv } = useApplicationDetail({
    application: application,
    onOpenCv: onOpenCv,
  });
  return (
    <section className="thuy-feature tf-stack tf-application-detail">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1>{application ? `Application ${application.id}` : 'Application details'}</h1>
        <Link className={buttonVariants({ variant: 'outline' })} to={applicationsHref}>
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
          <div className="tf-detail-content">
            <section className="tf-card">
              <h2>{application.position.title}</h2>
              <p>{application.campaignName}</p>
              <p>
                CV screening: <ScreeningStatus status={application.status} />
              </p>
              <p>Submitted {formatDateTime(application.submittedAt)} (Asia/Saigon)</p>
            </section>
            <div className="tf-grid tf-grid-two">
              <section className="tf-card">
                <h2>Interview{application.interview ? ' (Asia/Saigon)' : ''}</h2>
                <p>
                  <InterviewLabel interview={application.interview} />
                </p>
              </section>
              <section className="tf-card">
                <h2>Published result</h2>
                <p>
                  <ResultLabel result={application.result} />
                </p>
                {application.result && (
                  <p>Published {formatDateTime(application.result.publishedAt)} (Asia/Saigon)</p>
                )}
              </section>
            </div>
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
                <HeroButton type="button" isDisabled={cvBusy} onPress={openCv}>
                  {cvBusy ? 'Opening CV…' : 'Open CV'}
                </HeroButton>
              )}
              {cvError && (
                <p className="tf-field-error" role="alert">
                  {cvError}
                </p>
              )}
              <h3>Motivation statement</h3>
              <p className="tf-prose">{application.motivation}</p>
            </section>
          </div>
        )}
      </DataState>
    </section>
  );
}
