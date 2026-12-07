export async function authenticatedFetch(path, options, token) {
  const response = await fetch(path, options);
  if (response.status === 401 && token) {
    window.dispatchEvent(new CustomEvent('clubflow:unauthorized', { detail: token }));
  }
  return response;
}

export async function api(path, { token, body, ...options } = {}) {
  if (!path.startsWith('/api/')) throw new Error('Expected a relative API path.');
  const headers = new Headers(options.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (body !== undefined && !(body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
    body = JSON.stringify(body);
  }
  const response = await authenticatedFetch(path, { ...options, headers, body }, token);
  if (response.status === 204) return null;
  if (response.ok) return response.json();

  const result = await response.json().catch(() => null);
  const error = new Error(result?.error?.message ?? 'The request could not be completed.');
  error.status = response.status;
  error.code = result?.error?.code;
  error.fields = result?.error?.fields ?? {};
  if (error.code === 'APPLICATION_EXISTS' && typeof result?.error?.applicationId === 'string')
    error.applicationId = result.error.applicationId;
  throw error;
}
