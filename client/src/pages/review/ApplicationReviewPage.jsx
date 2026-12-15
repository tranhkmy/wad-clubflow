import { useApplicationReviewPage } from './useApplicationReviewPage.js';
import React from 'react';

import { ApplicationReviewScreen } from './ApplicationReviewScreen.jsx';

import '../../styles/workspace.css';

export function ApplicationReviewPage() {
  const { data, campaign, resource } = useApplicationReviewPage();
  return (
    <ApplicationReviewScreen
      {...resource}
      applications={data?.applications}
      campaignId={campaign?.id}
      readOnly={Boolean(campaign?.scheduleConfirmed)}
    />
  );
}
