import { api } from './http.js';
export const authApi = {
  login: (body, options) => api('/api/auth/login', { ...options, method: 'POST', body }),
};
