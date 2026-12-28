import { buttonVariants } from '@heroui/styles';
import CalendarDays from 'lucide-react/icons/calendar-days';
import FileText from 'lucide-react/icons/file-text';
import UserRound from 'lucide-react/icons/user-round';
import Award from 'lucide-react/icons/award';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import { DashboardCard } from '../../components/overview/OverviewStats.jsx';
import { Button as HeroButton } from '@heroui/react/button';
import { Chip } from '@heroui/react/chip';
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
          <div className="tf-detail-content">
            <section className="preview-head flex flex-wrap items-center justify-between gap-4 rounded-2xl">
              <div className="min-w-0">
                <p>{application.campaignName}</p>
                <h2>{application.position.title}</h2>
                <p>Submitted {formatDateTime(application.submittedAt)} (Asia/Saigon)</p>
              </div>
              <div className="flex items-center gap-2">
                CV screening <ScreeningStatus status={application.status} />
              </div>
            </section>
            <div className="tf-grid tf-grid-two">
              <DashboardCard
                className="tf-card p-5! sm:p-6! gap-4!"
                icon={CalendarDays}
                title={application.interview ? 'Interview (Asia/Saigon)' : 'Interview'}
              >
                <p className="text-lg font-medium">
                  <InterviewLabel interview={application.interview} />
                </p>
              </DashboardCard>
              <DashboardCard
                className="tf-card p-5! sm:p-6! gap-4!"
                icon={Award}
                title="Published result"
              >
                <div>
                  <Chip
                    variant="soft"
                    color={
                      !application.result
                        ? 'default'
                        : application.result.decision === 'pass'
                          ? 'success'
                          : 'danger'
                    }
                  >
                    <ResultLabel result={application.result} />
                  </Chip>
                </div>
                {application.result && (
                  <p>Published {formatDateTime(application.result.publishedAt)} (Asia/Saigon)</p>
                )}
              </DashboardCard>
            </div>
            <div className="tf-grid tf-grid-two">
              <DashboardCard
                className="tf-card p-5! sm:p-6! gap-4!"
                icon={UserRound}
                title="Student information"
              >
                <dl>
                  {[
                    ['Full name', application.applicant.fullName],
                    ['Student ID', application.applicant.studentId],
                    ['Email', application.applicant.email],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-wrap justify-between gap-x-4">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </DashboardCard>
              <DashboardCard
                className="tf-card p-5! sm:p-6! gap-4!"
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
                <p>
                  {application.cv.fileName} ({Math.ceil(application.cv.sizeBytes / 1024)} KB)
                </p>
                {cvError && (
                  <p className="tf-field-error" role="alert">
                    {cvError}
                  </p>
                )}
                <h3>Motivation statement</h3>
                <p className="tf-prose">{application.motivation}</p>
              </DashboardCard>
            </div>
          </div>
        )}
      </DataState>
    </section>
  );
}
