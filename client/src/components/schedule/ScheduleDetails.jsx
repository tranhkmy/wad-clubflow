import React, { useState } from 'react';
import { Button } from '@heroui/react/button';
import { Card } from '@heroui/react/card';
import { Tooltip } from '@heroui/react/tooltip';
import Info from 'lucide-react/icons/info';

export function ScheduleDetails({ schedule, setup, readOnly, dirty, busy }) {
  const [showHelp, setShowHelp] = useState(false);
  return (
    <Card className="cf-schedule-details">
      <dl className="cf-overview-details" aria-label="Schedule details">
        <div>
          <dt>Interview date</dt>
          <dd>{schedule.interviewDate ?? 'Date pending'}</dd>
        </div>
        <div>
          <dt>Interview window</dt>
          <dd>
            {setup.windowStart ?? '—'}–{setup.windowEnd ?? '—'}
          </dd>
        </div>
        <div>
          <dt>Slot duration</dt>
          <dd>{schedule.slotDurationMinutes ? `${schedule.slotDurationMinutes} minutes` : '—'}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd role="status">
            {readOnly ? 'Confirmed · read-only' : dirty ? 'Draft (unsaved changes)' : 'Draft'}
            {busy && <small>Working…</small>}
          </dd>
        </div>
      </dl>
      <div className="absolute top-1 end-1">
        <Tooltip delay={150} isOpen={showHelp} onOpenChange={setShowHelp}>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            isIconOnly
            aria-label="Schedule settings help"
            onPress={(event) => {
              if (event.pointerType === 'touch') setShowHelp(true);
            }}
            onBlur={() => setShowHelp(false)}
          >
            <Info aria-hidden="true" size={17} />
          </Button>
          <Tooltip.Content placement="bottom end" showArrow>
            {readOnly
              ? 'The schedule is confirmed. Interview settings are locked.'
              : 'Open Interview setup to change the interview date, time window or slot duration. Status updates automatically.'}
          </Tooltip.Content>
        </Tooltip>
      </div>
    </Card>
  );
}
