import CalendarCheck from 'lucide-react/icons/calendar-check';
import Lock from 'lucide-react/icons/lock';
import Users from 'lucide-react/icons/users';
import Award from 'lucide-react/icons/award';
import { Button as HeroButton } from '@heroui/react/button';
import React, { useEffect, useId, useRef } from 'react';
export function ScheduleConfirmation({ open, onClose, onConfirm, busy, error, schedule }) {
  const ref = useRef(null);
  const title = useId();
  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="cf-schedule-confirmation"
      aria-labelledby={title}
      onClose={onClose}
      onCancel={(event) => {
        if (busy) event.preventDefault();
      }}
    >
      <div className="record-stack">
        <div className="record-row">
          <span className="record-icon">
            <CalendarCheck size={20} aria-hidden="true" />
          </span>
          <h2 id={title}>Confirm interview schedule?</h2>
        </div>
        <dl className="record-summary">
          <div>
            <dt>Date</dt>
            <dd>{schedule.interviewDate}</dd>
          </div>
          <div>
            <dt>Interviews</dt>
            <dd>{schedule.assignments.length}</dd>
          </div>
          <div>
            <dt>Per interview</dt>
            <dd>{schedule.slotDurationMinutes} min</dd>
          </div>
        </dl>
        <ul className="record-impact">
          <li>
            <Lock aria-hidden="true" size={17} />
            The campaign, applications and schedule will be locked.
          </li>
          <li>
            <Users aria-hidden="true" size={17} />
            Applicants and interviewers will see their own interviews.
          </li>
          <li>
            <Award aria-hidden="true" size={17} />
            Final results are published separately.
          </li>
        </ul>
        {error && <p role="alert">{error.message}</p>}
      </div>
      <div className="record-footer">
        <HeroButton
          variant="secondary"
          type="button"
          isDisabled={busy}
          onPress={() => ref.current.close()}
        >
          Keep reviewing
        </HeroButton>
        <HeroButton type="button" isDisabled={busy} onPress={onConfirm}>
          {busy ? 'Confirming…' : 'Confirm schedule'}
        </HeroButton>
      </div>
    </dialog>
  );
}
