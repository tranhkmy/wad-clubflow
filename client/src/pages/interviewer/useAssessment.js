import { useRef, useState } from 'react';

import { useAuth } from '../../context/AuthContext.jsx';
import { interviewsApi } from '../../api/interviews.js';
import { Failure } from '../../components/FeatureUi.jsx';

export function useAssessment({ interview, onSaved }) {
  const { session } = useAuth();
  const [notes, setNotes] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const summaryRef = useRef(null);

  async function submit(event) {
    event.preventDefault();
    if (pendingRef.current) return;
    const trimmed = notes.trim();
    const clientErrors = {};
    if (trimmed.length < 1 || trimmed.length > 1000)
      clientErrors.notes = 'Enter notes of 1 to 1000 characters.';
    if (!recommendation) clientErrors.recommendation = 'Choose pass or fail.';
    setErrors(clientErrors);
    setMessage(null);
    if (Object.keys(clientErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }
    pendingRef.current = true;
    setPending(true);
    try {
      const data = await interviewsApi.assess(
        interview.id,
        { notes: trimmed, recommendation },
        { token: session.token },
      );
      onSaved(data.assessment);
    } catch (failure) {
      const explained = Failure(failure);
      setErrors(explained.fields);
      setMessage(explained.message);
      summaryRef.current?.focus();
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return {
    notes,
    setNotes,
    recommendation,
    setRecommendation,
    errors,
    message,
    pending,
    summaryRef,
    submit,
  };
}
