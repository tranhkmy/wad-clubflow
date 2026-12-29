import React from 'react';
import CalendarDays from 'lucide-react/icons/calendar-days';
import MapPin from 'lucide-react/icons/map-pin';
import { formatInterviewSlot } from '../../utils/application.js';

export function InterviewLabel({ interview, showZone = true }) {
  return interview ? (
    <div className="record-slot">
      <div>
        <CalendarDays size={17} aria-hidden="true" />
        {formatInterviewSlot(interview.startsAt, interview.endsAt)}
      </div>
      {interview.room?.name && (
        <div>
          <MapPin size={17} aria-hidden="true" />
          {interview.room.name}
        </div>
      )}
      {showZone && <small>Asia/Saigon (UTC+7)</small>}
    </div>
  ) : (
    <small>No confirmed interview</small>
  );
}

export function ResultLabel({ result }) {
  return <DecisionBadge decision={result?.decision} />;
}
export function DecisionBadge({ decision }) {
  return (
    <span className="record-badge" data-tone={decision}>
      {decision === 'pass' ? 'Pass' : decision === 'fail' ? 'Fail' : 'No published result'}
    </span>
  );
}
