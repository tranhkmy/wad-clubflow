import { useEffect, useRef, useState } from 'react';

import { Failure } from '../../components/FeatureUi.jsx';

export function useApplicationDetail({ application, onOpenCv }) {
  const [cvBusy, setCvBusy] = useState(false);
  const [cvError, setCvError] = useState('');
  const pending = useRef(false);
  useEffect(() => {
    setCvError('');
  }, [application?.id]);
  async function openCv() {
    if (pending.current || !onOpenCv || !application) return;
    pending.current = true;
    setCvBusy(true);
    setCvError('');
    try {
      await onOpenCv(application.id);
    } catch (error) {
      setCvError(Failure(error).message);
    } finally {
      pending.current = false;
      setCvBusy(false);
    }
  }

  return { cvBusy, cvError, openCv };
}
