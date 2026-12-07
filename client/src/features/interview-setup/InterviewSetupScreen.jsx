import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth/auth.jsx';
import { api } from '../../shared/api.js';
import { DataState, ErrorSummary, Failure, Field, formatDateTime } from '../campaign/FeatureUi.jsx';

const durations = ['15', '20', '30'];
const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function formFrom(setup) {
  if (!setup) return null;
  return {
    interviewDate: setup.interviewDate ?? '',
    windowStart: setup.windowStart ?? '',
    windowEnd: setup.windowEnd ?? '',
    slotDurationMinutes: setup.slotDurationMinutes ? String(setup.slotDurationMinutes) : '',
    selectedRoomIds: setup.selectedRoomIds ?? [],
    assignments: Object.fromEntries(
      (setup.interviewers ?? []).map((person) => [
        person.id,
        {
          positionIds: person.positionIds ?? [],
          availabilitySlotIds: person.availabilitySlotIds ?? [],
        },
      ]),
    ),
  };
}

function validate(form) {
  const errors = {};
  if (!form.interviewDate) errors.interviewDate = 'Choose the interview date.';
  if (!timePattern.test(form.windowStart)) errors.windowStart = 'Enter a start time as HH:mm.';
  if (!timePattern.test(form.windowEnd)) errors.windowEnd = 'Enter an end time as HH:mm.';
  if (!errors.windowStart && !errors.windowEnd && form.windowStart >= form.windowEnd) {
    errors.windowEnd = 'The end time must be after the start time.';
  }
  if (!durations.includes(form.slotDurationMinutes))
    errors.slotDurationMinutes = 'Choose 15, 20 or 30 minutes.';
  if (form.selectedRoomIds.length === 0) errors.selectedRoomIds = 'Select at least one room.';
  return errors;
}

const toggle = (list, value) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

export function InterviewSetupScreen({
  state,
  error,
  onRetry,
  noCampaign,
  setup: initial,
  positions = [],
}) {
  const { session } = useAuth();
  const [setup, setSetup] = useState(initial ?? null);
  const [form, setForm] = useState(() => formFrom(initial));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const summaryRef = useRef(null);

  useEffect(() => {
    setSetup(initial ?? null);
    setForm(formFrom(initial));
  }, [initial]);

  const readOnly = Boolean(setup?.readOnly);

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function setAssignment(interviewerId, key, value) {
    setForm((current) => {
      const person = current.assignments[interviewerId];
      return {
        ...current,
        assignments: {
          ...current.assignments,
          [interviewerId]: { ...person, [key]: toggle(person[key], value) },
        },
      };
    });
  }

  async function save(event) {
    event.preventDefault();
    if (pendingRef.current || !setup || readOnly) return;
    setSaved(false);
    setMessage(null);
    const clientErrors = validate(form);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }
    const body = {
      interviewDate: form.interviewDate,
      windowStart: form.windowStart,
      windowEnd: form.windowEnd,
      slotDurationMinutes: Number(form.slotDurationMinutes),
      selectedRoomIds: form.selectedRoomIds,
      interviewerAssignments: Object.entries(form.assignments)
        .filter(([, person]) => person.positionIds.length > 0)
        .map(([interviewerId, person]) => ({
          interviewerId,
          positionIds: person.positionIds,
          availabilitySlotIds: person.availabilitySlotIds,
        })),
    };
    pendingRef.current = true;
    setPending(true);
    try {
      const data = await api(
        `/api/campaigns/${encodeURIComponent(setup.campaignId)}/interview-setup`,
        {
          token: session.token,
          method: 'PUT',
          body,
        },
      );
      setSetup(data.setup);
      setForm(formFrom(data.setup));
      setErrors({});
      setSaved(true);
    } catch (failure) {
      const explained = Failure(failure);
      setErrors(explained.fields);
      setMessage(explained.message);
      summaryRef.current?.focus();
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  const slots = setup?.slots ?? [];
  const rooms = setup?.availableRooms ?? [];
  const interviewers = setup?.interviewers ?? [];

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
