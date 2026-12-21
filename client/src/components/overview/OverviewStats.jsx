import React from 'react';
export function OverviewStats({ items, label }) {
  return (
    <dl className="cf-overview-stats cfui-stats" aria-label={label}>
      {items.map(({ title, value }) => (
        <div className="cf-overview-stat cfui-stat" key={title}>
          <dt className="cfui-stat-title">{title}</dt>
          <dd className="cfui-stat-value">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
