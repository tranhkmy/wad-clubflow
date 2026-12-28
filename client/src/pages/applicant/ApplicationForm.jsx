import { buttonVariants } from '@heroui/styles';
import { Button as HeroButton } from '@heroui/react/button';
import { useApplicationForm } from './useApplicationForm.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { FormSection, DataState, ErrorSummary, Field } from '../../components/FeatureUi.jsx';
import { formatInterviewSlot, wordCount } from '../../utils/application.js';
import '../../styles/campaign.css';
import '../../styles/owned-page-layout.css';

function ApplicationFields({
  campaign,
  position,
  slots,
  slotsState,
  slotsError,
  onRetrySlots,
  existingApplications,
  initialStudent,
  onSubmit,
  onOpenApplication,
  applicationHref,
}) {
  const {
    existing,
    result,
    prefix,
    values,
    file,
    errors,
    message,
    busy,
    duplicateId,
    summary,
    change,
    changeFile,
    submit,
    availabilityError,
    availabilityId,
  } = useApplicationForm({
    campaign: campaign,
    position: position,
    slots: slots,
    slotsState: slotsState,
    existingApplications: existingApplications,
    initialStudent: initialStudent,
    onSubmit: onSubmit,
    onOpenApplication: onOpenApplication,
  });
  if (existing || result) {
    const application = existing ?? result.application;
    return (
      <div className="tf-card">
        <p role="status">
          {existing || result.created === false
            ? 'You already have an application for this position.'
            : 'Your application was received.'}
        </p>
        <Link
          className={buttonVariants({ variant: 'primary' })}
          to={applicationHref(application.id)}
        >
          Open application {application.id}
        </Link>
      </div>
    );
  }
  return (
    <div className="tf-stack">
      {!campaign.acceptingApplications && (
        <p className="tf-alert">
          This campaign is not accepting applications. Any information already entered remains
          below.
        </p>
      )}
      {campaign.scheduleConfirmed && (
        <p className="tf-alert">The confirmed campaign is read-only.</p>
      )}
      <ErrorSummary errors={errors} message={message} elementRef={summary} />
      {duplicateId && (
        <p>
          <Link to={applicationHref(duplicateId)}>Open existing application {duplicateId}</Link>
        </p>
      )}
      <form className="tf-stack" noValidate onSubmit={submit} aria-busy={busy}>
        <FormSection disabled={busy} className="tf-stack" title="Your application">
          <p>All fields are required. Dates and times use Asia/Saigon (UTC+07:00).</p>
          <Field prefix={prefix} name="positionId" label="Position" errors={errors}>
            {(props) => <input {...props} value={position.title} readOnly />}
          </Field>
          <div className="tf-grid tf-grid-two">
            <Field prefix={prefix} name="fullName" label="Full name" errors={errors}>
              {(props) => (
                <input
                  {...props}

                  required
                  autoComplete="name"
                  value={values.fullName}
                  onChange={(e) => change('fullName', e.target.value)}
                />
              )}
            </Field>
            <Field prefix={prefix} name="studentId" label="Student ID" errors={errors}>
              {(props) => (
                <input
                  {...props}

                  required
                  value={values.studentId}
                  onChange={(e) => change('studentId', e.target.value)}
                />
              )}
            </Field>
          </div>
          <Field prefix={prefix} name="email" label="Email" errors={errors}>
            {(props) => (
              <input
                {...props}
                type="email"
                required
                autoComplete="email"
                value={values.email}
                onChange={(e) => change('email', e.target.value)}
              />
            )}
          </Field>
          <Field
            prefix={prefix}
            name="cv"
            label="CV (PDF)"
            errors={errors}
            hint="One nonempty PDF, up to 5 MB."
          >
            {(props) => (
              <input
                {...props}
                type="file"
                required
                onChange={(e) => changeFile(e.target.files?.[0] ?? null)}
              />
            )}
          </Field>
          {file && (
            <p className="tf-hint">
              Selected: {file.name} ({Math.ceil(file.size / 1024)} KB)
            </p>
          )}
          <Field
            prefix={prefix}
            name="motivation"
            label="Motivation statement"
            errors={errors}
            hint={`${wordCount(values.motivation)} / 300 words`}
          >
            {(props) => (
              <textarea
                {...props}
                required
                value={values.motivation}
                onChange={(e) => change('motivation', e.target.value)}
              />
            )}
          </Field>
        </FormSection>
        <FormSection
          disabled={busy}
          aria-describedby={availabilityError ? `${availabilityId}-error` : undefined}
          title="Available interview slots (Asia/Saigon)"
        >
          <DataState
            state={slotsState}
            error={slotsError}
            onRetry={onRetrySlots}
            empty={!slots.length}
            emptyMessage="No interview slots are available. Please check again later."
          >
            {slots.map((slot, index) => (
              <label key={slot.id} className="tf-option" htmlFor={`${availabilityId}-${index}`}>
                <input
                  id={`${availabilityId}-${index}`}
                  type="checkbox"
                  checked={values.availabilitySlotIds.includes(slot.id)}
                  aria-invalid={availabilityError ? true : undefined}
                  aria-describedby={availabilityError ? `${availabilityId}-error` : undefined}
                  onChange={(e) =>
                    change(
                      'availabilitySlotIds',
                      e.target.checked
                        ? [...values.availabilitySlotIds, slot.id]
                        : values.availabilitySlotIds.filter((id) => id !== slot.id),
                    )
                  }
                />
                <span>{formatInterviewSlot(slot.startsAt, slot.endsAt)}</span>
              </label>
            ))}
          </DataState>
          {availabilityError && (
            <p id={`${availabilityId}-error`} className="tf-field-error">
              {availabilityError}
            </p>
          )}
        </FormSection>
        <div className="tf-apply-submit">
          <p className="tf-apply-submit-status" role="status">
            {busy ? 'Submitting application…' : ''}
          </p>
          <HeroButton
            className="tf-primary"
            type="submit"
            isDisabled={
              busy ||
              !onSubmit ||
              !campaign.acceptingApplications ||
              campaign.scheduleConfirmed ||
              !slots.length ||
              slotsState !== 'ready'
            }
          >
            Submit application
          </HeroButton>
        </div>
      </form>
    </div>
  );
}

export function ApplicationForm({
  campaign,
  position,
  existingApplications,
  initialStudent,
  slots = [],
  state = 'ready',
  error,
  onRetry,
  applicationsState = 'ready',
  applicationsError,
  onRetryApplications,
  slotsState = 'ready',
  slotsError,
  onRetrySlots,
  onSubmit,
  onOpenApplication,
  applicationHref = (id) => `/applications/${encodeURIComponent(id)}`,
}) {
  const ownState = existingApplications == null ? 'loading' : applicationsState;
  return (
    <section className="thuy-feature tf-stack tf-apply-page">
      <header>
        <p className="tf-eyebrow">Application</p>
        <h1>Apply{position?.title ? ` for ${position.title}` : ' for a position'}</h1>
        {campaign && <p className="tf-lead">{campaign.name}</p>}
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!campaign || !position}
        emptyMessage="This campaign or position is unavailable."
      >
        <DataState state={ownState} error={applicationsError} onRetry={onRetryApplications}>
          {campaign && position && existingApplications && (
            <ApplicationFields
              key={`${campaign.id}:${position.id}`}
              {...{
                campaign,
                position,
                existingApplications,
                initialStudent,
                slots,
                slotsState,
                slotsError,
                onRetrySlots,
                onSubmit,
                onOpenApplication,
                applicationHref,
              }}
            />
          )}
        </DataState>
      </DataState>
    </section>
  );
}
