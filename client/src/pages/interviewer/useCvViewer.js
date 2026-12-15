import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { fetchCvUrl } from '../../api/cv.js';

export function useCvViewer({ applicationId }) {
  const { session } = useAuth();
  const [cv, setCv] = useState({ state: 'idle' });
  const urlRef = useRef(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  async function load() {
    setCv({ state: 'loading' });
    try {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = await fetchCvUrl(applicationId, session.token);
      urlRef.current = url;
      setCv({ state: 'ready', url });
    } catch (failure) {
      setCv({ state: 'error', message: failure.message });
    }
  }

  return { cv, load };
}
