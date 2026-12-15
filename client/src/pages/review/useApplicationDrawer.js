import { useEffect, useRef, useState } from 'react';

import { useAuth } from '../../context/AuthContext.jsx';
import { applicationsApi } from '../../api/applications.js';
import { Failure } from '../../components/FeatureUi.jsx';
import { fetchCvUrl } from '../../api/cv.js';

export function useApplicationDrawer({ application, onUpdated, readOnly }) {
  const { session } = useAuth();
  const id = application.id;
  const [detail, setDetail] = useState({ state: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [cv, setCv] = useState({ state: 'loading' });
  const [note, setNote] = useState('');
  const [pending, setPending] = useState(false);
  const [actionError, setActionError] = useState(null);
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [id]);

  useEffect(() => {
    const controller = new AbortController();
    setDetail({ state: 'loading' });
    setActionError(null);
    applicationsApi
      .get(id, {
        token: session.token,
        signal: controller.signal,
      })
      .then((data) => {
        setDetail({ state: 'ready', app: data.application });
        setNote(data.application.reviewerNotes ?? '');
      })
      .catch((error) => {
        if (!controller.signal.aborted) setDetail({ state: 'error', error });
      });
    return () => controller.abort();
  }, [id, attempt, session.token]);

  useEffect(() => {
    const controller = new AbortController();
    let url = null;
    setCv({ state: 'loading' });
    fetchCvUrl(id, session.token, controller.signal)
      .then((objectUrl) => {
        if (controller.signal.aborted) {
          URL.revokeObjectURL(objectUrl);
          return;
        }
        url = objectUrl;
        setCv({ state: 'ready', url: objectUrl });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setCv({ state: 'error', message: error.message });
      });
    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, session.token]);

  async function act(body) {
    if (pending || readOnly) return;
    setPending(true);
    setActionError(null);
    try {
      const data = await applicationsApi.review(id, body, { token: session.token });
      onUpdated(data.application);
      setDetail((current) =>
        current.state === 'ready'
          ? { state: 'ready', app: { ...current.app, ...data.application } }
          : current,
      );
      if (body.reviewerNotes !== undefined) setNote(data.application.reviewerNotes ?? '');
    } catch (error) {
      setActionError(Failure(error));
    } finally {
      setPending(false);
    }
  }

  const current = application.status;

  return {
    id,
    detail,
    setAttempt,
    cv,
    note,
    setNote,
    pending,
    actionError,
    headingRef,
    act,
    current,
  };
}
