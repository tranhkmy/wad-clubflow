import React from 'react';
import CalendarDays from 'lucide-react/icons/calendar-days';
import Clock from 'lucide-react/icons/clock';
import '../../styles/campaign-date.css';

const dateLabel = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export function CampaignDateTime({ value, onChange, ...props }) {
  const [date, time] = value.split('T');
  return (
    <div className="campaign-date">
      <input
        {...props}
        type="datetime-local"
        value={value}
        onMouseDown={(event) => {
          // Pointer users open the picker directly. Tab still exposes the native editable segments.
          if (
            event.button === 0 &&
            event.currentTarget.showPicker &&
            !event.currentTarget.matches(':focus')
          )
            event.preventDefault();
        }}
        onClick={(event) => {
          const input = event.currentTarget;
          if (!input.matches(':focus') && input.showPicker && event.isTrusted) input.showPicker();
        }}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="campaign-date-display" aria-hidden="true">
        <span>
          <CalendarDays size={17} />
          {date ? dateLabel.format(new Date(date)) : 'Select date'}
        </span>
        <span>
          <Clock size={16} />
          {time || 'Time'}
        </span>
      </div>
    </div>
  );
}
