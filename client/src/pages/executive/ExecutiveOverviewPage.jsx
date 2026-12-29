import { NewCampaign } from '../../components/campaign/NewCampaign.jsx';
import { LoadingState } from '../../components/LoadingState.jsx';
import { Button } from '@heroui/react/button';
import { buttonVariants } from '@heroui/styles';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import { useExecutiveOverview } from './useExecutiveOverview.js';
import { Metrics, initials } from '../../components/overview/Recruitment.jsx';

const root = '/exec/campaigns/current';
const review = root + '/applications';

function Step({ number, title, description, done, active, to }) {
  return (
    <Link className="step" to={to}>
      <span className={'dot ' + (done ? 'done' : active ? 'current' : '')}>
        {done ? '✓' : number}
      </span>
      <div>
        <b>{title}</b>
        <p className="sub">{description}</p>
      </div>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
function ApplicationPicker({ rows }) {
  const [id, setId] = useState('');
  const selected = rows.find((row) => row.id === id);
  return (
    <div className="overview-picker">
      <label htmlFor="overview-application">View an application</label>
      <div>
        <select
          id="overview-application"
          value={selected?.id ?? ''}
          onChange={(event) => setId(event.target.value)}
        >
          <option value="">Select an application</option>
          {rows.map((row) => (
            <option key={row.id} value={row.id}>
              {row.id} / {row.applicant.fullName} / {row.position.title}
            </option>
          ))}
        </select>
        {selected ? (
          <Link
            className={buttonVariants({ variant: 'outline', size: 'sm' })}
            to={review}
            state={{ reviewId: selected.id }}
          >
            View details
          </Link>
        ) : (
          <Button type="button" isDisabled size="sm" variant="outline">
            View details
          </Button>
        )}
      </div>
    </div>
  );
}
function Pipeline({ stats, rows, locked }) {
  const pending = rows
    .filter((row) => row.status === 'submitted')
    .toSorted((a, b) => Date.parse(a.submittedAt) - Date.parse(b.submittedAt));
  const reviewed = stats.applications - pending.length;
  const percent = stats.applications ? Math.round((reviewed * 100) / stats.applications) : 0;
  return (
    <div className="stack">
      <div className="card pad">
        <div className="card-head">
          <div>
            <h2>Application pipeline</h2>
            <p className="sub">CV screening progress</p>
          </div>
          <Link className={buttonVariants({ variant: 'primary', size: 'sm' })} to={review}>
            {locked ? 'View applications' : 'Review applications'} →
          </Link>
        </div>
        <div className="rowbetween mb-2">
          <b>
            {reviewed} of {stats.applications} reviewed
          </b>
          <span className="sub">{percent}%</span>
        </div>
        <div className="progress">
          <i style={{ width: percent + '%' }} />
        </div>
        <div className="pipeline-counts">
          <span className="pill">
            Submitted <b>{pending.length}</b>
          </span>
          <span className="pill">
            Shortlisted <b>{stats.shortlisted}</b>
          </span>
          <span className="pill">
            Rejected <b>{reviewed - stats.shortlisted}</b>
          </span>
        </div>
        {rows.length > 0 && <ApplicationPicker rows={rows} />}
      </div>
      <div className="card pad">
        <div className="card-head">
          <h2>{locked ? 'Pending applications' : 'Awaiting your review'}</h2>
          <Link className="link-button" to={review}>
            View all →
          </Link>
        </div>
        {pending.length ? (
          pending.slice(0, 5).map((a) => (
            <div className="listrow" key={a.id}>
              <span className="initial">{initials(a.applicant.fullName)}</span>
              <div className="grow">
                <b>{a.applicant.fullName}</b>
                <p className="sub">
                  {a.position.title} · {a.id}
                </p>
              </div>
              <Link
                to={review}
                state={{ reviewId: a.id }}
                className={buttonVariants({ variant: 'outline', size: 'sm' })}
              >
                {locked ? 'View' : 'Review'}
              </Link>
            </div>
          ))
        ) : (
          <div className="empty">
            {rows.length ? 'All applications reviewed' : 'No applications yet'}
          </div>
        )}
      </div>
    </div>
  );
}
function MetricPlaceholders() {
  return (
    <div className="metrics" aria-hidden="true">
      {[1, 2, 3].map((index) => (
        <div key={index} className="cf-loading cf-loading-stat">
          <div className="cf-loading-lines">
            <i />
            <i />
            <i />
          </div>
        </div>
      ))}
    </div>
  );
}

function OverviewPlaceholder() {
  return (
    <>
      <div className="head">
        <div>
          <h1 aria-label="Overview">Recruitment overview</h1>
          <LoadingState variant="compact" label="Loading campaign details..." />
        </div>
      </div>
      <MetricPlaceholders />
      <div className="grid-main" aria-hidden="true">
        <LoadingState label="Application pipeline" />
        <LoadingState label="Recruitment progress" />
      </div>
    </>
  );
}

export function ExecutiveOverviewPage() {
  const {
    current,
    campaign,
    applications,
    schedule,
    results,
    setup,
    refresh,
    applicationStats: stats,
    scheduleStats,
    resultStats,
  } = useExecutiveOverview();
  const info = setup.data?.setup;
  const published = campaign?.status === 'published';
  const confirmed = campaign?.scheduleConfirmed;
  const pending = stats?.awaitingReview;
  const screened = !!stats?.applications && !pending;
  const assigned = scheduleStats?.covered;
  return (
    <section className="recruit-home">
      <DataState
        loadingFallback={<OverviewPlaceholder />}
        {...current}

        empty={current.state === 'ready' && !campaign}
        emptyFallback={<NewCampaign />}
      >
        {campaign && (
          <>
            <div className="head">
              <div>
                <h1 aria-label="Overview">Recruitment overview</h1>
                <p>
                  {campaign.name} · {campaign.hostClub?.name}
                </p>
              </div>
              <div className="actions">
                <span className={'pill ' + (campaign.acceptingApplications ? 'green' : '')}>
                  {campaign.acceptingApplications ? 'Applications open' : 'Applications closed'}
                </span>
                <Link className={buttonVariants({ variant: 'outline' })} to={root}>
                  View campaign ↗
                </Link>
              </div>
            </div>
            {applications.state === 'loading' && <MetricPlaceholders />}
            {stats && (
              <Metrics
                items={[
                  [
                    'Total applications',
                    stats.applications,
                    'From ' +
                      stats.applicants +
                      ' unique ' +
                      (stats.applicants === 1 ? 'applicant' : 'applicants'),
                  ],
                  [
                    'Awaiting review',
                    pending,
                    stats.applications - pending + ' of ' + stats.applications + ' reviewed',
                  ],
                  [
                    'Shortlisted',
                    stats.shortlisted,
                    assigned == null
                      ? ''
                      : assigned +
                        (assigned === 1 ? ' interview assigned' : ' interviews assigned'),
                  ],
                ]}
              />
            )}
            <div className="grid-main">
              <DataState {...applications} loadingLabel="Loading applications…">
                {stats && (
                  <Pipeline
                    stats={stats}
                    rows={applications.data.applications}
                    locked={confirmed}
                  />
                )}
              </DataState>
              <div className="stack">
                <div className="card pad">
                  <div className="card-head">
                    <h2>Recruitment progress</h2>
                  </div>
                  <Step
                    number="1"
                    title={published ? 'Campaign published' : 'Campaign draft'}
                    done={published}
                    active={!published}
                    description={
                      published ? 'Recruitment information is live' : 'Review campaign settings'
                    }
                    to={root}
                  />
                  <Step
                    number="2"
                    title="CV screening"
                    done={screened}
                    active={published && !screened && !confirmed}
                    description={
                      !stats
                        ? '—'
                        : pending
                          ? pending + ' pending ' + (pending === 1 ? 'application' : 'applications')
                          : screened
                            ? 'All applications reviewed'
                            : 'No applications yet'
                    }
                    to={review}
                  />
                  <DataState
                    {...schedule}
                    loadingVariant="compact"
                    loadingLabel="Loading schedule…"
                  >
                    <Step
                      number="3"
                      title="Interview scheduling"
                      done={confirmed}
                      active={screened && !confirmed}
                      description={
                        confirmed
                          ? 'Schedule confirmed'
                          : scheduleStats?.conflicts
                            ? scheduleStats.conflicts + ' conflicts'
                            : schedule.data?.schedule?.assignments?.length > 0
                              ? 'Draft generated'
                              : 'Not scheduled'
                      }
                      to={root + '/schedule'}
                    />
                  </DataState>
                  <DataState {...results} loadingVariant="compact" loadingLabel="Loading results…">
                    <Step
                      number="4"
                      title="Final results"
                      done={!!resultStats?.publishedAt}
                      active={confirmed && !resultStats?.publishedAt}
                      description={
                        resultStats?.publishedAt
                          ? 'Published ' + formatDateTime(resultStats.publishedAt)
                          : confirmed
                            ? resultStats?.decisions + ' decisions saved'
                            : 'Not published'
                      }
                      to={root + '/results'}
                    />
                  </DataState>
                </div>
                <div className="card pad">
                  <div className="card-head">
                    <h2>Interview setup</h2>
                    <Link className="link-button" to={root + '/interview-setup'}>
                      {confirmed ? 'View' : 'Edit'} →
                    </Link>
                  </div>
                  <DataState
                    {...setup}
                    loadingVariant="compact"
                    loadingLabel="Loading interview setup…"
                  >
                    {info && (
                      <div className="details">
                        <div>
                          <span className="muted">Date</span>
                          <b>
                            {info.interviewDate
                              ? new Date(info.interviewDate + 'T00:00:00Z').toLocaleDateString(
                                  'en-GB',
                                  {
                                    day: 'numeric',
                                    month: 'short',
                                    year: 'numeric',
                                    timeZone: 'UTC',
                                  },
                                )
                              : 'Not set'}
                          </b>
                        </div>
                        <div>
                          <span className="muted">Window</span>
                          <b>
                            {info.windowStart && info.windowEnd
                              ? info.windowStart + '–' + info.windowEnd
                              : 'Not set'}
                          </b>
                        </div>
                        <div>
                          <span className="muted">Rooms selected</span>
                          <b>{info.selectedRoomIds?.length ?? 0}</b>
                        </div>
                      </div>
                    )}
                  </DataState>
                </div>
              </div>
            </div>
            <details className="card pad mt-4">
              <summary>Campaign details</summary>
              <div className="details">
                <div>
                  <span>Opens (Asia/Saigon)</span>
                  <b>{formatDateTime(campaign.opensAt)}</b>
                </div>
                <div>
                  <span>Closes (Asia/Saigon)</span>
                  <b>{formatDateTime(campaign.closesAt)}</b>
                </div>
                {scheduleStats && (
                  <div>
                    <span>Draft / Confirmed / Unassigned / Conflicts</span>
                    <b>
                      {[
                        scheduleStats.draftPlacements,
                        scheduleStats.confirmedInterviews,
                        scheduleStats.unassigned,
                        scheduleStats.conflicts,
                      ].join(' / ')}
                    </b>
                  </div>
                )}
                {resultStats && (
                  <div>
                    <span>Interviews / Assessed / Pending / Decisions</span>
                    <b>
                      {[
                        resultStats.interviews,
                        resultStats.assessed,
                        resultStats.awaitingAssessment,
                        resultStats.decisions,
                      ].join(' / ')}
                    </b>
                  </div>
                )}
                <Button variant="outline" size="sm" type="button" onPress={refresh}>
                  Refresh overview
                </Button>
              </div>
            </details>
          </>
        )}
      </DataState>
    </section>
  );
}
