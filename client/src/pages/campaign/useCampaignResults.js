import { campaignPath } from '../../api/campaigns.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';
export function useCampaignResults(campaign) {
  const { session } = useAuth();
  return useResource(
    campaign?.scheduleConfirmed ? campaignPath(campaign.id) + '/results' : null,
    session.token,
  );
}
