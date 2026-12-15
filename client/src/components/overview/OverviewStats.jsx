import React from 'react';
export function OverviewStats({ items, label }) {
  return (
    <dl className="cf-overview-stats" aria-label={label}>
      {items.map(({ title, value }) => (
        <div className="cf-overview-stat" key={title}>
          <dt>{title}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
