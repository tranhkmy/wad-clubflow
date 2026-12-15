import React from 'react';
import { usePublicCampaign } from '../../context/PublicCampaignContext.jsx';

import { Button } from './Ui.jsx';

export function CampaignFeedback() {
  const { state, campaign, error, onRetry } = usePublicCampaign();
  if (state === 'loading')
    return (
      <p className="cf-feedback" role="status">
        Finding the latest opportunities…
      </p>
    );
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
        <h2>A little pause between possibilities.</h2>
        <p>
          No published recruitment campaign is available. Check back for the next opportunity to
          join.
        </p>
      </div>
    );
  return null;
}
