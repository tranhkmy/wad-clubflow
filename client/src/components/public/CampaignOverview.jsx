import React, { useId, useState } from 'react';
import CalendarDays from 'lucide-react/icons/calendar-days';
import CalendarClock from 'lucide-react/icons/calendar-clock';
import Globe from 'lucide-react/icons/globe';
import ChevronDown from 'lucide-react/icons/chevron-down';
import { formatDateTime } from '../FeatureUi.jsx';
import { CampaignStatus } from './CampaignStatus.jsx';

function CampaignArt() {
  return (
    <svg
      className="cf-campaign-art"
      viewBox="0 0 300 184"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="300" height="184" rx="18" fill="var(--cf-peach)" stroke="none" />
      <path
        d="M0 94Q95 170 160 104T300 44V166Q300 184 282 184H18Q0 184 0 166Z"
        fill="#ffbc88"
        stroke="none"
      />
      <g transform="rotate(-12 80 106)">
        <rect x="26" y="55" width="108" height="110" rx="54" fill="var(--cf-orange)" />
        <path d="M66 95v9m24-9v9m-24 12q13 14 26 0" />
      </g>
      <g transform="rotate(10 196 82)">
        <path
          d="M194 18c35-22 74 9 58 44 43 11 38 63-1 66 1 42-54 52-69 18-32 28-71-5-52-38-40-16-24-66 12-63 7-35 37-41 52-27Z"
          fill="#c3a6ee"
        />
        <path d="M176 74q5-11 12 0m20 0q5-11 12 0m-36 17q14 16 28 0" />
      </g>
      <path d="M142 102q3 36 41 40-38 4-41 40-5-36-41-40 36-4 41-40Z" fill="var(--cf-yellow)" />
      <path d="M42 14v23m-11-12h22m215 118v24m-12-12h24M93 20l6 14m14-8-5 9" />
    </svg>
  );
}

export function CampaignOverview({ campaign, upcoming, children }) {
  const [expanded, setExpanded] = useState(upcoming);
  const panelId = useId();
  const departments = campaign.departments ?? [];
  const roles = departments.reduce(
    (count, department) => count + (department.positions?.length ?? 0),
    0,
  );
  const open = campaign.acceptingApplications;
  return (
    <div className="cf-recruitment-overview">
      <div className="cf-campaign-card">
        <div className="cf-campaign-intro">
          <div>
            <CampaignStatus campaign={campaign} upcoming={upcoming} />
            <h2>{campaign.name}</h2>
            <p className="cf-host">{campaign.hostClub?.name}</p>
            <p className="cf-prose">{campaign.description}</p>
          </div>
          <CampaignArt />
        </div>
        <dl className="cf-dates">
          <div>
            <dt>
              <CalendarDays size={17} aria-hidden="true" />
              Applications open
            </dt>
            <dd>{formatDateTime(campaign.opensAt)}</dd>
          </div>
          <div>
            <dt>
              <CalendarClock size={17} aria-hidden="true" />
              Advertised closing date
            </dt>
            <dd>{formatDateTime(campaign.closesAt)}</dd>
          </div>
          <div>
            <dt>
              <Globe size={17} aria-hidden="true" />
              Time zone
            </dt>
            <dd>Asia/Saigon (UTC+7)</dd>
          </div>
        </dl>
        <div className="cf-campaign-actions">
          <span>
            {departments.length} {departments.length === 1 ? 'department' : 'departments'} · {roles}{' '}
            {roles === 1 ? 'role' : 'roles'}
          </span>
          <button
            type="button"
            className="cf-departments-toggle"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Hide departments' : 'Explore departments'}{' '}
            <ChevronDown size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div id={panelId} hidden={!expanded}>
        <section className="cf-application-guide">
          <h3>How to apply</h3>
          <p className="cf-prose">{campaign.instructions}</p>
          <p>
            {open
              ? 'Choose a position and sign in with your Applicant account to continue.'
              : upcoming
                ? 'Applications haven’t opened yet. You can still explore the departments and roles.'
                : 'Applications are closed. You can still explore the departments and roles.'}
          </p>
        </section>
        {children}
      </div>
    </div>
  );
}
