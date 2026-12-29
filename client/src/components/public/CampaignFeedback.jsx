import { LoadingState } from '../LoadingState.jsx';
import React from 'react';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';

import { Button } from './Ui.jsx';

export function CampaignFeedback() {
  const { state, campaign, error, onRetry } = usePublicCampaign();
  if (state === 'loading')
    return <LoadingState variant="compact" label="Finding the latest opportunities…" />;
  if (state === 'error')
    return (
      <div className="cf-feedback" role="alert">
        <p>{error?.message || 'We could not load recruitment. Please try again.'}</p>
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  if (!campaign)
    return (
      <div className="cf-feedback">
        <h2>No open positions right now</h2>
        <p>Check back when the next round of applications opens.</p>
      </div>
    );
  return null;
}
