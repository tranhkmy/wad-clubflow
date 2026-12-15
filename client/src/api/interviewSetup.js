import { api } from './http.js';
import { campaignPath } from './campaigns.js';
export const interviewSetupPath = (id) => campaignPath(id) + '/interview-setup';
export const interviewSlotsPath = (id) => campaignPath(id) + '/interview-slots';
export const interviewSetupApi = {
  get: (id, options) => api(interviewSetupPath(id), options),
  save: (id, body, options) => api(interviewSetupPath(id), { ...options, method: 'PUT', body }),
};
