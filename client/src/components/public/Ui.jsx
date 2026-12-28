import { Button as HeroButton } from '@heroui/react/button';
import { buttonVariants } from '@heroui/styles';
import React, { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';

export function Button({
  to,
  variant = 'primary',
  className = '',
  children,
  onClick,
  disabled,
  ...props
}) {
  const heroVariant = variant === 'text' ? 'ghost' : variant === 'outline' ? 'outline' : 'primary';
  const classes = `cf-button cf-button-${variant} ${className}`;
  return to ? (
    <Link
      className={buttonVariants({ variant: heroVariant, className: classes })}
      onClick={onClick}
      to={to}
      {...props}
    >
      {children}
    </Link>
  ) : (
    <HeroButton
      type="button"
      variant={heroVariant}
      isDisabled={disabled}
      onPress={onClick}
      className={classes}
      {...props}
    >
      {children}
    </HeroButton>
  );
}
export function IconButton({ label, children, ...props }) {
  return (
    <button type="button" className="cf-icon-button" aria-label={label} {...props}>
      {children}
    </button>
  );
}
export function Container({ className = '', children, ...props }) {
  return (
    <div className={`cf-container ${className}`} {...props}>
      {children}
    </div>
  );
}
export function Section({ tone = 'white', className = '', children, ...props }) {
  return (
    <section className={`cf-section cf-tone-${tone} ${className}`} {...props}>
      {children}
    </section>
  );
}
export function Typography({ as: Tag = 'p', className = '', children, ...props }) {
  return (
    <Tag className={`cf-type ${className}`} {...props}>
      {children}
    </Tag>
  );
}
export function StatusIndicator({ open, children }) {
  return (
    <span className={`cf-status ${open ? 'cf-status-open' : ''}`}>
      <span aria-hidden="true" />
      {children}
    </span>
  );
}
export function Accordion({ title, children, ...props }) {
  return (
    <details className="cf-accordion" {...props}>
      <summary>
        {title}
        <span aria-hidden="true">+</span>
      </summary>
      <div className="cf-accordion-content">{children}</div>
    </details>
  );
}
export function Card({ children, className = '', ...props }) {
  return (
    <div className={`cf-card ${className}`} {...props}>
      {children}
    </div>
  );
}
function FormControl({ as: Tag, label, id, hint, error, ...props }) {
  const generated = useId();
  const controlId = id || generated;
  return (
    <div className="cf-field">
      <label htmlFor={controlId}>{label}</label>
      <Tag
        id={controlId}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? `${controlId}-help` : undefined}
        {...props}
      />
      {(error || hint) && (
        <p id={`${controlId}-help`} className={error ? 'cf-error' : ''}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
export function Input(props) {
  return <FormControl as="input" {...props} />;
}
export function Textarea(props) {
  return <FormControl as="textarea" {...props} />;
}
export function Select(props) {
  return <FormControl as="select" {...props} />;
}
export function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog className="cf-dialog" ref={ref} aria-labelledby={id} onClose={onClose}>
      <h2 id={id}>{title}</h2>
      {children}
      <Button onClick={() => ref.current.close()}>Close</Button>
    </dialog>
  );
}
export function Arrow() {
  return (
    <span className="cf-arrow" aria-hidden="true">
      ↗
    </span>
  );
}
