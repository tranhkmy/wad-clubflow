import React from 'react';

import { DataState } from '../../components/FeatureUi.jsx';

import '../../styles/campaign.css';
import { CampaignEditorForm } from '../../components/campaign/CampaignEditorForm.jsx';
export function CampaignEditor({
  campaign,
  club,
  state = 'ready',
  error,
  onRetry,
  onSave,
  onPublish,
  canEditPublished,
}) {
  return (
    <section className="thuy-feature tf-stack cf-daisy">
      <header>
        <p className="tf-eyebrow">Campaign management</p>
        <h1>{campaign ? 'Edit recruitment campaign' : 'Create recruitment campaign'}</h1>
        <p className="tf-lead">
          Prepare the campaign and its positions. Required publication fields are checked before
          publishing.
        </p>
      </header>
      <DataState state={state} error={error} onRetry={onRetry}>
        <CampaignEditorForm
          key={campaign?.id ?? 'new'}
          {...{ campaign, club, onRetry, onSave, onPublish, canEditPublished }}
        />
      </DataState>
    </section>
  );
}
