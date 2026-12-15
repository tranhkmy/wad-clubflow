import { useAuth } from '../../context/AuthContext.jsx';
import { useCampaignResource } from '../../utils/useCampaignResource.js';

export function useResultsPage() {
  const { session } = useAuth();
  const { data, ...resource } = useCampaignResource('/results', session.token);

  return { data, resource };
}
