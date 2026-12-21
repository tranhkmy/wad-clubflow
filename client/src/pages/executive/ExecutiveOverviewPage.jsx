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
    <section className="cf-overview cf-daisy">
      <header className="cf-overview-heading">
        <div>
          <p>Executive</p>
          <h1>Overview</h1>
          <p>
            Keep track of applications, scheduling and interview feedback for your current campaign.
          </p>
        </div>
        <button type="button" className="cfui-btn" onClick={refresh}>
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
            <div className="cf-campaign-overview cfui-card">
              <div>
                <h2>{campaign.name}</h2>
                <dl className="cf-overview-details" aria-label="Campaign details">
                  <div>
                    <dt>Host club</dt>
                    <dd>{campaign.hostClub?.name ?? '—'}</dd>
                  </div>
                  <div>
                    <dt>Campaign status</dt>
                    <dd className="cf-capitalize">{campaign.status}</dd>
                  </div>
                  <div>
                    <dt>Recruitment status</dt>
                    <dd>
                      {campaign.scheduleConfirmed
                        ? 'Schedule confirmed'
                        : campaign.acceptingApplications
                          ? 'Applications open'
                          : 'Applications not open'}
                    </dd>
                  </div>
                  <div>
                    <dt>Opens (Asia/Saigon)</dt>
                    <dd>{formatDateTime(campaign.opensAt)}</dd>
                  </div>
                  <div>
                    <dt>Closes (Asia/Saigon)</dt>
                    <dd>{formatDateTime(campaign.closesAt)}</dd>
                  </div>
                </dl>
              </div>
              <Link to="/exec/campaigns/current">Open campaign ↗</Link>
            </div>
            <section className="cf-exec-progress cfui-card" aria-labelledby="overview-progress">
              <h2 id="overview-progress">Recruitment progress</h2>
              <div className="cf-exec-progress-row">
                <h3>Applications</h3>
                <div className="cf-exec-progress-data">
                  <DataState {...applications}>
                    {applicationStats && (
                      <OverviewStats
                        label="Application statistics"
                        items={[
                          { title: 'Received', value: applicationStats.applications },
                          { title: 'Individual applicants', value: applicationStats.applicants },
                          { title: 'Awaiting CV review', value: applicationStats.awaitingReview },
                          { title: 'Shortlisted', value: applicationStats.shortlisted },
                        ]}
                      />
                    )}
                  </DataState>
                </div>
                <div className="cf-exec-progress-links">
                  <Link to="/exec/campaigns/current/applications">Review applications</Link>
                </div>
              </div>
              <div className="cf-exec-progress-row">
                <h3>Scheduling</h3>
                <div className="cf-exec-progress-data">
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
                            { title: 'Unassigned', value: scheduleStats.unassigned },
                            { title: 'Conflicts', value: scheduleStats.conflicts },
                          ]}
                        />
                        {applications.state === 'ready' && scheduleStats.shortlisted > 0 && (
                          <p className="cf-exec-progress-note">
                            {scheduleStats.covered} of {scheduleStats.shortlisted} shortlisted
                            applications have a valid slot.
                          </p>
                        )}
                      </>
                    )}
                  </DataState>
                </div>
                <div className="cf-exec-progress-links">
                  <Link to="/exec/campaigns/current/schedule">Manage schedule</Link>
                  {!campaign.scheduleConfirmed && (
                    <Link to="/exec/campaigns/current/interview-setup">Interview setup</Link>
                  )}
                </div>
              </div>
              <div className="cf-exec-progress-row">
                <h3>Interview feedback</h3>
                <div className="cf-exec-progress-data">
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
                        <p className="cf-exec-progress-note">
                          {resultStats.publishedAt
                            ? `Results published ${formatDateTime(resultStats.publishedAt)} (Asia/Saigon).`
                            : 'Results have not been published.'}
                        </p>
                      </>
                    )}
                  </DataState>
                </div>
                <div className="cf-exec-progress-links">
                  <Link to="/exec/campaigns/current/results">Manage results</Link>
                </div>
              </div>
            </section>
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
