import { useCampaignEditorForm } from '../../pages/campaign/useCampaignEditorForm.js';
import React from 'react';
import { Link } from 'react-router-dom';

import { ErrorSummary, Field } from '../FeatureUi.jsx';
import { newDepartment, newPosition } from '../../utils/campaign.js';
import '../../styles/campaign.css';
import { CampaignContent } from './CampaignContent.jsx';
export function CampaignEditorForm({
  campaign,
  club,
  onSave,
  onPublish,
  onRetry,
  canEditPublished = false,
}) {
  const {
    prefix,
    draft,
    saved,
    errors,
    message,
    feedback,
    busy,
    preview,
    setPreview,
    summary,
    readOnly,
    hostClub,
    change,
    field,
    department,
    position,
    submit,
  } = useCampaignEditorForm({
    campaign: campaign,
    club: club,
    onSave: onSave,
    onPublish: onPublish,
    canEditPublished: canEditPublished,
  });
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
            <details
              key={d._key}
              className="cf-campaign-department cfui-collapse cfui-collapse-arrow"
              open={
                Object.keys(errors).some((key) => key.startsWith(`departments.${di}.`)) || undefined
              }
            >
              <summary className="cfui-collapse-title">
                <strong>{d.name.trim() || `Department ${di + 1}`}</strong>
                <span>
                  {d.positions.length} {d.positions.length === 1 ? 'position' : 'positions'}
                </span>
              </summary>
              <fieldset
                disabled={busy || readOnly}
                className="tf-stack cf-campaign-department-fields cfui-collapse-content"
              >
                <legend>Edit department {di + 1}</legend>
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
                      onChange={(e) =>
                        department(di, (item) => ({ ...item, name: e.target.value }))
                      }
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
                  <fieldset key={p._key} className="tf-stack cf-campaign-position">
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
                    <div className="tf-grid tf-grid-two">
                      <Field
                        prefix={prefix}
                        name={`departments.${di}.positions.${pi}.description`}
                        label="Position description"
                        errors={errors}
                      >
                        {(props) => (
                          <textarea
                            {...props}
                            rows={2}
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
                            rows={2}
                            value={p.requirements}
                            onChange={(e) => position(di, pi, 'requirements', e.target.value)}
                          />
                        )}
                      </Field>
                    </div>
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
            </details>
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
            className="tf-primary cfui-btn"
            disabled={busy || readOnly || !onSave || !onPublish || !hostClub}
          >
            Publish Campaign
          </button>
        </div>
      </form>
      {saved?.status === 'published' && (
        <nav className="tf-actions" aria-label="Campaign next steps">
          <Link className="tf-link-button tf-primary" to="/exec/campaigns/current/applications">
            Applications
          </Link>
          <Link className="tf-link-button" to="/exec/campaigns/current/interview-setup">
            Configure interviewers and rooms
          </Link>
          <Link className="tf-link-button" to="/recruitment">
            View public recruitment
          </Link>
        </nav>
      )}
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
