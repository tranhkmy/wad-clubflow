import { CampaignActions } from './CampaignActions.jsx';
import { useCampaignResults } from '../../pages/campaign/useCampaignResults.js';
import Trash2 from 'lucide-react/icons/trash-2';
import { CampaignDateTime } from './CampaignDateTime.jsx';
import Eye from 'lucide-react/icons/eye';
import ArrowRight from 'lucide-react/icons/arrow-right';
import Plus from 'lucide-react/icons/plus';
import { initials } from '../overview/Recruitment.jsx';
import { Button as HeroButton } from '@heroui/react/button';
import { useCampaignEditorForm } from '../../pages/campaign/useCampaignEditorForm.js';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { FormSection, ReadOnlyNotice, ErrorSummary, Field } from '../FeatureUi.jsx';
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
    canStartEditing,
    startEditing,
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
  const results = useCampaignResults(saved);
  const [addedKey, setAddedKey] = useState(null);
  function addDepartment() {
    const added = newDepartment();
    change((item) => ({ ...item, departments: [...item.departments, added] }));
    setAddedKey(added._key);
  }
  function textField(name, placeholder) {
    return {
      placeholder,
      value: draft[name],
      onChange: (event) => field(name, event.target.value),
    };
  }
  const positions = draft.departments.flatMap((d) => d.positions);
  return (
    <div className="tf-stack campaign-page">
      {saved && (
        <header className="record-row">
          <h1>Campaign settings</h1>
          <div className="season-toolbar">
            {' '}
            {canStartEditing && (
              <HeroButton type="button" size="sm" onPress={startEditing}>
                Edit current campaign
              </HeroButton>
            )}
            <CampaignActions campaign={saved} results={results} />
          </div>
        </header>
      )}
      {readOnly && !canStartEditing && (
        <ReadOnlyNotice
          title={
            campaign?.scheduleConfirmed || saved?.scheduleConfirmed
              ? 'Schedule confirmed'
              : 'Campaign published'
          }
        >
          Campaign settings are now read-only.
        </ReadOnlyNotice>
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
      {readOnly && campaign?.scheduleConfirmed && (
        <div className="record-row">
          <Link className="button button--outline" to="/exec/campaigns/current/results">
            Results &amp; campaign closure
          </Link>
          <Link className="button button--outline" to="/exec/campaigns/history">
            Campaign history
          </Link>
        </div>
      )}
      {saved && (!readOnly || canStartEditing) && (
        <div className="tf-actions justify-end">
          <p className="grow campaign-save-note">
            Saving replaces the current campaign details. Existing applications stay linked.
          </p>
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
              <Field
                prefix={prefix}
                name="hostClubName"
                label="Host club"
                errors={{ ...errors, hostClubName: errors.hostClubName || errors.hostClubId }}
              >
                {(props) => <input {...props} {...textField('hostClubName', 'Enter club name')} />}
              </Field>
              <Field prefix={prefix} name="name" label="Campaign name" errors={errors}>
                {(props) => <input {...props} {...textField('name', 'Enter campaign name')} />}
              </Field>
            </div>
            <Field prefix={prefix} name="description" label="Description" errors={errors}>
              {(props) => (
                <textarea {...props} {...textField('description', 'Describe the campaign')} />
              )}
            </Field>
            <div className="record-row">
              <h2>Application period</h2>
              <small className="sub">Asia/Saigon (UTC+7)</small>
            </div>
            <div className="tf-grid tf-grid-two">
              {['opensAt', 'closesAt'].map((name) => (
                <Field
                  key={name}
                  prefix={prefix}
                  name={name}
                  label={name === 'opensAt' ? 'Opening date and time' : 'Closing date and time'}
                  errors={errors}
                >
                  {(props) => (
                    <CampaignDateTime
                      {...props}
                      value={draft[name]}
                      onChange={(value) => field(name, value)}
                    />
                  )}
                </Field>
              ))}
            </div>
            <Field
              prefix={prefix}
              name="instructions"
              label="Application instructions"
              errors={errors}
            >
              {(props) => (
                <textarea {...props} {...textField('instructions', 'Explain how to apply')} />
              )}
            </Field>
          </FormSection>
          <section className="tf-stack" aria-label="Department editor">
            <div className="flex items-center justify-between gap-3">
              <h2>Departments and positions</h2>
              <HeroButton
                variant="outline"
                size="sm"
                type="button"
                isDisabled={busy || readOnly}
                onPress={addDepartment}
              >
                <Plus size={16} aria-hidden="true" /> Add department
              </HeroButton>
            </div>
            {errors.departments && (
              <p className="tf-field-error" role="alert">
                {errors.departments}
              </p>
            )}
            {!draft.departments.length && <p>No departments have been added.</p>}
            {draft.departments.map((d, di) => (
              <div key={d._key} className="department-card">
                <details
                  className="cf-campaign-department"
                  open={
                    d._key === addedKey ||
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
                          autoFocus={addedKey === d._key}
                          placeholder="Enter department name"
                          value={d.name}
                          onChange={(e) =>
                            department(di, (item) => ({ ...item, name: e.target.value }))
                          }
                        />
                      )}
                    </Field>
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
                                placeholder="Enter position title"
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
                                placeholder="Number of openings"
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
                                placeholder="Describe the role"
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
                                placeholder="List the requirements"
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
                    <div className="department-actions">
                      {' '}
                      <HeroButton
                        type="button"
                        size="sm"
                        isDisabled={busy || readOnly}
                        aria-label={`Add position to department ${di + 1}`}
                        onPress={() =>
                          department(di, (item) => ({
                            ...item,
                            positions: [...item.positions, newPosition()],
                          }))
                        }
                      >
                        <Plus size={15} aria-hidden="true" /> Add position
                      </HeroButton>
                      <HeroButton
                        className="remove-department"
                        variant="danger-soft"
                        type="button"
                        size="sm"
                        isDisabled={busy || readOnly}
                        aria-label={`Remove department ${di + 1}`}
                        title="Remove department"
                        onPress={() => {
                          change((item) => ({
                            ...item,
                            departments: item.departments.filter((_, i) => i !== di),
                          }));
                        }}
                      >
                        <Trash2 size={15} aria-hidden="true" /> Remove department
                      </HeroButton>
                    </div>{' '}
                  </FormSection>
                </details>
              </div>
            ))}
          </section>
          <div className="grid grid-cols-2 gap-3 max-sm:[&>button]:w-full! sm:flex sm:flex-wrap sm:justify-end">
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
              className="tf-primary col-span-2"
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
                {saved?.status === 'published' ? 'Active' : 'Draft'}
              </span>
              <h2>{draft.name || 'New campaign'}</h2>
              <p className="sub">{draft.hostClubName}</p>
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
            {!positions.length && (
              <p className="sub">Add a department, then create its first position.</p>
            )}
            {positions.map((p) => (
              <div className="listrow" key={p._key}>
                <span className="initial">{initials(p.title) || '–'}</span>
                <b>{p.title || 'New position'}</b>
              </div>
            ))}
          </div>
          {saved?.status === 'published' && (
            <nav className="card pad" aria-label="Campaign next steps">
              <h2>Next steps</h2>
              {[
                ['Applications', '/exec/campaigns/current/applications'],
                ['Configure interviewers and rooms', '/exec/campaigns/current/interview-setup'],
                ['View public recruitment', '/recruitment'],
              ].map(([label, to]) => (
                <Link key={to} className="listrow" to={to}>
                  <span className="grow">{label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          )}
        </aside>
      </div>
      {preview && (
        <section className="record-stack campaign-preview" aria-label="Campaign preview">
          <div className="record-band">
            <span className="record-icon">
              <Eye size={20} aria-hidden="true" />
            </span>
            <div className="record-id">
              <h2>Preview: {preview.name || 'Campaign'}</h2>
              {!readOnly && <small>Preview only. Campaign edits are not saved.</small>}
            </div>
            <HeroButton variant="outline" size="sm" type="button" onPress={closePreview}>
              Close preview
            </HeroButton>
          </div>
          <CampaignContent campaign={preview} />
        </section>
      )}
    </div>
  );
}
