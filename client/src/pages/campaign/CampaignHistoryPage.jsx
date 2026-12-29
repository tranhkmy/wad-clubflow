import { displayName } from '../../utils/displayName.js';
import { useCampaignResults } from './useCampaignResults.js';
import { NewCampaign } from '../../components/campaign/NewCampaign.jsx';
import { CampaignActions } from '../../components/campaign/CampaignActions.jsx';
import { currentCampaign } from '../../api/campaigns.js';
import Megaphone from 'lucide-react/icons/megaphone';
import UserRound from 'lucide-react/icons/user-round';
import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { buttonVariants } from '@heroui/styles';
import { Button } from '@heroui/react/button';
import Archive from 'lucide-react/icons/archive';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import ArrowRight from 'lucide-react/icons/arrow-right';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';
import { campaignPath } from '../../api/campaigns.js';
import { applicationPath } from '../../api/applications.js';
import { DataState, ScreeningStatus, formatDateTime } from '../../components/FeatureUi.jsx';
import { CampaignContent } from '../../components/campaign/CampaignContent.jsx';
import { DecisionBadge, InterviewLabel } from '../../components/applicant/ApplicationLabels.jsx';
import { CvViewer } from '../../components/interviewer/CvViewer.jsx';
import '../../styles/campaign-history.css';

function ArchivedApplication({ token, id }) {
  const detail = useResource(applicationPath(id), token);
  const app = detail.data?.application;
  return (
    <DataState {...detail}>
      {app && (
        <div className="history-detail">
          <div className="history-info">
            <h3>Student information</h3>
            <dl>
              <div>
                <dt>Student ID</dt>
                <dd>{app.applicant.studentId}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{app.applicant.email}</dd>
              </div>
              <div>
                <dt>Submitted</dt>
                <dd>{formatDateTime(app.submittedAt)}</dd>
              </div>
            </dl>
            {app.cv && (
              <CvViewer file={app.cv} applicationId={id} applicantName={app.applicant.fullName} />
            )}
          </div>
          <div className="history-notes">
            <div>
              <h3>Motivation statement</h3>
              <p className="record-notes">{app.motivation}</p>
            </div>
            <div>
              <h3>Internal note</h3>
              <p className="record-notes">{app.reviewerNotes || 'No internal note'}</p>
            </div>
            {app.assessment && (
              <div>
                <div className="record-row">
                  <h3>Interviewer recommendation</h3>
                  <DecisionBadge decision={app.assessment.recommendation} />
                </div>
                <p className="record-notes">{app.assessment.notes}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </DataState>
  );
}

function ArchivedSeason({ token, id, cancelled }) {
  const path = campaignPath(id);
  const details = useResource(path, token);
  const results = useResource(path + '/results', token);
  const schedule = useResource(cancelled ? null : path + '/schedule', token);
  const [opened, setOpened] = useState(null);
  const [decision, setDecision] = useState('all');
  const [search, setSearch] = useState('');
  const resources = cancelled ? [details, results] : [details, results, schedule];
  const pending =
    resources.find((r) => r.state === 'error') ?? resources.find((r) => r.state !== 'ready');
  if (pending) return <DataState {...pending} />;
  const interviews = new Map(
    (schedule.data?.schedule.assignments ?? []).map((i) => [i.applicationId, i]),
  );
  const matches = results.data.applications.filter((r) =>
    [r.applicant.fullName, r.applicationId, r.position.title].some((value) =>
      value.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  );
  const rows = matches.filter((row) => decision === 'all' || row.decision === decision);
  return (
    <>
      <section className="record-panel">
        <div className="record-row">
          <h2>
            {cancelled ? 'Applications received before cancellation' : 'Applications and results'}
          </h2>
          <small>Asia/Saigon (UTC+7)</small>
        </div>
        <div className="history-tools">
          <div role="group" aria-label="Filter by final decision" className="history-filters">
            {(cancelled ? ['all'] : ['all', 'pass', 'fail']).map((value) => {
              const label = value[0].toUpperCase() + value.slice(1);
              const count =
                value === 'all'
                  ? matches.length
                  : matches.filter((r) => r.decision === value).length;
              return (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant="ghost"
                  data-tone={value}
                  aria-pressed={decision === value}
                  onPress={() => {
                    setDecision(value);
                    setOpened(null);
                  }}
                >
                  {label}
                  <span>{count}</span>
                </Button>
              );
            })}
          </div>
          <input
            type="search"
            aria-label="Search archived applications"
            placeholder="Search name, ID or position"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {!rows.length && (
          <p role="status">
            {cancelled && !results.data.applications.length
              ? 'No applications were submitted.'
              : 'No matching applications.'}
          </p>
        )}
        {rows.map((row) => {
          const key = row.applicationId;
          const slot = interviews.get(key);
          const expanded = opened === key;
          return (
            <article className="history-entry" key={key}>
              <div className="history-row">
                <div className="record-id">
                  <strong>{row.applicant.fullName}</strong>
                  <small>
                    {key} / {row.position.title}
                  </small>
                  <div>
                    <ScreeningStatus status={row.screeningStatus} />
                  </div>
                </div>
                <div className="record-id">
                  {slot ? (
                    <>
                      <InterviewLabel interview={slot} showZone={false} />
                      <small className="history-interviewer">
                        <UserRound size={16} aria-hidden="true" />
                        {displayName(slot.interviewer)}
                      </small>
                    </>
                  ) : (
                    <small>{cancelled ? 'Campaign cancelled' : 'No interview'}</small>
                  )}
                </div>
                <div className="history-decision">
                  {cancelled ? (
                    <small>No final result</small>
                  ) : (
                    <DecisionBadge decision={row.decision} />
                  )}
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  aria-expanded={expanded}
                  aria-label={(expanded ? 'Close' : 'View') + ' application ' + key}
                  onPress={() => setOpened(expanded ? null : key)}
                >
                  {expanded ? 'Close' : 'Details'}
                </Button>
              </div>
              {expanded && <ArchivedApplication token={token} id={key} />}
            </article>
          );
        })}
      </section>
      <div className="campaign-preview record-stack">
        <CampaignContent campaign={details.data.campaign} />
      </div>
    </>
  );
}

function CurrentSeason({ token, refresh }) {
  const current = useResource(currentCampaign, token, true);
  const campaign = current.data?.campaign;
  const currentResults = useCampaignResults(campaign);
  if (current.state !== 'ready') return <DataState {...current} />;
  if (!campaign) return <NewCampaign />;
  const active = campaign.status === 'published';

  return (
    <div className="record-band current-season">
      <span className="record-icon">
        <Megaphone size={19} aria-hidden="true" />
      </span>
      <div className="record-id">
        <h2>{campaign.name || 'Untitled campaign'}</h2>
        <p>{campaign.hostClub.name}</p>
        <small>
          {currentResults.data?.publishedAt
            ? 'Results published. Archive this campaign before creating the next one.'
            : !active
              ? 'Private draft. Publish to make it visible.'
              : campaign.acceptingApplications
                ? 'Applications open'
                : campaign.scheduleConfirmed
                  ? 'Interviews confirmed'
                  : 'Not accepting applications'}
        </small>
      </div>
      <span className="record-badge" data-tone={active ? 'pass' : undefined}>
        {active ? 'Active' : 'Draft'}
      </span>
      <Link className={buttonVariants({ variant: 'outline' })} to="/exec/campaigns/current">
        Current campaign
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <CampaignActions results={currentResults} campaign={campaign} onClosed={refresh} />
    </div>
  );
}

function SeasonHeader({ season, children }) {
  return (
    <div className="record-band">
      <span className="record-icon">
        <Archive size={19} aria-hidden="true" />
      </span>
      <div className="record-id">
        <h2>{season.name || 'Untitled campaign'}</h2>
        <p>{season.clubName}</p>
        <small>
          {season.cancelled
            ? 'Cancelled ' + formatDateTime(season.archivedAt)
            : 'Results published ' + formatDateTime(season.publishedAt)}
        </small>
      </div>
      <div className="history-count">
        <strong>{season.applicationCount}</strong>
        <small>Applications</small>
      </div>
      {!season.cancelled && (
        <div className="history-count">
          <strong>{season.passCount}</strong>
          <small>Passed</small>
        </div>
      )}
      <span className="record-badge" data-tone={season.cancelled ? 'fail' : undefined}>
        {season.cancelled ? 'Cancelled' : 'Archived'}
      </span>
      {children}
    </div>
  );
}

export function CampaignHistoryPage() {
  const {
    session: { token },
  } = useAuth();
  const [params] = useSearchParams();
  const id = params.get('campaign');
  const history = useResource('/api/campaigns', token);
  const seasons = history.data?.campaigns ?? [];
  const selected = seasons.find((s) => s.id === id);
  return (
    <section className="record-stack campaign-history">
      <div className="record-row">
        <h1>Campaign history</h1>
        {id && (
          <Link className={buttonVariants({ variant: 'outline' })} to="/exec/campaigns/history">
            <ArrowLeft size={16} aria-hidden="true" /> All campaigns
          </Link>
        )}
      </div>
      <DataState {...history}>
        {selected ? (
          <>
            <SeasonHeader season={selected} />
            <ArchivedSeason cancelled={selected.cancelled} key={id} id={id} token={token} />
          </>
        ) : id ? (
          <p role="status">This campaign is not in your history.</p>
        ) : (
          <>
            <CurrentSeason token={token} refresh={history.onRetry} />
            <div className="record-row">
              <h2>Past campaigns</h2>
              <small>{seasons.length} total</small>
            </div>
            {!seasons.length && (
              <div className="record-panel">
                <p>No archived campaigns yet</p>
                <small>Archived and cancelled campaigns will appear here.</small>
              </div>
            )}
            {seasons.map((s) => (
              <SeasonHeader key={s.id} season={s}>
                <Link
                  className={buttonVariants({ variant: 'outline' })}
                  to={'?campaign=' + encodeURIComponent(s.id)}
                >
                  View campaign
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </SeasonHeader>
            ))}
          </>
        )}
      </DataState>
    </section>
  );
}
