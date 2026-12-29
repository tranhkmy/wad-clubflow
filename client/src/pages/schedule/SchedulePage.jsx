import { displayName } from '../../utils/displayName.js';
import { ScheduleDetails } from '../../components/schedule/ScheduleDetails.jsx';
import { buttonVariants } from '@heroui/styles';
import { RoomCalendar } from '../../components/schedule/RoomCalendar.jsx';
import { Button as HeroButton } from '@heroui/react/button';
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
    <section className="schedule">
      <header className="cf-overview-heading">
        <div>
          <h1>Interview scheduling</h1>
        </div>
        <Link
          className={buttonVariants({ variant: 'outline' })}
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
            <ScheduleDetails
              schedule={schedule}
              setup={setup}
              readOnly={readOnly}
              dirty={dirty}
              busy={busy}
            />
            {!readOnly && !dirty && !edit && setup.slots.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p>Generating closes applications and replaces the saved draft.</p>
                <HeroButton
                  className="tf-primary"
                  isDisabled={busy}
                  onPress={() => mutate('generate')}
                >
                  Generate Draft
                </HeroButton>
              </div>
            )}
            <div className={readOnly ? 'stack' : 'schedulegrid'}>
              <div className="stack">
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
                <RoomCalendar setup={setup} rows={rows} />
                {rows.length === 0 ? (
                  <div className="cf-schedule-empty">
                    <h2>No assignments yet</h2>
                    {!setup.slots.length && <p>Set interview slots first.</p>}
                  </div>
                ) : (
                  <div
                    className="schedule-scroll"
                    tabIndex={0}
                    role="region"
                    aria-label="Schedule table"
                  >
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
                            <td>
                              {row.startsAt ? `${time(row.startsAt)}–${time(row.endsAt)}` : '—'}
                            </td>
                            <td>{displayName(row.interviewer) ?? '—'}</td>
                            <td>{row.room?.name ?? '—'}</td>
                            <td>
                              {readOnly ? 'Confirmed' : row.status}
                              {assignmentIssue(schedule, row) && (
                                <p className="tf-hint">{assignmentIssue(schedule, row)}</p>
                              )}
                            </td>
                            {!readOnly && (
                              <td>
                                <HeroButton
                                  isDisabled={busy}
                                  onPress={() => {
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
                                </HeroButton>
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
                                {key === 'interviewerId' ? displayName(option) : option.name}
                              </option>
                            ))}
                          </select>
                          {error && <p id={key + '-error'}>{error}</p>}
                        </div>
                      );
                    })}
                    <HeroButton
                      type="submit"

                      isDisabled={
                        busy || Boolean(edit.slotId && (!edit.interviewerId || !edit.roomId))
                      }
                    >
                      Check assignment
                    </HeroButton>
                    <HeroButton
                      variant="secondary"

                      type="button"
                      isDisabled={busy}
                      onPress={() => {
                        setEdit(null);
                        setActionError(null);
                      }}
                    >
                      Cancel
                    </HeroButton>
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
                      <HeroButton
                        isDisabled={busy}
                        onPress={() => mutate('save', { assignments: inputs() })}
                      >
                        Save Changes
                      </HeroButton>
                      <HeroButton variant="secondary" isDisabled={busy} onPress={discardChanges}>
                        Discard Changes
                      </HeroButton>
                    </>
                  )}
                  {rows.length > 0 && (
                    <HeroButton
                      variant="secondary"
                      isDisabled={busy}
                      onPress={() => exportCsv(schedule)}
                    >
                      Export CSV
                    </HeroButton>
                  )}
                </div>
              </div>
              {!readOnly && (
                <aside className="confirm-card">
                  <h2>Confirmation summary</h2>
                  {schedule.confirmation.canConfirm && rows.length > 0 && !dirty && !edit && (
                    <div className="record-status">
                      <span>
                        {rows.length} {rows.length === 1 ? 'interview' : 'interviews'}
                      </span>
                      <small>
                        {schedule.interviewDate} / {schedule.slotDurationMinutes} min each
                      </small>
                    </div>
                  )}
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
                  <HeroButton
                    isDisabled={
                      busy ||
                      dirty ||
                      Boolean(edit) ||
                      rows.length === 0 ||
                      !schedule.confirmation.canConfirm
                    }
                    onPress={() => setConfirmationOpen(true)}
                  >
                    Approve &amp; Confirm
                  </HeroButton>
                  <ScheduleConfirmation
                    open={confirmationOpen}
                    onClose={() => setConfirmationOpen(false)}
                    onConfirm={() => mutate('confirm')}
                    busy={busy}
                    error={actionError}
                    schedule={schedule}
                  />
                </aside>
              )}
            </div>
          </>
        )}{' '}
      </DataState>
    </section>
  );
}
