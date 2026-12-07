import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth/auth.jsx';
import { api } from '../../shared/api.js';

const fields = ['slotId', 'interviewerId', 'roomId'];
const time = (value) => value?.slice(11, 16) ?? '';
const empty = () => ({ slotId: '', interviewerId: '', roomId: '' });

function exportCsv(schedule) {
  const rows = [
    ['Application', 'Position', 'Start', 'End', 'Interviewer', 'Room', 'Status', 'Reason'],
    ...schedule.assignments.map((row) => [
      row.applicationId,
      row.position.title,
      row.startsAt,
      row.endsAt,
      row.interviewer?.name,
      row.room?.name,
      schedule.state === 'confirmed' ? 'confirmed' : row.status,
      row.reason,
    ]),
  ];
  const quote = (value) => {
    const text = String(value ?? '');
    const plain = /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
    return '"' + plain.replaceAll('"', '""') + '"';
  };
  const url = URL.createObjectURL(
    new Blob([rows.map((row) => row.map(quote).join(',')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  );
  const link = Object.assign(document.createElement('a'), {
    href: url,
    download: `${schedule.campaignId}-schedule.csv`,
  });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SchedulePage() {
  const { session } = useAuth();
  const [attempt, retry] = useState(0);
  const [state, setState] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [edit, setEdit] = useState(null);
  const pending = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const request = (path) => api(path, { token: session.token, signal: controller.signal });
    async function load() {
      try {
        const { campaign } = await request('/api/campaigns/current');
        if (!campaign) throw new Error('There is no active campaign to schedule.');
        const base = `/api/campaigns/${encodeURIComponent(campaign.id)}`;
        const [{ schedule }, { setup }] = await Promise.all([
          request(base + '/schedule'),
          request(base + '/interview-setup'),
        ]);
        setState({ base, schedule, setup });
      } catch (error) {
        if (!controller.signal.aborted) setLoadError(error.message);
      }
    }
    load();
    return () => {
      controller.abort();
      pending.current?.abort();
    };
  }, [session.token, attempt]);

  async function mutate(action, body) {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setActionError(null);
    try {
      const suffix = action === 'save' ? '' : '/' + action;
      const { schedule } = await api(state.base + '/schedule' + suffix, {
        token: session.token,
        method: action === 'save' ? 'PUT' : 'POST',
        signal: controller.signal,
        body,
      });
      setState({ ...state, schedule });
      setDirty(action === 'validate');
      setEdit(null);
    } catch (error) {
      if (!controller.signal.aborted) setActionError(error);
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setBusy(false);
    }
  }

  const { schedule, setup } = state ?? {};
  const rows = schedule?.assignments ?? [];
  const readOnly = schedule?.state === 'confirmed';
  const input = (row) => ({
    applicationId: row.applicationId,
    slotId: row.slotId,
    interviewerId: row.interviewer?.id ?? null,
    roomId: row.room?.id ?? null,
  });
  const inputs = () => rows.map(input);
  const editedIndex = rows.findIndex((row) => row.applicationId === edit?.applicationId);
  const choices = edit && {
    slotId: setup.slots.map((slot) => ({
      id: slot.id,
      name: `${time(slot.startsAt)}–${time(slot.endsAt)}`,
    })),
    interviewerId: setup.interviewers.filter(
      (person) =>
        person.positionIds.includes(rows[editedIndex].position.id) &&
        person.availabilitySlotIds.includes(edit.slotId),
    ),
    roomId: setup.availableRooms.filter(
      (room) =>
        setup.selectedRoomIds.includes(room.id) && room.availabilitySlotIds.includes(edit.slotId),
    ),
  };

  return (
    <section className="schedule">
      <h1>Interview schedule</h1>
      {loadError ? (
        <>
          <p role="alert">{loadError}</p>
          <button
            onClick={() => {
              setLoadError('');
              retry((value) => value + 1);
            }}
          >
            Retry
          </button>
        </>
      ) : !state ? (
        <p role="status">Loading interview schedule…</p>
      ) : (
        <>
          <p>
            {schedule.interviewDate ?? 'Date pending'} · {setup.windowStart ?? '–'}–
            {setup.windowEnd ?? '–'} · {schedule.slotDurationMinutes ?? '–'} minutes
          </p>
          <p role="status">
            {readOnly ? 'Confirmed · read-only' : dirty ? 'Draft · unsaved changes' : 'Draft'}
            {busy ? ' · Working…' : ''}
          </p>
          {!readOnly && !dirty && !edit && setup.slots.length > 0 && (
            <button disabled={busy} onClick={() => mutate('generate')}>
              Generate Draft
            </button>
          )}
          <p>
            {rows.filter((row) => ['proposed', 'confirmed'].includes(row.status)).length} assigned ·{' '}
            {rows.filter((row) => row.status === 'unassigned').length} unassigned ·{' '}
            {rows.filter((row) => row.status === 'conflict').length} in conflict
          </p>
          {rows.length === 0 ? (
            <p>
              No schedule rows are available. Generate a draft when interview setup and shortlisted
              applications are ready.
            </p>
          ) : (
            <div className="schedule-scroll" tabIndex={0} role="region" aria-label="Schedule table">
              <table>
                <thead>
                  <tr>
                    {[
                      'Application',
                      'Position',
                      'Time',
                      'Interviewer',
                      'Room',
                      'Status',
                      ...(!readOnly ? ['Action'] : []),
                    ].map((label) => (
                      <th scope="col" key={label}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.applicationId}>
                      <th scope="row">
                        {row.applicationId}
                        <br />
                        {row.applicant.fullName}
                      </th>
                      <td>{row.position.title}</td>
                      <td>{row.startsAt ? `${time(row.startsAt)}–${time(row.endsAt)}` : '—'}</td>
                      <td>{row.interviewer?.name ?? '—'}</td>
                      <td>{row.room?.name ?? '—'}</td>
                      <td>
                        {readOnly ? 'Confirmed' : row.status}
                        {(row.reason ||
                          schedule.conflicts
                            .filter((item) => item.applicationIds.includes(row.applicationId))
                            .map((item) => item.message)
                            .join(' ')) && (
                          <>
                            <br />
                            {row.reason ||
                              schedule.conflicts
                                .filter((item) => item.applicationIds.includes(row.applicationId))
                                .map((item) => item.message)
                                .join(' ')}
                          </>
                        )}
                      </td>
                      {!readOnly && (
                        <td>
                          <button
                            disabled={busy}
                            onClick={() => {
                              setActionError(null);
                              setEdit({
                                ...empty(),
                                ...Object.fromEntries(
                                  Object.entries(input(row)).map(([key, value]) => [
                                    key,
                                    value ?? '',
                                  ]),
                                ),
                              });
                            }}
                          >
                            {row.status === 'unassigned'
                              ? 'Assign slot'
                              : row.status === 'conflict'
                                ? 'Resolve'
                                : 'Edit'}{' '}
                            {row.applicationId}
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {edit && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const assignments = inputs();
                assignments[editedIndex] = {
                  applicationId: edit.applicationId,
                  ...Object.fromEntries(fields.map((key) => [key, edit[key] || null])),
                };
                mutate('validate', { assignments });
              }}
            >
              <h2>Edit {edit.applicationId}</h2>
              {fields.map((key, index) => {
                const error = actionError?.fields?.[`assignments.${editedIndex}.${key}`];
                return (
                  <div className="field" key={key}>
                    <label htmlFor={key}>{['Slot', 'Interviewer', 'Room'][index]}</label>
                    <select
                      id={key}
                      value={edit[key]}
                      disabled={busy}
                      aria-invalid={Boolean(error)}
                      aria-describedby={error ? key + '-error' : undefined}
                      onChange={(event) => {
                        const value = event.target.value;
                        setEdit(
                          key === 'slotId'
                            ? { ...edit, ...empty(), slotId: value }
                            : { ...edit, [key]: value },
                        );
                      }}
                    >
                      <option value="">{key === 'slotId' ? 'Unassigned' : 'Select'}</option>
                      {choices[key].map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                    {error && <p id={key + '-error'}>{error}</p>}
                  </div>
                );
              })}
              <button
                disabled={busy || Boolean(edit.slotId && (!edit.interviewerId || !edit.roomId))}
              >
                Check assignment
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setEdit(null);
                  setActionError(null);
                }}
              >
                Cancel
              </button>
            </form>
          )}
          {actionError && (
            <div className="error" role="alert">
              <p>{actionError.message}</p>
              {!edit && Object.keys(actionError.fields ?? {}).length > 0 && (
                <ul>
                  {Object.entries(actionError.fields).map(([name, message]) => (
                    <li key={name}>
                      {name.replace(/^assignments\./, '')} — {message}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <div className="schedule-actions">
            {dirty && !edit && (
              <button disabled={busy} onClick={() => mutate('save', { assignments: inputs() })}>
                Save Changes
              </button>
            )}
            {rows.length > 0 && <button onClick={() => exportCsv(schedule)}>Export CSV</button>}
          </div>
          {!readOnly && (
            <>
              <h2>Confirmation summary</h2>
              {schedule.confirmation.blockers.length > 0 && (
                <ul>
                  {schedule.confirmation.blockers.map((blocker, index) => (
                    <li key={index}>
                      {blocker.applicationIds.length
                        ? blocker.applicationIds.join(', ') + ' — '
                        : ''}
                      {blocker.message}
                    </li>
                  ))}
                </ul>
              )}
              <button
                disabled={busy || dirty || Boolean(edit) || rows.length === 0}
                onClick={() => mutate('confirm')}
              >
                Approve &amp; Confirm
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
