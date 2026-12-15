import { api } from './http.js';
import { campaignPath } from './campaigns.js';
const schedulePath = (id) => campaignPath(id) + '/schedule';
export const schedulingApi = {
  get: (id, options) => api(schedulePath(id), options),
  generate: (id, options) => api(schedulePath(id) + '/generate', { ...options, method: 'POST' }),
  validate: (id, options) => api(schedulePath(id) + '/validate', { ...options, method: 'POST' }),
  save: (id, options) => api(schedulePath(id), { ...options, method: 'PUT' }),
  confirm: (id, options) => api(schedulePath(id) + '/confirm', { ...options, method: 'POST' }),
};
