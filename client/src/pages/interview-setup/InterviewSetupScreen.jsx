import { buttonVariants } from '@heroui/styles';
import { Link } from 'react-router-dom';
import { Button as HeroButton } from '@heroui/react/button';
import { useInterviewSetup } from './useInterviewSetup.js';
import React from 'react';

import {
  FormSection,
  DataState,
  ErrorSummary,
  Field,
  formatDateTime,
} from '../../components/FeatureUi.jsx';
import { durations, toggle } from '../../utils/interviewSetup.js';
export function InterviewSetupScreen({
  state,
  error,
  onRetry,
  noCampaign,
  setup: initial,
  positions = [],
}) {
  const {
    setup,
    form,
    errors,
    message,
    saved,
    pending,
    summaryRef,
    readOnly,
    update,
    setAssignment,
    save,
    slots,
    rooms,
    interviewers,
  } = useInterviewSetup({ setup: initial });
  return (
    <section className="panel tiene-screen setup-page">
      <div className="head">
        <div>
          <h1>Interview setup</h1>
          <p>Configure the interview window, rooms and interviewer availability.</p>
        </div>
        <Link
          className={buttonVariants({ variant: 'outline' })}
          to="/exec/campaigns/current/schedule"
        >
          Back to schedule
        </Link>
      </div>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={noCampaign || !setup}
        emptyMessage="No campaign is set up yet. Create and publish the campaign first."
      >
        {readOnly && (
          <p className="tf-alert" role="status">
            The schedule is confirmed. Interview setup is read-only.
          </p>
        )}
        <div ref={summaryRef} tabIndex={-1}>
          <ErrorSummary errors={errors} message={message} />
        </div>
        {saved && (
          <p className="tf-alert" role="status">
            Interview setup saved.
          </p>
        )}

        <form onSubmit={save} noValidate>
          <div className="setup-grid">
            <FormSection disabled={readOnly || pending} title="Interview window">
              <Field prefix="setup" name="interviewDate" label="Interview date" errors={errors}>
                {(props) => (
                  <input
                    type="date"
                    value={form.interviewDate}
                    onChange={(e) => update('interviewDate', e.target.value)}
                    {...props}
                  />
                )}
              </Field>
              <Field prefix="setup" name="windowStart" label="Start time" errors={errors}>
                {(props) => (
                  <input
                    type="time"
                    value={form.windowStart}
                    onChange={(e) => update('windowStart', e.target.value)}
                    {...props}
                  />
                )}
              </Field>
              <Field prefix="setup" name="windowEnd" label="End time" errors={errors}>
                {(props) => (
                  <input
                    type="time"
                    value={form.windowEnd}
                    onChange={(e) => update('windowEnd', e.target.value)}
                    {...props}
                  />
                )}
              </Field>
              <Field
                prefix="setup"
                name="slotDurationMinutes"
                label="Slot duration"
                errors={errors}
              >
                {(props) => (
                  <select
                    value={form.slotDurationMinutes}
                    onChange={(e) => update('slotDurationMinutes', e.target.value)}
                    {...props}
                  >
                    <option value="">Choose a duration</option>
                    {durations.map((value) => (
                      <option key={value} value={value}>
                        {value} minutes
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            </FormSection>

            <FormSection disabled={readOnly || pending} title="Rooms">
              {rooms.length === 0 && <p className="tf-alert">No rooms are available.</p>}
              <div className="tiene-checks">
                {rooms.map((room) => (
                  <label key={room.id}>
                    <input
                      type="checkbox"
                      checked={form.selectedRoomIds.includes(room.id)}
                      onChange={() =>
                        update('selectedRoomIds', toggle(form.selectedRoomIds, room.id))
                      }
                    />
                    {room.name}
                  </label>
                ))}
              </div>
              <div className="info-inline">
                <span>Potential capacity</span>
                <b>
                  {rooms
                    .filter((room) => form.selectedRoomIds.includes(room.id))
                    .reduce(
                      (n, room) =>
                        n +
                        slots.filter((slot) => room.availabilitySlotIds.includes(slot.id)).length,
                      0,
                    )}{' '}
                  slots
                </b>
              </div>
              {errors.selectedRoomIds && (
                <p className="tf-field-error" role="alert">
                  {errors.selectedRoomIds}
                </p>
              )}
            </FormSection>
          </div>
          <FormSection disabled={readOnly || pending} title="Interviewer availability">
            {interviewers.length === 0 && (
              <p className="tf-alert">No interviewers are available.</p>
            )}
            {interviewers.map((person) => {
              const assignment = form.assignments[person.id] ?? {
                positionIds: [],
                availabilitySlotIds: [],
              };
              return (
                <FormSection key={person.id} title={person.name}>
                  <p>Positions</p>
                  <div className="tiene-checks">
                    {positions.map((position) => (
                      <label key={position.id}>
                        <input
                          type="checkbox"
                          checked={assignment.positionIds.includes(position.id)}
                          onChange={() => setAssignment(person.id, 'positionIds', position.id)}
                        />
                        {position.title}
                      </label>
                    ))}
                  </div>
                  <p>Available slots</p>
                  <div className="tiene-checks">
                    {slots.map((slot) => (
                      <label key={slot.id}>
                        <input
                          type="checkbox"
                          checked={assignment.availabilitySlotIds.includes(slot.id)}
                          onChange={() => setAssignment(person.id, 'availabilitySlotIds', slot.id)}
                        />
                        {formatDateTime(slot.startsAt)} to {formatDateTime(slot.endsAt)}
                      </label>
                    ))}
                  </div>
                </FormSection>
              );
            })}
          </FormSection>

          <HeroButton type="submit" isDisabled={readOnly || pending}>
            {pending ? 'Saving...' : 'Save interview setup'}
          </HeroButton>
        </form>
      </DataState>
    </section>
  );
}
