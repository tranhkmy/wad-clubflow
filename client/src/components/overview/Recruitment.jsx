import React from 'react';
export function initials(name) {
  return (name || '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}
export function Metrics({ items }) {
  return (
    <div className="metrics">
      {items.map(([label, value, sub], index) => (
        <div className={'card metric' + (index === 0 ? ' accent' : '')} key={label}>
          <div className="metric-top">{label}</div>
          <div className="metric-val mono">{value}</div>
          <p className="trend">{sub}</p>
        </div>
      ))}
    </div>
  );
}
