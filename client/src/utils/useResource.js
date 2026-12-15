import { useEffect, useState } from 'react';
import { api } from '../api/http.js';
export function useResource(path, token, allowMissing = false) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api(path, { token, signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setResult({ path, token, attempt, data, state: 'ready' });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setResult(
          allowMissing && error.status === 404
            ? { path, token, attempt, state: 'ready', data: null }
            : { path, token, attempt, error, state: 'error' },
        );
      });
    return () => controller.abort();
  }, [path, token, attempt, allowMissing]);
  const current =
    result?.path === path && result?.token === token && result?.attempt === attempt
      ? result
      : { state: 'loading' };
  return {
    state: current.state,
    data: current.data,
    error: current.error,
    onRetry: () => setAttempt((n) => n + 1),
  };
}
