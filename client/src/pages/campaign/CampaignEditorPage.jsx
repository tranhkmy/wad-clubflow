import { useCampaignEditorPage } from './useCampaignEditorPage.js';
import React from 'react';

import { CampaignEditor } from './CampaignEditorScreen.jsx';

import '../../styles/workspace.css';

export function CampaignEditorPage() {
  const { data, resource, onSave, onPublish } = useCampaignEditorPage();
  return (
    <CampaignEditor
      {...resource}
      canEditPublished
      campaign={data?.campaign ?? null}
      club={data?.campaign?.hostClub}
      onSave={onSave}
      onPublish={onPublish}
    />
  );
}
