import { useAuth } from '../../context/AuthContext.jsx';
import { useCampaignResource } from '../../utils/useCampaignResource.js';

export function useApplicationReviewPage() {
  const { session } = useAuth();
  const { data, campaign, ...resource } = useCampaignResource('/applications', session.token);

  return { data, campaign, resource };
}
