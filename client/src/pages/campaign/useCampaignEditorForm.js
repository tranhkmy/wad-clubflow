import { useEffect, useId, useRef, useState } from 'react';

import { Failure } from '../../components/FeatureUi.jsx';
import {
  blankCampaignDraft,
  campaignDraft,
  campaignPayload,
  validateCampaign,
} from '../../utils/campaign.js';

export function useCampaignEditorForm({
  campaign,
  club,
  onSave,
  onPublish,
  canEditPublished = false,
}) {
  const prefix = useId();
  const [blankMode, setBlankMode] = useState(() =>
    Boolean(canEditPublished && campaign?.status === 'published' && !campaign.scheduleConfirmed),
  );
  const [draft, setDraft] = useState(() =>
    blankMode ? blankCampaignDraft(campaign) : campaignDraft(campaign, club),
  );
  const [alternate, setAlternate] = useState(null);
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
  const readOnly = Boolean(
    campaign?.scheduleConfirmed ||
    saved?.scheduleConfirmed ||
    ((campaign?.status === 'published' || saved?.status === 'published') && !canEditPublished),
  );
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
  function switchForm() {
    if (busy || readOnly || !saved) return;
    attempted.current = false;
    setErrors({});
    setAlternate(draft);
    setBlankMode(!blankMode);
    change(() => alternate ?? (blankMode ? campaignDraft(saved, club) : blankCampaignDraft(saved)));
  }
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
      setAlternate(null);
      setBlankMode(false);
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
      setFeedback(intent === 'publish' ? 'Campaign published.' : 'Draft saved.');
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
    blankMode,
    switchForm,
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
