import { useAuth } from '../../context/AuthContext.jsx';
import { useCampaignResource } from '../../utils/useCampaignResource.js';

export function useInterviewSetupPage() {
  const { session } = useAuth();
  const { data, campaign, ...resource } = useCampaignResource('/interview-setup', session.token);
  const positions = campaign?.departments?.flatMap((department) => department.positions) ?? [];

  return { data, resource, positions };
}
