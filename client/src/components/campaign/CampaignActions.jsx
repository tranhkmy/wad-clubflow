import React, { useEffect, useRef } from 'react';
import ChevronDown from 'lucide-react/icons/chevron-down';
import Archive from 'lucide-react/icons/archive';
import Plus from 'lucide-react/icons/plus';
import { ArchiveCampaign } from './ArchiveCampaign.jsx';
import { DataState } from '../FeatureUi.jsx';

function LockedAction({ icon: Icon, label, reason }) {
  return (
    <div className="season-option">
      <button type="button" disabled>
        <Icon size={17} aria-hidden="true" />
        {label}
      </button>
      <small>{reason}</small>
    </div>
  );
}

export function CampaignActions({ campaign, results, onClosed }) {
  const menu = useRef(null);
  const published = Boolean(results.data?.publishedAt);
  const checking = campaign.scheduleConfirmed && results.state !== 'ready';
  useEffect(() => {
    const el = menu.current;
    function dismiss(e) {
      if (el.open && !el.contains(e.target) && !el.querySelector('dialog[open]')) el.open = false;
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);
  const reason = checking
    ? 'Publication status unavailable.'
    : campaign.status === 'draft'
      ? 'Publish the draft and complete recruitment first.'
      : campaign.scheduleConfirmed
        ? 'Publish final results first.'
        : 'Confirm interviews and publish results first.';
  return (
    <details
      className="season-menu"
      ref={menu}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && !menu.current.querySelector('dialog[open]')) {
          menu.current.open = false;
          menu.current.querySelector('summary').focus();
        }
      }}
    >
      <summary aria-label="Manage campaign">
        <span>
          Manage<span className="season-word"> campaign</span>
        </span>{' '}
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="season-options">
        <LockedAction
          icon={Plus}
          label="Create campaign"
          reason={
            published ? 'Archive this campaign first.' : 'Finish or cancel this campaign first.'
          }
        />
        {published ? (
          <ArchiveCampaign id={campaign.id} name={campaign.name} onClosed={onClosed} />
        ) : (
          <LockedAction icon={Archive} label="Archive campaign" reason={reason} />
        )}
        {checking ? (
          <DataState {...results} />
        ) : (
          !published && (
            <div className="season-cancel">
              <ArchiveCampaign cancel id={campaign.id} name={campaign.name} onClosed={onClosed} />
            </div>
          )
        )}
      </div>
    </details>
  );
}
