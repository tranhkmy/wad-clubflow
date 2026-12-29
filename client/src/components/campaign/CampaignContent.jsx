import { buttonVariants } from '@heroui/styles';
import React from 'react';
import { Link } from 'react-router-dom';
import { formatDateTime } from '../FeatureUi.jsx';

import Building from 'lucide-react/icons/building-2';
import CalendarDays from 'lucide-react/icons/calendar-days';
import CalendarClock from 'lucide-react/icons/calendar-clock';
import Users from 'lucide-react/icons/users';
import '../../styles/campaign-preview.css';

function Fact({ icon: Icon, label, value }) {
  return (
    <div>
      <dt>
        <Icon size={16} aria-hidden="true" />
        {label}
      </dt>
      <dd>{value || <span className="preview-missing">Not provided</span>}</dd>
    </div>
  );
}

function PreviewText({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd className="tf-prose">{value || <span className="preview-missing">Not provided</span>}</dd>
    </div>
  );
}

function DepartmentPreview({ department, index, applyHref }) {
  const positions = department.positions ?? [];
  return (
    <section className="record-panel preview-department">
      <div className="record-row">
        <span className="record-icon" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h3>{department.name || 'Untitled department'}</h3>
        <small>
          {positions.length} {positions.length === 1 ? 'position' : 'positions'}
        </small>
      </div>
      {!positions.length && (
        <p className="preview-missing">No positions are available in this department.</p>
      )}
      {positions.map((position, i) => (
        <article className="preview-position" key={position.id ?? i}>
          <div>
            <h4>{position.title || 'Untitled position'}</h4>
            <span className="preview-quota">
              <Users size={14} aria-hidden="true" />
              Quota {position.quota ?? 'not set'}
            </span>
          </div>
          <dl>
            <PreviewText label="Description" value={position.description} />
            <PreviewText label="Requirements" value={position.requirements} />
          </dl>
          {applyHref && position.id && (
            <Link className={buttonVariants({ variant: 'primary' })} to={applyHref(position.id)}>
              Apply for {position.title}
            </Link>
          )}
        </article>
      ))}
    </section>
  );
}

export function CampaignContent({ campaign, applyHref }) {
  const departments = campaign.departments ?? [];
  return (
    <>
      <section className="record-panel preview-details" aria-label="Campaign details">
        <div className="record-row">
          <h2>Campaign details</h2>
          <small>Asia/Saigon (UTC+7)</small>
        </div>
        <dl className="preview-facts">
          <Fact icon={Building} label="Host club" value={campaign.hostClub?.name} />
          <Fact
            icon={CalendarDays}
            label="Applications open"
            value={campaign.opensAt && formatDateTime(campaign.opensAt)}
          />
          <Fact
            icon={CalendarClock}
            label="Applications close"
            value={campaign.closesAt && formatDateTime(campaign.closesAt)}
          />
        </dl>
        <dl className="preview-copy">
          <PreviewText label="Description" value={campaign.description} />
          <PreviewText label="Application instructions" value={campaign.instructions} />
        </dl>
      </section>
      <section className="record-stack preview-departments" aria-label="Departments and positions">
        <div className="record-row">
          <h2>Departments and positions</h2>
        </div>
        {!departments.length && (
          <p className="tf-alert">No departments or positions are available.</p>
        )}
        {departments.map((department, index) => (
          <DepartmentPreview
            key={department.id ?? index}
            department={department}
            index={index}
            applyHref={campaign.acceptingApplications ? applyHref : undefined}
          />
        ))}
      </section>
    </>
  );
}
