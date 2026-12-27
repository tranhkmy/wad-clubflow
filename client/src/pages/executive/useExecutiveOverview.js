import { useAuth } from '../../context/AuthContext.jsx';
import { currentCampaign, campaignPath } from '../../api/campaigns.js';
import { useResource } from '../../utils/useResource.js';
import { applicationOverview, schedulingOverview, resultsOverview } from '../../utils/overview.js';
export function useExecutiveOverview() {
  const { session } = useAuth();
  const current = useResource(currentCampaign, session.token, true);
  const campaign = current.data?.campaign;
  const child = (suffix) => (campaign ? campaignPath(campaign.id) + suffix : null);
  const applications = useResource(child('/applications'), session.token);
  const schedule = useResource(child('/schedule'), session.token);
  const setup = useResource(child('/interview-setup'), session.token);
  const results = useResource(child('/results'), session.token);
  function refresh() {
    current.onRetry();
    applications.onRetry();
    schedule.onRetry();
    results.onRetry();
    setup.onRetry();
  }
  return {
    current,
    campaign,
    applications,
    schedule,
    results,
    setup,
    refresh,
    applicationStats: applicationOverview(applications.data?.applications),
    scheduleStats: schedulingOverview(schedule.data?.schedule, applications.data?.applications),
    resultStats: resultsOverview(results.data),
  };
}
