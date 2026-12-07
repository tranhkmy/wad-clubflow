import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DataState, ErrorSummary, Failure, Field, formatDateTime } from './FeatureUi.jsx';
import {
  campaignDraft,
  campaignPayload,
  newDepartment,
  newPosition,
  validateCampaign,
} from './campaignModel.js';
import './features.css';

export function CampaignContent({ campaign, applyHref }) {
  return (
    <div className="tf-stack">
      <section className="tf-card" aria-label="Campaign details">
        <h2>Campaign details</h2>
        <p className="tf-prose">{campaign.description || 'Description not provided.'}</p>
        <dl>
          <dt>Host club</dt>
          <dd>{campaign.hostClub?.name || 'Not provided'}</dd>
          <dt>Applications open</dt>
          <dd>{formatDateTime(campaign.opensAt)} (Asia/Saigon)</dd>
          <dt>Applications close</dt>
          <dd>{formatDateTime(campaign.closesAt)} (Asia/Saigon)</dd>
          <dt>Application instructions</dt>
          <dd className="tf-prose">{campaign.instructions || 'Instructions not provided.'}</dd>
        </dl>
      </section>
      <section aria-label="Departments and positions">
        <h2>Departments and positions</h2>
        {!campaign.departments?.length && (
          <p className="tf-alert">No departments or positions are available.</p>
        )}
        <div className="tf-stack">
          {(campaign.departments ?? []).map((department, di) => (
            <section className="tf-card" key={department.id ?? di}>
              <h3>{department.name || 'Department name not provided'}</h3>
              {!department.positions?.length && (
                <p>No positions are available in this department.</p>
              )}
              <div className="tf-grid tf-grid-two">
                {(department.positions ?? []).map((position, pi) => (
                  <section key={position.id ?? pi} className="tf-card">
                    <h4>{position.title || 'Position title not provided'}</h4>
                    <p>Recruitment quota: {position.quota ?? 'Not provided'}</p>
                    <p className="tf-prose">
                      {position.description || 'Description not provided.'}
                    </p>
                    <p className="tf-prose">
                      <strong>Requirements:</strong> {position.requirements || 'Not provided'}
                    </p>
                    {applyHref && position.id && campaign.acceptingApplications && (
                      <Link className="tf-link-button tf-primary" to={applyHref(position.id)}>
                        Apply for {position.title}
                      </Link>
                    )}
                  </section>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PublicCampaign({
  campaign,
  state = 'ready',
  error,
  onRetry,
  applyHref = (id) => `/apply/${encodeURIComponent(id)}`,
}) {
  return (
    <section className="thuy-feature tf-stack">
      <header>
        <p className="tf-eyebrow">Recruitment</p>
        <h1>{campaign?.name || 'Recruitment campaign'}</h1>
        {campaign && (
          <p className="tf-lead">
            {campaign.acceptingApplications
              ? 'Applications are open.'
              : 'Applications are not currently open.'}
          </p>
        )}
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!campaign}
        emptyMessage="No published recruitment campaign is available."
      >
        {campaign && <CampaignContent campaign={campaign} applyHref={applyHref} />}
      </DataState>
    </section>
  );
}

function CampaignEditorForm({
  campaign,
  club,
  onSave,
  onPublish,
  onRetry,
  canEditPublished = false,
}) {
  const prefix = useId();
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
  const readOnly = Boolean(
    campaign?.scheduleConfirmed ||
    saved?.scheduleConfirmed ||
    ((campaign?.status === 'published' || saved?.status === 'published') && !canEditPublished),
  );
  const hostClub = campaign?.hostClub ?? saved?.hostClub ?? club;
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
      const response = await onSave(campaignPayload(draft));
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
      if (intent === 'preview') setPreview(canonical);
      setFeedback(
        intent === 'publish'
          ? 'Campaign published.'
          : intent === 'preview'
            ? 'Preview shows the saved campaign.'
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
  return (
    <div className="tf-stack">
      {readOnly && (
        <p className="tf-alert">
          {campaign?.scheduleConfirmed || saved?.scheduleConfirmed
            ? 'The confirmed campaign configuration is read-only.'
            : 'This campaign is published.'}
        </p>
      )}
      {!hostClub && (
        <div className="tf-alert">
          <p>Host club information is unavailable.</p>
          {onRetry && (
            <button type="button" onClick={onRetry}>
              Reload campaign
            </button>
          )}
        </div>
      )}
      <ErrorSummary errors={errors} message={message} elementRef={summary} />
      <p role="status" aria-live="polite">
        {busy ? 'Saving…' : feedback}
      </p>
      <form noValidate onSubmit={submit} className="tf-stack" aria-busy={busy}>
        <fieldset disabled={busy || readOnly} className="tf-stack">
          <legend>Campaign information</legend>
          <Field prefix={prefix} name="hostClubId" label="Host club" errors={errors}>
            {(props) => <input {...props} value={hostClub?.name ?? ''} readOnly />}
          </Field>
          <Field prefix={prefix} name="name" label="Campaign name" errors={errors}>
            {(props) => (
              <input
                {...props}
                value={draft.name}
                onChange={(e) => field('name', e.target.value)}
              />
            )}
          </Field>
          <Field prefix={prefix} name="description" label="Description" errors={errors}>
            {(props) => (
              <textarea
                {...props}
                value={draft.description}
                onChange={(e) => field('description', e.target.value)}
              />
            )}
          </Field>
          <div className="tf-grid tf-grid-two">
            <Field
              prefix={prefix}
              name="opensAt"
              label="Opening date and time"
              errors={errors}
              hint="Asia/Saigon (UTC+07:00)"
            >
              {(props) => (
                <input
                  {...props}
                  type="datetime-local"
                  value={draft.opensAt}
                  onChange={(e) => field('opensAt', e.target.value)}
                />
              )}
            </Field>
            <Field
              prefix={prefix}
              name="closesAt"
              label="Closing date and time"
              errors={errors}
              hint="Asia/Saigon (UTC+07:00)"
            >
              {(props) => (
                <input
                  {...props}
                  type="datetime-local"
                  value={draft.closesAt}
                  onChange={(e) => field('closesAt', e.target.value)}
                />
              )}
            </Field>
          </div>
          <Field
            prefix={prefix}
            name="instructions"
            label="Application instructions"
            errors={errors}
          >
            {(props) => (
              <textarea
                {...props}
                value={draft.instructions}
                onChange={(e) => field('instructions', e.target.value)}
              />
            )}
          </Field>
        </fieldset>
        <section className="tf-stack" aria-label="Department editor">
          <h2>Departments and positions</h2>
          {errors.departments && (
            <p className="tf-field-error" role="alert">
              {errors.departments}
            </p>
          )}
          {!draft.departments.length && <p>No departments have been added.</p>}
          {draft.departments.map((d, di) => (
            <fieldset key={d._key} disabled={busy || readOnly} className="tf-stack">
              <legend>Department {di + 1}</legend>
              <Field
                prefix={prefix}
                name={`departments.${di}.name`}
                label="Department name"
                errors={errors}
              >
                {(props) => (
                  <input
                    {...props}
                    value={d.name}
                    onChange={(e) => department(di, (item) => ({ ...item, name: e.target.value }))}
                  />
                )}
              </Field>
              <button
                type="button"
                aria-label={`Remove department ${di + 1}`}
                onClick={() =>
                  change((item) => ({
                    ...item,
                    departments: item.departments.filter((_, i) => i !== di),
                  }))
                }
              >
                Remove department
              </button>
              {errors[`departments.${di}.positions`] && (
                <p className="tf-field-error" role="alert">
                  {errors[`departments.${di}.positions`]}
                </p>
              )}
              {!d.positions.length && <p>No positions have been added to this department.</p>}
              {d.positions.map((p, pi) => (
                <fieldset key={p._key} className="tf-stack">
                  <legend>Position {pi + 1}</legend>
                  <div className="tf-grid tf-grid-two">
                    <Field
                      prefix={prefix}
                      name={`departments.${di}.positions.${pi}.title`}
                      label="Position title"
                      errors={errors}
                    >
                      {(props) => (
                        <input
                          {...props}
                          value={p.title}
                          onChange={(e) => position(di, pi, 'title', e.target.value)}
                        />
                      )}
                    </Field>
                    <Field
                      prefix={prefix}
                      name={`departments.${di}.positions.${pi}.quota`}
                      label="Recruitment quota"
                      errors={errors}
                    >
                      {(props) => (
                        <input
                          {...props}
                          type="number"
                          min="1"
                          step="1"
                          value={p.quota}
                          onChange={(e) => position(di, pi, 'quota', e.target.value)}
                        />
                      )}
                    </Field>
                  </div>
                  <Field
                    prefix={prefix}
                    name={`departments.${di}.positions.${pi}.description`}
                    label="Position description"
                    errors={errors}
                  >
                    {(props) => (
                      <textarea
                        {...props}
                        value={p.description}
                        onChange={(e) => position(di, pi, 'description', e.target.value)}
                      />
                    )}
                  </Field>
                  <Field
                    prefix={prefix}
                    name={`departments.${di}.positions.${pi}.requirements`}
                    label="Requirements"
                    errors={errors}
                  >
                    {(props) => (
                      <textarea
                        {...props}
                        value={p.requirements}
                        onChange={(e) => position(di, pi, 'requirements', e.target.value)}
                      />
                    )}
                  </Field>
                  <button
                    type="button"
                    aria-label={`Remove position ${pi + 1} from department ${di + 1}`}
                    onClick={() =>
                      department(di, (item) => ({
                        ...item,
                        positions: item.positions.filter((_, i) => i !== pi),
                      }))
                    }
                  >
                    Remove position
                  </button>
                </fieldset>
              ))}
              <button
                type="button"
                onClick={() =>
                  department(di, (item) => ({
                    ...item,
                    positions: [...item.positions, newPosition()],
                  }))
                }
              >
                Add position to department {di + 1}
              </button>
            </fieldset>
          ))}
          <button
            type="button"
            disabled={busy || readOnly}
            onClick={() =>
              change((item) => ({ ...item, departments: [...item.departments, newDepartment()] }))
            }
          >
            Add department
          </button>
        </section>
        <div className="tf-actions">
          <button
            type="submit"
            name="intent"
            value="save"
            disabled={busy || readOnly || !onSave || !hostClub}
          >
            Save as Draft
          </button>
          {readOnly ? (
            <button type="button" disabled={busy || !saved} onClick={() => setPreview(saved)}>
              Preview Campaign
            </button>
          ) : (
            <button
              type="submit"
              name="intent"
              value="preview"
              disabled={busy || !onSave || !hostClub}
            >
              Preview Campaign
            </button>
          )}
          <button
            type="submit"
            name="intent"
            value="publish"
            className="tf-primary"
            disabled={busy || readOnly || !onSave || !onPublish || !hostClub}
          >
            Publish Campaign
          </button>
        </div>
      </form>
      {preview && (
        <section className="tf-stack" aria-label="Campaign preview">
          <h2>Preview: {preview.name || 'Campaign'}</h2>
          <CampaignContent campaign={preview} />
          <button type="button" onClick={() => setPreview(null)}>
            Close preview
          </button>
        </section>
      )}
    </div>
  );
}

export function CampaignEditor({
  campaign,
  club,
  state = 'ready',
  error,
  onRetry,
  onSave,
  onPublish,
  canEditPublished,
}) {
  return (
    <section className="thuy-feature tf-stack">
      <header>
        <p className="tf-eyebrow">Campaign management</p>
        <h1>{campaign ? 'Edit recruitment campaign' : 'Create recruitment campaign'}</h1>
        <p className="tf-lead">
          Prepare the campaign and its positions. Required publication fields are checked before
          publishing.
        </p>
      </header>
      <DataState state={state} error={error} onRetry={onRetry}>
        <CampaignEditorForm
          key={campaign?.id ?? 'new'}
          {...{ campaign, club, onRetry, onSave, onPublish, canEditPublished }}
        />
      </DataState>
    </section>
  );
}
