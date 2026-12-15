import { useResults } from './useResults.js';
import React from 'react';

import { DataState, ErrorSummary, formatDateTime } from '../../components/FeatureUi.jsx';

// Maps "applications.A01" to "Application A01" so each publish message names its record.

export function ResultsScreen({
  state,
  error,
  onRetry,
  noCampaign,
  results,
  publishedAt: initialPublished,
  campaignId,
}) {
  const {
    rows,
    publishedAt,
    drafts,
    setDrafts,
    rowErrors,
    pendingId,
    publishing,
    publishErrors,
    publishMessage,
    notice,
    decided,
    locked,
    saveDecision,
    publish,
  } = useResults({ results: results, publishedAt: initialPublished, campaignId: campaignId });
  return (
    <section className="panel tiene-screen">
      <h1>Results</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={noCampaign || rows.length === 0}
        emptyMessage="No applications are ready for results yet."
      >
        <p>
          {decided} of {rows.length} applications have a final decision.
        </p>
        <p>
          {locked
            ? `Published ${formatDateTime(publishedAt)}. Decisions are now read-only.`
            : 'Not published yet.'}
        </p>
        {notice && (
          <p className="tf-alert" role="status">
            {notice}
          </p>
        )}
        <ErrorSummary errors={publishErrors} message={publishMessage} />

        <div className="tiene-scroll">
          <table className="tiene-table">
            <caption>Final decision for each application</caption>
            <thead>
              <tr>
                <th scope="col">Application</th>
                <th scope="col">Screening</th>
                <th scope="col">Interview</th>
                <th scope="col">Assessment</th>
                <th scope="col">Decision</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const selectId = `decision-${row.applicationId}`;
                const current = drafts[row.applicationId] ?? row.decision ?? '';
                return (
                  <tr key={row.applicationId}>
                    <td>{row.applicationId}</td>
                    <td>{row.screeningStatus}</td>
                    <td>{row.interviewId ?? 'No interview'}</td>
                    <td>{row.assessment ? row.assessment.recommendation : 'None'}</td>
                    <td>
                      <label htmlFor={selectId}>Decision</label>
                      <select
                        id={selectId}
                        value={current}
                        disabled={locked || pendingId === row.applicationId}
                        onChange={(event) =>
                          setDrafts((items) => ({
                            ...items,
                            [row.applicationId]: event.target.value,
                          }))
                        }
                      >
                        <option value="">Not decided</option>
                        <option value="pass">Pass</option>
                        <option value="fail">Fail</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => saveDecision(row)}
                        disabled={locked || pendingId !== null}
                      >
                        Save decision
                      </button>
                      {rowErrors[row.applicationId] && (
                        <p className="tf-field-error" role="alert">
                          {rowErrors[row.applicationId]}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={publish}
          disabled={locked || publishing || rows.length === 0}
        >
          {publishing ? 'Publishing...' : 'Publish results'}
        </button>
      </DataState>
    </section>
  );
}
