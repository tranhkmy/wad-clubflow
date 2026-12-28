import React from 'react';

export function LoadingState({ label = 'Loading…', variant = 'panel' }) {
  return (
    <div className={`cf-loading cf-loading-${variant}`} role="status">
      <span className="cf-loading-label">
        <span className="cf-loading-mark" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {label}
      </span>
      {variant !== 'compact' && (
        <div className="cf-loading-lines" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}
