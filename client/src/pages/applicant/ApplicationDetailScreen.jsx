import { InterviewLabel, DecisionBadge } from '../../components/applicant/ApplicationLabels.jsx';
import { buttonVariants } from '@heroui/styles';
import CalendarDays from 'lucide-react/icons/calendar-days';
import FileText from 'lucide-react/icons/file-text';
import UserRound from 'lucide-react/icons/user-round';
import Award from 'lucide-react/icons/award';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import { ProfileBand, RecordPanel } from '../../components/RecordUi.jsx';
import { Button as HeroButton } from '@heroui/react/button';

import { useApplicationDetail } from './useApplicationDetail.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { DataState, ScreeningStatus, formatDateTime } from '../../components/FeatureUi.jsx';
import '../../styles/campaign.css';
import '../../styles/owned-page-layout.css';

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
          <ArrowLeft aria-hidden="true" size={16} /> Back to my applications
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
          <div className="record-stack">
            <ProfileBand
              name={application.applicant.fullName}
              subtitle={application.position.title}
              meta={application.campaignName}
            >
              <div className="record-status">
                <small>CV screening</small>
                <ScreeningStatus status={application.status} />
              </div>
            </ProfileBand>
            <div className="record-grid">
              <RecordPanel icon={CalendarDays} title="Interview">
                {application.cancelled ? (
                  'Cancelled'
                ) : (
                  <InterviewLabel interview={application.interview} />
                )}
              </RecordPanel>
              <RecordPanel icon={Award} title="Published result">
                <div>
                  {application.cancelled ? (
                    'Campaign cancelled'
                  ) : (
                    <DecisionBadge decision={application.result?.decision} />
                  )}
                </div>
                {application.result && (
                  <small>
                    Published {formatDateTime(application.result.publishedAt)} (Asia/Saigon)
                  </small>
                )}
              </RecordPanel>
              <RecordPanel icon={UserRound} title="Student information">
                <dl className="record-facts">
                  {[
                    ['Submitted', formatDateTime(application.submittedAt) + ' (Asia/Saigon)'],
                    ['Student ID', application.applicant.studentId],
                    ['Email', application.applicant.email],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </RecordPanel>
              <RecordPanel
                icon={FileText}
                title="CV and motivation"
                action={
                  onOpenCv && (
                    <HeroButton
                      type="button"
                      variant="outline"
                      size="sm"
                      isDisabled={cvBusy}
                      onPress={openCv}
                    >
                      {cvBusy ? 'Opening CV...' : 'Open CV'}
                    </HeroButton>
                  )
                }
              >
                <div className="record-file">
                  {application.cv.fileName} ({Math.ceil(application.cv.sizeBytes / 1024)} KB)
                </div>
                {cvError && (
                  <p className="tf-field-error" role="alert">
                    {cvError}
                  </p>
                )}
                <h3>Motivation statement</h3>
                <p className="record-notes">{application.motivation}</p>
              </RecordPanel>
            </div>
          </div>
        )}
      </DataState>
    </section>
  );
}
