import React from 'react';
import { formatDateTime } from '../FeatureUi.jsx';
import { StatusIndicator } from './Ui.jsx';

export function CampaignStatus({ campaign, upcoming }) {
  return (
    <StatusIndicator open={campaign.acceptingApplications}>
      {campaign.acceptingApplications
        ? 'Applications open'
        : upcoming
          ? `Applications open on ${formatDateTime(campaign.opensAt)} (UTC+7)`
          : 'Applications closed'}
    </StatusIndicator>
  );
}
