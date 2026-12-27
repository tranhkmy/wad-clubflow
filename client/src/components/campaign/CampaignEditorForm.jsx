import { buttonVariants } from '@heroui/styles';
import { initials } from '../overview/Recruitment.jsx';
import { Button as HeroButton } from '@heroui/react';
import { useCampaignEditorForm } from '../../pages/campaign/useCampaignEditorForm.js';
import React from 'react';
import { Link } from 'react-router-dom';

import { FormSection, ErrorSummary, Field } from '../FeatureUi.jsx';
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
    openPreview,
    closePreview,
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
  const positions = draft.departments.flatMap((d) => d.positions);
  return (
    <div className="tf-stack campaign-page">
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
            <HeroButton variant="secondary" type="button" onPress={onRetry}>
              Reload campaign
            </HeroButton>
          )}
        </div>
      )}
      <ErrorSummary errors={errors} message={message} elementRef={summary} />
      <p role="status" aria-live="polite">
        {busy ? 'Saving…' : feedback}
      </p>
      <div className="formlayout">
        <form noValidate onSubmit={submit} className="tf-stack" aria-busy={busy}>
          <FormSection disabled={busy || readOnly} className="tf-stack" title="Basic information">
            <div className="tf-grid tf-grid-two">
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
            </div>
            <Field prefix={prefix} name="description" label="Description" errors={errors}>
              {(props) => (
                <textarea
                  {...props}
                  value={draft.description}
                  onChange={(e) => field('description', e.target.value)}
                />
              )}
            </Field>
            <h2>Application period</h2>
            <div className="sub">Asia/Saigon (UTC+07:00)</div>
            <div className="tf-grid tf-grid-two">
              <Field prefix={prefix} name="opensAt" label="Opening date and time" errors={errors}>
                {(props) => (
                  <input
                    {...props}
                    type="datetime-local"
                    value={draft.opensAt}
                    onChange={(e) => field('opensAt', e.target.value)}
                  />
                )}
              </Field>
              <Field prefix={prefix} name="closesAt" label="Closing date and time" errors={errors}>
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
          </FormSection>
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
                className="cf-campaign-department"
                open={
                  Object.keys(errors).some((key) => key.startsWith(`departments.${di}.`)) ||
                  undefined
                }
              >
                <summary>
                  <strong>{d.name.trim() || `Department ${di + 1}`}</strong>
                  <span>
                    {d.positions.length} {d.positions.length === 1 ? 'position' : 'positions'}
                  </span>
                </summary>
                <FormSection
                  disabled={busy || readOnly}
                  className="tf-stack cf-campaign-department-fields"
                  title={'Edit department ' + (di + 1)}
                >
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
                  <HeroButton
                    variant="secondary"
                    type="button"
                    aria-label={`Remove department ${di + 1}`}
                    onPress={() =>
                      change((item) => ({
                        ...item,
                        departments: item.departments.filter((_, i) => i !== di),
                      }))
                    }
                  >
                    Remove department
                  </HeroButton>
                  {errors[`departments.${di}.positions`] && (
                    <p className="tf-field-error" role="alert">
                      {errors[`departments.${di}.positions`]}
                    </p>
                  )}
                  {!d.positions.length && <p>No positions have been added to this department.</p>}
                  {d.positions.map((p, pi) => (
                    <FormSection
                      key={p._key}
                      className="tf-stack cf-campaign-position"
                      title={'Position ' + (pi + 1)}
                    >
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
                      <HeroButton
                        variant="secondary"
                        type="button"
                        aria-label={`Remove position ${pi + 1} from department ${di + 1}`}
                        onPress={() =>
                          department(di, (item) => ({
                            ...item,
                            positions: item.positions.filter((_, i) => i !== pi),
                          }))
                        }
                      >
                        Remove position
                      </HeroButton>
                    </FormSection>
                  ))}
                  <HeroButton
                    type="button"
                    onPress={() =>
                      department(di, (item) => ({
                        ...item,
                        positions: [...item.positions, newPosition()],
                      }))
                    }
                  >
                    Add position to department {di + 1}
                  </HeroButton>
                </FormSection>
              </details>
            ))}
            <HeroButton
              type="button"
              isDisabled={busy || readOnly}
              onPress={() =>
                change((item) => ({ ...item, departments: [...item.departments, newDepartment()] }))
              }
            >
              Add department
            </HeroButton>
          </section>
          <div className="tf-actions">
            <HeroButton
              variant="secondary"
              type="submit"
              name="intent"
              value="save"
              isDisabled={busy || readOnly || !onSave || !hostClub}
            >
              Save as Draft
            </HeroButton>
            <HeroButton
              variant="secondary"
              type="button"
              isDisabled={busy || (readOnly ? !saved : !hostClub)}
              onPress={openPreview}
            >
              Preview Campaign
            </HeroButton>
            <HeroButton
              type="submit"
              name="intent"
              value="publish"
              className="tf-primary"
              isDisabled={busy || readOnly || !onSave || !onPublish || !hostClub}
            >
              Publish Campaign
            </HeroButton>
          </div>
        </form>
        <aside className="stack">
          <div className="card">
            <div className="preview-head">
              <span className={saved?.status === 'published' ? 'pill green' : 'pill'}>
                {saved?.status === 'published' ? 'Published' : 'Draft'}
              </span>
              <h2>{draft.name || 'New campaign'}</h2>
              <p className="sub">{hostClub?.name}</p>
            </div>
            <div className="preview-body">
              <h3>Campaign preview</h3>
              <p className="sub">{draft.description}</p>
              <div className="details">
                <div>
                  <span>Opening</span>
                  <b>{draft.opensAt?.replace('T', ' ') || '—'}</b>
                </div>
                <div>
                  <span>Closing</span>
                  <b>{draft.closesAt?.replace('T', ' ') || '—'}</b>
                </div>
                <div>
                  <span>Positions</span>
                  <b>{positions.length}</b>
                </div>
              </div>
            </div>
          </div>
          <div className="card pad">
            <h2>Positions</h2>
            {positions.map((p) => (
              <div className="listrow" key={p._key}>
                <span className="initial">{initials(p.title) || '–'}</span>
                <b>{p.title || 'New position'}</b>
              </div>
            ))}
          </div>
        </aside>
      </div>
      {saved?.status === 'published' && (
        <nav className="tf-actions" aria-label="Campaign next steps">
          <Link
            className={buttonVariants({ variant: 'primary' })}
            to="/exec/campaigns/current/applications"
          >
            Applications
          </Link>
          <Link
            className={buttonVariants({ variant: 'outline' })}
            to="/exec/campaigns/current/interview-setup"
          >
            Configure interviewers and rooms
          </Link>
          <Link className={buttonVariants({ variant: 'outline' })} to="/recruitment">
            View public recruitment
          </Link>
        </nav>
      )}
      {preview && (
        <section className="tf-stack" aria-label="Campaign preview">
          <h2>Preview: {preview.name || 'Campaign'}</h2>
          {!readOnly && <p>Preview only. Campaign edits are not saved.</p>}
          <CampaignContent campaign={preview} />
          <HeroButton variant="secondary" type="button" onPress={closePreview}>
            Close preview
          </HeroButton>
        </section>
      )}
    </div>
  );
}
