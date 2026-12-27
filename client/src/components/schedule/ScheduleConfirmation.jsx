import { Button as HeroButton } from '@heroui/react';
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
      <h2 id={title}>Confirm interview schedule?</h2>
      <p>
        {schedule.assignments.length} interviews on {schedule.interviewDate},{' '}
        {schedule.slotDurationMinutes} minutes each.
      </p>
      <p>
        Confirmation makes the campaign configuration, applications and schedule read-only.
        Applicants and assigned interviewers can then see their confirmed interviews. Final results
        are published separately.
      </p>
      {error && <p role="alert">{error.message}</p>}
      <div className="schedule-actions">
        <HeroButton type="button" isDisabled={busy} onPress={onConfirm}>
          {busy ? 'Confirming…' : 'Confirm schedule'}
        </HeroButton>
        <HeroButton
          variant="secondary"
          type="button"
          isDisabled={busy}
          onPress={() => ref.current.close()}
        >
          Keep reviewing
        </HeroButton>
      </div>
    </dialog>
  );
}
