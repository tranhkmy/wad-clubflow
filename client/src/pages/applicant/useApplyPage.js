import { ownPath, applicationsApi } from '../../api/applications.js';
import { useNavigate, useParams } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';
import { currentCampaign, campaignPath } from '../../api/campaigns.js';

export function useApplyPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const { positionId } = useParams();
  const { data, ...resource } = useResource(currentCampaign, session.token, true);
  const campaign = data?.campaign;
  const path = campaign ? campaignPath(campaign.id) : null;
  const own = useResource(ownPath, session.token);
  const slots = useResource(path && path + '/interview-slots', session.token);
  const position = campaign?.departments
    .flatMap((item) => item.positions)
    .find((item) => item.id === positionId);
  const onSubmit = (body) => applicationsApi.submit(campaign.id, body, { token: session.token });
  const onOpenApplication = (id) => navigate('/applications/' + encodeURIComponent(id));

  return {
    session,
    positionId,
    data,
    resource,
    campaign,
    own,
    slots,
    position,
    onSubmit,
    onOpenApplication,
  };
}
