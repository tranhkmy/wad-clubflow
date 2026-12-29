import { api } from './http.js';
export const interviewsPath = '/api/interviews/mine';
export const interviewPath = (id) => '/api/interviews/' + encodeURIComponent(id);
export const interviewsApi = {
  assess: (id, body, options) =>
    api(interviewPath(id) + '/assessment', { ...options, method: 'PUT', body }),
};
export const interviewHistoryPath = '/api/interviews/history';
