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
    <section className="thuy-feature tf-stack">
      <header>
        <h1>{campaign ? 'Campaign settings' : 'Create recruitment campaign'}</h1>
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
