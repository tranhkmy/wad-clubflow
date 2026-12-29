import { NewCampaign } from '../../components/campaign/NewCampaign.jsx';
import { Link, useLocation } from 'react-router-dom';
import { useCampaignEditorPage } from './useCampaignEditorPage.js';
import React from 'react';

import { CampaignEditor } from './CampaignEditorScreen.jsx';

import '../../styles/workspace.css';

export function CampaignEditorPage() {
  const { data, resource, onSave, onPublish } = useCampaignEditorPage();
  const { state } = useLocation();
  if (resource.state === 'ready' && !data?.campaign)
    return (
      <section className="record-stack">
        <h1>Campaign settings</h1>
        <NewCampaign onCreated={resource.onRetry} />
        <Link to="/exec/campaigns/history">View campaign history</Link>
      </section>
    );
  return (
    <div className="record-stack">
      {state?.newCampaignId &&
        state.newCampaignId === data?.campaign?.id &&
        !data.campaign.name && (
          <div role="status" className="record-band">
            <div className="record-id">
              <strong>New campaign draft</strong>
              <small>Set up departments and positions for this season.</small>
            </div>
            <Link to="/exec/campaigns/history" className="button button--outline">
              View history
            </Link>
          </div>
        )}
      <CampaignEditor
        {...resource}
        canEditPublished
        campaign={data?.campaign ?? null}
        club={data?.campaign?.hostClub}
        onSave={onSave}
        onPublish={onPublish}
      />
    </div>
  );
}
