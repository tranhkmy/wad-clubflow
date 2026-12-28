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
      <div className="grid gap-3">
        <h2 id={title}>Confirm interview schedule?</h2>
        <p>
          {schedule.assignments.length} interviews on {schedule.interviewDate},{' '}
          {schedule.slotDurationMinutes} minutes each.
        </p>
        <p>
          Confirming locks the campaign, applications and schedule. Applicants and interviewers can
          then see their own interviews. Final results are published separately.
        </p>
        {error && <p role="alert">{error.message}</p>}
      </div>
      <div className="schedule-actions mt-6 justify-end">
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
