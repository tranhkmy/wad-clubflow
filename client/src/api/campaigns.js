import { api } from './http.js';
export const currentCampaign = '/api/campaigns/current';
export const campaignPath = (id) => '/api/campaigns/' + encodeURIComponent(id);
export const campaignApi = {
  cancel: (id, options) => api(campaignPath(id) + '/cancel', { ...options, method: 'POST' }),
  close: (id, options) => api(campaignPath(id) + '/close', { ...options, method: 'POST' }),
  create: (options) => api('/api/campaigns', { ...options, method: 'POST' }),
  current: (options) => api(currentCampaign, options),
  save: (body, options) => api(currentCampaign, { ...options, method: 'PUT', body }),
  publish: (id, options) => api(campaignPath(id) + '/publish', { ...options, method: 'POST' }),
};
