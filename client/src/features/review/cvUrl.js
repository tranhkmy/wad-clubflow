import { authenticatedFetch } from '../../shared/api.js';

// Loads a protected CV with the signed-in bearer token and returns an object URL.
// The caller must revoke the URL with URL.revokeObjectURL when it is no longer shown.
export async function fetchCvUrl(applicationId, token, signal) {
  const response = await authenticatedFetch(
    `/api/applications/${encodeURIComponent(applicationId)}/cv`,
    {
      headers: { Authorization: `Bearer ${token}` },
      signal,
    },
    token,
  );
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    const error = new Error(body?.error?.message ?? 'The CV could not be loaded.');
    error.status = response.status;
    throw error;
  }
  return URL.createObjectURL(await response.blob());
}
