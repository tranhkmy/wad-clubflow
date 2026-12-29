import { useEffect, useId, useRef, useState } from 'react';

import { Failure } from '../../components/FeatureUi.jsx';
import { campaignDraft, campaignPayload, validateCampaign } from '../../utils/campaign.js';

export function useCampaignEditorForm({
  campaign,
  club,
  onSave,
  onPublish,
  canEditPublished = false,
}) {
  const prefix = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(() => campaignDraft(campaign, club));
  const [saved, setSaved] = useState(campaign ?? null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  const [focusVersion, setFocusVersion] = useState(0);
  const [preview, setPreview] = useState(null);
  const lock = useRef(false);
  const attempted = useRef(false);
  const lastIntent = useRef('save');
  const summary = useRef(null);
  const confirmed = Boolean(campaign?.scheduleConfirmed || saved?.scheduleConfirmed);
  const canStartEditing = Boolean(
    saved?.status === 'published' && canEditPublished && !confirmed && !editing,
  );
  const readOnly = confirmed || (saved?.status === 'published' && (!canEditPublished || !editing));
  const hostClub = saved?.hostClub ?? campaign?.hostClub ?? club;
  useEffect(() => {
    if (focusVersion) summary.current?.focus();
  }, [focusVersion]);
  const change = (updater) => {
    const next = updater(draft);
    setDraft(next);
    if (attempted.current) setErrors(validateCampaign(next, lastIntent.current === 'publish'));
    setMessage('');
    setFeedback('');
    setPreview(null);
  };
  const field = (name, value) => change((d) => ({ ...d, [name]: value }));
  const department = (di, updater) =>
    change((d) => ({
      ...d,
      departments: d.departments.map((item, i) => (i === di ? updater(item) : item)),
    }));
  const position = (di, pi, name, value) =>
    department(di, (d) => ({
      ...d,
      positions: d.positions.map((item, i) => (i === pi ? { ...item, [name]: value } : item)),
    }));
  function openPreview() {
    if (lock.current) return;
    if (readOnly) {
      setPreview(saved);
      return;
    }
    setPreview({
      ...campaignPayload(draft),
      hostClub: { ...hostClub, name: draft.hostClubName.trim() },
    });
  }
  async function submit(event) {
    event.preventDefault();
    if (lock.current || readOnly) return;
    const intent = event.nativeEvent.submitter?.value || 'save';
    lastIntent.current = intent;
    attempted.current = true;
    const nextErrors = validateCampaign(draft, intent === 'publish');
    setErrors(nextErrors);
    setMessage('');
    setFeedback('');
    if (Object.keys(nextErrors).length) {
      setFocusVersion((v) => v + 1);
      return;
    }
    if (!onSave || (intent === 'publish' && !onPublish)) {
      setMessage('This action is unavailable. Please try again later.');
      setFocusVersion((v) => v + 1);
      return;
    }
    lock.current = true;
    setBusy(true);
    try {
      const payload = campaignPayload(draft);
      if (payload.hostClubName === hostClub?.name) delete payload.hostClubName;
      const response = await onSave(payload);
      let canonical = response?.campaign;
      if (!canonical?.id)
        throw new Error('The saved campaign could not be loaded. Please try again.');
      setSaved(canonical);

      if (intent === 'publish') {
        const published = await onPublish(canonical.id);
        if (!published?.campaign?.id || published.campaign.status !== 'published')
          throw new Error(
            'Publication could not be confirmed. Reload the campaign before trying again.',
          );
        canonical = published.campaign;
        setSaved(canonical);
      }
      setDraft(campaignDraft(canonical, hostClub));
      if (intent === 'publish') setEditing(false);
      setFeedback(
        intent === 'publish'
          ? 'Campaign published. This is the active campaign. Close it in Results after publishing final decisions to start another season.'
          : 'Draft saved.',
      );
    } catch (error) {
      const failure = Failure(error);
      setErrors(failure.fields);
      setMessage(failure.message);
      setFocusVersion((v) => v + 1);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return {
    prefix,
    canStartEditing,
    startEditing: () => {
      setEditing(true);
      setPreview(null);
      setFeedback('');
    },
    draft,
    saved,
    errors,
    message,
    feedback,
    busy,
    preview,
    openPreview,
    closePreview: () => setPreview(null),
    summary,
    readOnly,
    hostClub,
    change,
    field,
    department,
    position,
    submit,
  };
}
