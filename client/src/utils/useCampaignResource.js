import { useResource } from './useResource.js';
import { currentCampaign, campaignPath } from '../api/campaigns.js';
export function useCampaignResource(suffix, token) {
  const campaign = useResource(currentCampaign, token, true);
  const id = campaign.data?.campaign?.id;
  const resource = useResource(id ? campaignPath(id) + suffix : null, token);
  if (campaign.state === 'error')
    return {
      state: 'error',
      error: campaign.error,
      onRetry: campaign.onRetry,
      noCampaign: false,
      campaign: null,
    };
  if (campaign.state === 'ready' && !id)
    return { state: 'ready', data: null, campaign: null, noCampaign: true };
  return { ...resource, campaign: campaign.data?.campaign ?? null, noCampaign: false };
}
