import { useSchedule } from './useSchedule.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { ScheduleConfirmation } from '../../components/schedule/ScheduleConfirmation.jsx';

import { fields, time, empty, exportCsv } from '../../utils/scheduling.js';
export function SchedulePage() {
  const {
    confirmationOpen,
    setConfirmationOpen,
    retry,
    state,
    loadError,
    setLoadError,
    actionError,
    setActionError,
    busy,
    dirty,
    edit,
    setEdit,
    mutate,
    schedule,
    setup,
    rows,
    readOnly,
    input,
    inputs,
    editedIndex,
    choices,
  } = useSchedule();
  return (
    <section className="schedule">
      <h1>Interview schedule</h1>
      <p>
        Generate a draft for shortlisted applications, resolve conflicts, then confirm the checked
        schedule.
      </p>
      <p>
        <Link to="/exec/campaigns/current/interview-setup">
          Edit interview date, duration, interviewer availability and rooms
        </Link>
      </p>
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
                disabled={
                  busy ||
                  dirty ||
                  Boolean(edit) ||
                  rows.length === 0 ||
                  !schedule.confirmation.canConfirm
                }
                onClick={() => setConfirmationOpen(true)}
              >
                Approve &amp; Confirm
              </button>
              <ScheduleConfirmation
                open={confirmationOpen}
                onClose={() => setConfirmationOpen(false)}
                onConfirm={() => mutate('confirm')}
                busy={busy}
                error={actionError}
                schedule={schedule}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
