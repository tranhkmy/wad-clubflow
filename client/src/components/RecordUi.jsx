import React from 'react';

export function ProfileBand({ name, subtitle, meta, children }) {
  return (
    <div className="record-band">
      <span className="record-avatar" aria-hidden="true">
        {name
          .trim()
          .split(/\s+/)
          .filter((_, i, a) => i === 0 || i === a.length - 1)
          .map((word) => word[0])
          .join('')
          .toUpperCase()}
      </span>
      <div className="record-id">
        <h2>{name}</h2>
        <p>{subtitle}</p>
        {meta && <small>{meta}</small>}
      </div>
      {children}
    </div>
  );
}

export function RecordPanel({ icon: Icon, title, action, children }) {
  return (
    <section className="record-panel">
      <div className="record-row">
        <span className="record-icon">
          <Icon size={19} aria-hidden="true" />
        </span>
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
