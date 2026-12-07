import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DataState,
  ErrorSummary,
  Failure,
  Field,
  fieldId,
  formatDateTime,
} from '../campaign/FeatureUi.jsx';
import {
  applicationFormData,
  existingApplication,
  validateApplication,
  wordCount,
  isPdfContent,
} from './applicationModel.js';
import '../campaign/features.css';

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
  const prefix = useId();
  const [values, setValues] = useState(() => ({
    fullName: initialStudent?.fullName ?? '',
    studentId: initialStudent?.studentId ?? '',
    email: initialStudent?.email ?? '',
    motivation: '',
    availabilitySlotIds: [],
  }));
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [duplicateId, setDuplicateId] = useState(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const attempted = useRef(false);
  const pending = useRef(false);
  const opened = useRef(null);
  const summary = useRef(null);
  const existing = existingApplication(existingApplications, campaign.id, position.id);
  useEffect(() => {
    if (focusVersion) summary.current?.focus();
  }, [focusVersion]);
  useEffect(() => {
    if (existing && onOpenApplication && opened.current !== existing.id) {
      opened.current = existing.id;
      onOpenApplication(existing.id);
    }
  }, [existing?.id, onOpenApplication]);
  const change = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    setMessage('');
    if (attempted.current) setErrors(validateApplication(next, file, slots, position.id));
  };
  const changeFile = (next) => {
    setFile(next);
    setMessage('');
    if (attempted.current) setErrors(validateApplication(values, next, slots, position.id));
  };
  async function submit(event) {
    event.preventDefault();
    if (
      pending.current ||
      result ||
      !campaign.acceptingApplications ||
      campaign.scheduleConfirmed ||
      slotsState !== 'ready'
    )
      return;
    const duplicate = existingApplication(existingApplications, campaign.id, position.id);
    if (duplicate) {
      setResult({ application: duplicate, created: false });
      onOpenApplication?.(duplicate.id);
      return;
    }
    attempted.current = true;
    const nextErrors = validateApplication(values, file, slots, position.id);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length) {
      setFocusVersion((v) => v + 1);
      return;
    }
    if (!onSubmit) {
      setMessage('This action is unavailable. Please try again later.');
      setFocusVersion((v) => v + 1);
      return;
    }
    pending.current = true;
    setBusy(true);
    try {
      if (!(await isPdfContent(file))) {
        setErrors({ cv: 'Choose a valid PDF no larger than 5 MB.' });
        setFocusVersion((v) => v + 1);
        return;
      }
      const response = await onSubmit(applicationFormData(values, file, position.id));
      if (!response?.application?.id || typeof response.created !== 'boolean')
        throw new Error(
          'Your application could not be confirmed. Check My applications before submitting again.',
        );
      setResult(response);
      onOpenApplication?.(response.application.id);
    } catch (error) {
      if (error.code === 'APPLICATION_EXISTS' && typeof error.applicationId === 'string')
        setDuplicateId(error.applicationId);
      const failure = Failure(error);
      setErrors(failure.fields);
      setMessage(failure.message);
      setFocusVersion((v) => v + 1);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  if (existing || result) {
    const application = existing ?? result.application;
    return (
      <div className="tf-card">
        <p role="status">
          {existing || result.created === false
            ? 'You already have an application for this position.'
            : 'Your application was received.'}
        </p>
        <Link className="tf-link-button tf-primary" to={applicationHref(application.id)}>
          Open application {application.id}
        </Link>
      </div>
    );
  }
  const availabilityError =
    errors.availabilitySlotIds ??
    Object.entries(errors).find(([key]) => key.startsWith('availabilitySlotIds.'))?.[1];
  const availabilityId = fieldId(prefix, 'availabilitySlotIds');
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
        <fieldset disabled={busy} className="tf-stack">
          <legend>Your application</legend>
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
        </fieldset>
        <fieldset
          disabled={busy}
          aria-describedby={availabilityError ? `${availabilityId}-error` : undefined}
        >
          <legend>Available interview slots</legend>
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
                <span>
                  {formatDateTime(slot.startsAt)} – {formatDateTime(slot.endsAt)}
                </span>
              </label>
            ))}
          </DataState>
          {availabilityError && (
            <p id={`${availabilityId}-error`} className="tf-field-error">
              {availabilityError}
            </p>
          )}
        </fieldset>
        <p role="status" aria-live="polite">
          {busy ? 'Submitting application…' : ''}
        </p>
        <button
          className="tf-primary"
          type="submit"
          disabled={
            busy ||
            !onSubmit ||
            !campaign.acceptingApplications ||
            campaign.scheduleConfirmed ||
            !slots.length ||
            slotsState !== 'ready'
          }
        >
          Submit application
        </button>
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
    <section className="thuy-feature tf-stack">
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
