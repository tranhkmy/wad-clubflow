import LockKeyhole from 'lucide-react/icons/lock-keyhole';
import { LoadingState } from './LoadingState.jsx';
import { Button as HeroButton } from '@heroui/react/button';
import { Card } from '@heroui/react/card';
import React from 'react';

export function ReadOnlyNotice({ title = 'Schedule confirmed', children }) {
  return (
    <div className="tf-alert read-only-notice" role="status">
      <span className="notice-icon" aria-hidden="true">
        <LockKeyhole size={18} />
      </span>
      <div>
        <strong>{title}</strong>
        <span>{children}</span>
      </div>
    </div>
  );
}

export function fieldId(prefix, name) {
  return `${prefix}-${name.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
}

export function FormSection({ title, className = '', children, ...props }) {
  const titleId = React.useId();
  return (
    <fieldset {...props} aria-labelledby={titleId} className={`pad ${className}`}>
      <Card.Title
        id={titleId}
        render={(props) => <h2 {...props} />}
        className="col-span-full font-bold"
      >
        {title}
      </Card.Title>
      {children}
    </fieldset>
  );
}

export function Field({ prefix, name, label, errors = {}, hint, children }) {
  const id = fieldId(prefix, name);
  const error = errors[name];
  const describedBy =
    [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className="tf-field">
      <label htmlFor={id}>{label}</label>
      {hint && (
        <p id={`${id}-hint`} className="tf-hint">
          {hint}
        </p>
      )}
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {error && (
        <p id={`${id}-error`} className="tf-field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ErrorSummary({ errors, message, elementRef }) {
  if (!message && !Object.keys(errors).length) return null;
  return (
    <div ref={elementRef} className="tf-alert tf-alert-error" role="alert" tabIndex={-1}>
      <p>{message || 'Check the highlighted fields.'}</p>
      {Object.keys(errors).length > 0 && (
        <ul>
          {Object.entries(errors).map(([key, text]) => (
            <li key={key}>{text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Failure(error) {
  const payload = error?.error ?? error;
  return {
    message:
      typeof payload?.message === 'string'
        ? payload.message
        : 'The action could not be completed. Please try again.',
    fields: payload?.fields && typeof payload.fields === 'object' ? payload.fields : {},
  };
}

export function DataState({
  state = 'ready',
  error,
  onRetry,
  empty,
  emptyMessage,
  emptyFallback,
  loadingFallback,
  loadingLabel,
  loadingVariant,
  children,
}) {
  if (state === 'loading')
    return loadingFallback ?? <LoadingState label={loadingLabel} variant={loadingVariant} />;
  if (state === 'error')
    return (
      <div className="tf-alert tf-alert-error" role="alert">
        <p>{Failure(error).message}</p>
        <HeroButton variant="secondary" type="button" onPress={onRetry} isDisabled={!onRetry}>
          Retry
        </HeroButton>
      </div>
    );
  if (empty) return emptyFallback ?? <p className="tf-alert">{emptyMessage}</p>;
  return children;
}

export function formatDateTime(value) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return 'Not provided';
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function ScreeningStatus({ status }) {
  const labels = { submitted: 'Submitted', shortlisted: 'Shortlisted', rejected: 'Rejected' };
  return (
    <span className={`tf-badge tf-status-${labels[status] ? status : 'unknown'}`}>
      {labels[status] || 'Status unavailable'}
    </span>
  );
}
