import ChartColumn from 'lucide-react/icons/chart-column';
import Clock3 from 'lucide-react/icons/clock-3';
import CircleCheck from 'lucide-react/icons/circle-check';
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
const indicators = [ChartColumn, Clock3, CircleCheck];

function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <div className="card metric">
      <div className="metric-top">
        {label}
        {Icon && (
          <span className="metric-icon">
            <Icon size={18} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="metric-val mono">{value}</div>
      {hint && <p className="trend">{hint}</p>}
    </div>
  );
}

export function Metrics({ items }) {
  return (
    <div className="metrics">
      {items.map(([label, value, sub], index) => (
        <StatCard key={label} label={label} value={value} hint={sub} icon={indicators[index]} />
      ))}
    </div>
  );
}
