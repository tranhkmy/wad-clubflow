import { api } from './http.js';
import { campaignPath } from './campaigns.js';
export const ownPath = '/api/applications/mine';
export const notificationsPath = '/api/notifications/mine';
export const applicationPath = (id) => '/api/applications/' + encodeURIComponent(id);
export const applicationsApi = {
  get: (id, options) => api(applicationPath(id), options),
  submit: (campaignId, body, options) =>
    api(campaignPath(campaignId) + '/applications', { ...options, method: 'POST', body }),
  review: (id, body, options) =>
    api(applicationPath(id) + '/review', { ...options, method: 'PATCH', body }),
};
