import { useSchedule } from './useSchedule.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { DataState } from '../../components/FeatureUi.jsx';
import '../../styles/overview.css';
import { ScheduleConfirmation } from '../../components/schedule/ScheduleConfirmation.jsx';

import { fields, time, empty, exportCsv, assignmentIssue } from '../../utils/scheduling.js';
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
    discardChanges,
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
    <section className="schedule cf-daisy">
      <header className="cf-overview-heading">
        <div>
          <h1>Interview scheduling</h1>
          <p>Generate a draft, check assignments, and confirm the schedule.</p>
        </div>
        <Link
          className="cf-schedule-setup cfui-btn cfui-btn-outline"
          to="/exec/campaigns/current/interview-setup"
        >
          Interview setup
        </Link>
      </header>
      <DataState
        state={loadError ? 'error' : state ? 'ready' : 'loading'}
        error={loadError ? { message: loadError } : undefined}
        onRetry={() => {
          setLoadError('');
          retry((value) => value + 1);
        }}
      >
        {state && (
          <>
            <dl
              className="cf-overview-details cf-schedule-details cfui-card"
              aria-label="Schedule details"
            >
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
                <dd>
                  {schedule.slotDurationMinutes ? `${schedule.slotDurationMinutes} minutes` : '—'}
                </dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd role="status">
                  {readOnly ? 'Confirmed · read-only' : dirty ? 'Draft (unsaved changes)' : 'Draft'}
                  {busy && <small>Working…</small>}
                </dd>
              </div>
            </dl>
            {!readOnly && !dirty && !edit && setup.slots.length > 0 && (
              <div>
                <p className="tf-hint">
                  Generating a draft closes applications and replaces any saved draft.
                </p>
                <button className="cfui-btn" disabled={busy} onClick={() => mutate('generate')}>
                  Generate Draft
                </button>
              </div>
            )}
            <ul className="cf-schedule-totals" aria-label="Schedule totals">
              <li>
                <strong>
                  {rows.filter((row) => ['proposed', 'confirmed'].includes(row.status)).length}
                </strong>{' '}
                Assigned
              </li>
              <li>
                <strong>{rows.filter((row) => row.status === 'unassigned').length}</strong>{' '}
                Unassigned
              </li>
              <li>
                <strong>{rows.filter((row) => row.status === 'conflict').length}</strong> In
                conflict
              </li>
            </ul>
            {rows.length === 0 ? (
              <div className="cf-schedule-empty cfui-card">
                <h2>No assignments yet</h2>
                <p>Generate a draft when interview setup and shortlisted applications are ready.</p>
              </div>
            ) : (
              <div
                className="schedule-scroll"
                tabIndex={0}
                role="region"
                aria-label="Schedule table"
              >
                <table className="cfui-table">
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
                          {assignmentIssue(schedule, row) && (
                            <p className="tf-hint">{assignmentIssue(schedule, row)}</p>
                          )}
                        </td>
                        {!readOnly && (
                          <td>
                            <button
                              className="cfui-btn"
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
                className="cf-schedule-editor"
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
                  className="cfui-btn"
                  disabled={busy || Boolean(edit.slotId && (!edit.interviewerId || !edit.roomId))}
                >
                  Check assignment
                </button>
                <button
                  className="cfui-btn"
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
                <>
                  <button
                    className="cfui-btn"
                    disabled={busy}
                    onClick={() => mutate('save', { assignments: inputs() })}
                  >
                    Save Changes
                  </button>
                  <button className="cfui-btn" disabled={busy} onClick={discardChanges}>
                    Discard Changes
                  </button>
                </>
              )}
              {rows.length > 0 && (
                <button className="cfui-btn" disabled={busy} onClick={() => exportCsv(schedule)}>
                  Export CSV
                </button>
              )}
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
                  className="cfui-btn"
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
      </DataState>
    </section>
  );
}
