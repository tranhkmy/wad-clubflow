import { api } from './http.js';
export const currentCampaign = '/api/campaigns/current';
export const campaignPath = (id) => '/api/campaigns/' + encodeURIComponent(id);
export const campaignApi = {
  current: (options) => api(currentCampaign, options),
  save: (body, options) => api(currentCampaign, { ...options, method: 'PUT', body }),
  publish: (id, options) => api(campaignPath(id) + '/publish', { ...options, method: 'POST' }),
};
