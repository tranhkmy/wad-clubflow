import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';
import { currentCampaign, campaignApi } from '../../api/campaigns.js';

export function useCampaignEditorPage() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(currentCampaign, session.token, true);
  const onSave = (body) =>
    campaignApi.save(body, {
      token: session.token,
      headers: data?.campaign?.id ? { 'X-Campaign-Id': data.campaign.id } : undefined,
    });
  const onPublish = (id) => campaignApi.publish(id, { token: session.token });

  return { data, resource, onSave, onPublish };
}
