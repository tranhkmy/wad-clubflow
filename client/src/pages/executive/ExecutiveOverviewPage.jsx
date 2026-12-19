import React from 'react';
import { Link } from 'react-router-dom';
import { useExecutiveOverview } from './useExecutiveOverview.js';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import { OverviewStats } from '../../components/overview/OverviewStats.jsx';
import '../../styles/overview.css';
export function ExecutiveOverviewPage() {
  const {
    current,
    campaign,
    applications,
    schedule,
    results,
    refresh,
    applicationStats,
    scheduleStats,
    resultStats,
  } = useExecutiveOverview();
  return (
    <section className="cf-overview">
      <header className="cf-overview-heading">
        <div>
          <p>Executive</p>
          <h1>Overview</h1>
          <p>
            Keep track of applications, scheduling and interview feedback for your current campaign.
          </p>
        </div>
        <button type="button" onClick={refresh}>
          Refresh overview
        </button>
      </header>
      <DataState
        {...current}
        empty={current.state === 'ready' && !campaign}
        emptyMessage="No current campaign is available. Open Campaign to check your configuration."
      >
        {campaign && (
          <>
            <div className="cf-campaign-overview">
              <div>
                <h2>{campaign.name}</h2>
                <p>
                  {campaign.hostClub?.name} · {campaign.status} ·{' '}
                  {campaign.scheduleConfirmed
                    ? 'Schedule confirmed'
                    : campaign.acceptingApplications
                      ? 'Applications open'
                      : 'Applications not open'}
                </p>
                <p>
                  {formatDateTime(campaign.opensAt)} — {formatDateTime(campaign.closesAt)}{' '}
                  (Asia/Saigon)
                </p>
              </div>
              <Link to="/exec/campaigns/current">Open campaign ↗</Link>
            </div>
            <section className="cf-overview-section" aria-labelledby="overview-applications">
              <div className="cf-overview-section-heading">
                <h2 id="overview-applications">Applications</h2>
                <Link to="/exec/campaigns/current/applications">Review applications ↗</Link>
              </div>
              <DataState {...applications}>
                {applicationStats && (
                  <OverviewStats
                    label="Application statistics"
                    items={[
                      { title: 'Applications received', value: applicationStats.applications },
                      { title: 'Individual applicants', value: applicationStats.applicants },
                      { title: 'Awaiting CV review', value: applicationStats.awaitingReview },
                      { title: 'Shortlisted applications', value: applicationStats.shortlisted },
                    ]}
                  />
                )}
              </DataState>
            </section>
            <div className="cf-overview-panels">
              <section className="cf-overview-section" aria-labelledby="overview-scheduling">
                <div className="cf-overview-section-heading">
                  <h2 id="overview-scheduling">Scheduling</h2>
                  <Link to="/exec/campaigns/current/schedule">Manage schedule ↗</Link>
                </div>
                <DataState {...schedule}>
                  {scheduleStats && (
                    <>
                      <OverviewStats
                        label="Scheduling statistics"
                        items={[
                          { title: 'Draft placements', value: scheduleStats.draftPlacements },
                          {
                            title: 'Confirmed interviews',
                            value: scheduleStats.confirmedInterviews,
                          },
                          { title: 'Unassigned rows', value: scheduleStats.unassigned },
                          { title: 'Conflict rows', value: scheduleStats.conflicts },
                        ]}
                      />
                      {applications.state === 'ready' && scheduleStats.shortlisted !== null && (
                        <p className="cf-overview-note">
                          {scheduleStats.covered} of {scheduleStats.shortlisted} shortlisted
                          applications have a valid assignment. {scheduleStats.withoutSlot} still
                          need a valid slot.
                        </p>
                      )}
                      <p className="cf-overview-note">
                        Draft assignments become visible to applicants and interviewers after
                        confirmation.
                      </p>
                      {campaign.scheduleConfirmed ? (
                        <Link to="/exec/campaigns/current/results">Review interview results</Link>
                      ) : (
                        <Link to="/exec/campaigns/current/interview-setup">Interview setup</Link>
                      )}
                    </>
                  )}
                </DataState>
              </section>
              <section className="cf-overview-section" aria-labelledby="overview-feedback">
                <div className="cf-overview-section-heading">
                  <h2 id="overview-feedback">Interview feedback</h2>
                  <Link to="/exec/campaigns/current/results">Manage results ↗</Link>
                </div>
                <DataState {...results}>
                  {resultStats && (
                    <>
                      <OverviewStats
                        label="Interview feedback statistics"
                        items={[
                          { title: 'Interviews created', value: resultStats.interviews },
                          { title: 'Assessments submitted', value: resultStats.assessed },
                          { title: 'Awaiting assessment', value: resultStats.awaitingAssessment },
                          { title: 'Decisions saved', value: resultStats.decisions },
                        ]}
                      />
                      <p className="cf-overview-note">
                        {resultStats.publishedAt
                          ? `Results published ${formatDateTime(resultStats.publishedAt)} (Asia/Saigon).`
                          : 'Results have not been published.'}
                      </p>
                      <p className="cf-overview-note">
                        Assessment counts record submitted feedback; they do not certify attendance.
                      </p>
                    </>
                  )}
                </DataState>
              </section>
            </div>
            <nav className="cf-overview-actions" aria-label="Executive quick actions">
              <Link to="/exec/campaigns/current">Campaign</Link>
              <Link to="/exec/campaigns/current/applications">Application Review</Link>
              <Link to="/exec/campaigns/current/schedule">Interview Scheduling</Link>
            </nav>
          </>
        )}
      </DataState>
    </section>
  );
}
