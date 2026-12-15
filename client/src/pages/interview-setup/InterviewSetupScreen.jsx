import { useInterviewSetup } from './useInterviewSetup.js';
import React from 'react';

import { DataState, ErrorSummary, Field, formatDateTime } from '../../components/FeatureUi.jsx';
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
    <section className="panel tiene-screen">
      <h1>Interview setup</h1>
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
          <fieldset disabled={readOnly || pending}>
            <legend>Interview date, time window and duration</legend>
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
            <Field
              prefix="setup"
              name="windowStart"
              label="Window start (24-hour, HH:mm)"
              errors={errors}
            >
              {(props) => (
                <input
                  type="time"
                  value={form.windowStart}
                  onChange={(e) => update('windowStart', e.target.value)}
                  {...props}
                />
              )}
            </Field>
            <Field
              prefix="setup"
              name="windowEnd"
              label="Window end (24-hour, HH:mm)"
              errors={errors}
            >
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
              label="Slot duration for the whole campaign"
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
          </fieldset>

          <fieldset disabled={readOnly || pending}>
            <legend>Rooms (from the existing list)</legend>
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
            {errors.selectedRoomIds && (
              <p className="tf-field-error" role="alert">
                {errors.selectedRoomIds}
              </p>
            )}
          </fieldset>

          <fieldset disabled={readOnly || pending}>
            <legend>Interviewers, positions and available slots</legend>
            {interviewers.length === 0 && (
              <p className="tf-alert">No interviewers are available.</p>
            )}
            {interviewers.map((person) => {
              const assignment = form.assignments[person.id] ?? {
                positionIds: [],
                availabilitySlotIds: [],
              };
              return (
                <fieldset key={person.id}>
                  <legend>{person.name}</legend>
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
                </fieldset>
              );
            })}
          </fieldset>

          <button type="submit" disabled={readOnly || pending}>
            {pending ? 'Saving...' : 'Save interview setup'}
          </button>
        </form>
      </DataState>
    </section>
  );
}
