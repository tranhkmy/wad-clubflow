import { api } from './http.js';
import { applicationPath } from './applications.js';
import { campaignPath } from './campaigns.js';
export const resultsApi = {
  saveDecision: (id, decision, options) =>
    api(applicationPath(id) + '/result', { ...options, method: 'PATCH', body: { decision } }),
  publish: (id, options) =>
    api(campaignPath(id) + '/results/publish', { ...options, method: 'POST' }),
};
