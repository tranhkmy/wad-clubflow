import { buttonVariants } from '@heroui/styles';
import React from 'react';
import { Link } from 'react-router-dom';
import { formatDateTime } from '../FeatureUi.jsx';

import '../../styles/campaign.css';

export function CampaignContent({ campaign, applyHref }) {
  return (
    <div className="tf-stack">
      <section className="tf-card" aria-label="Campaign details">
        <h2>Campaign details</h2>
        <p className="tf-prose">{campaign.description || 'Description not provided.'}</p>
        <dl>
          <dt>Host club</dt>
          <dd>{campaign.hostClub?.name || 'Not provided'}</dd>
          <dt>Applications open</dt>
          <dd>{formatDateTime(campaign.opensAt)} (Asia/Saigon)</dd>
          <dt>Applications close</dt>
          <dd>{formatDateTime(campaign.closesAt)} (Asia/Saigon)</dd>
          <dt>Application instructions</dt>
          <dd className="tf-prose">{campaign.instructions || 'Instructions not provided.'}</dd>
        </dl>
      </section>
      <section aria-label="Departments and positions">
        <h2>Departments and positions</h2>
        {!campaign.departments?.length && (
          <p className="tf-alert">No departments or positions are available.</p>
        )}
        <div className="tf-stack">
          {(campaign.departments ?? []).map((department, di) => (
            <section className="tf-card" key={department.id ?? di}>
              <h3>{department.name || 'Department name not provided'}</h3>
              {!department.positions?.length && (
                <p>No positions are available in this department.</p>
              )}
              <div className="tf-grid tf-grid-two">
                {(department.positions ?? []).map((position, pi) => (
                  <section key={position.id ?? pi} className="tf-card">
                    <h4>{position.title || 'Position title not provided'}</h4>
                    <p>Recruitment quota: {position.quota ?? 'Not provided'}</p>
                    <p className="tf-prose">
                      {position.description || 'Description not provided.'}
                    </p>
                    <p className="tf-prose">
                      <strong>Requirements:</strong> {position.requirements || 'Not provided'}
                    </p>
                    {applyHref && position.id && campaign.acceptingApplications && (
                      <Link
                        className={buttonVariants({ variant: 'primary' })}
                        to={applyHref(position.id)}
                      >
                        Apply for {position.title}
                      </Link>
                    )}
                  </section>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
