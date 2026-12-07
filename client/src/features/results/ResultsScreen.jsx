import React, { useEffect, useState } from 'react';
import { useAuth } from '../auth/auth.jsx';
import { api } from '../../shared/api.js';
import { DataState, ErrorSummary, Failure, formatDateTime } from '../campaign/FeatureUi.jsx';

// Maps "applications.A01" to "Application A01" so each publish message names its record.
function readableFields(fields) {
  return Object.fromEntries(
    Object.entries(fields).map(([key, text]) => {
      const match = /^applications\.(.+)$/.exec(key);
      return [key, match ? `Application ${match[1]}: ${text}` : text];
    }),
  );
}

export function ResultsScreen({
  state,
  error,
  onRetry,
  noCampaign,
  results,
  publishedAt: initialPublished,
  campaignId,
}) {
  const { session } = useAuth();
  const [rows, setRows] = useState(results ?? []);
  const [publishedAt, setPublishedAt] = useState(initialPublished ?? null);
  const [drafts, setDrafts] = useState({});
  const [rowErrors, setRowErrors] = useState({});
  const [pendingId, setPendingId] = useState(null);
  const [publishing, setPublishing] = useState(false);
  const [publishErrors, setPublishErrors] = useState({});
  const [publishMessage, setPublishMessage] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => setRows(results ?? []), [results]);
  useEffect(() => setPublishedAt(initialPublished ?? null), [initialPublished]);

  const decided = rows.filter((row) => row.decision).length;
  const locked = Boolean(publishedAt);

  async function saveDecision(row) {
    if (pendingId) return;
    const decision = drafts[row.applicationId] ?? row.decision;
    if (!decision) {
      setRowErrors((current) => ({
        ...current,
        [row.applicationId]: 'Choose pass or fail first.',
      }));
      return;
    }
    setPendingId(row.applicationId);
    setRowErrors((current) => ({ ...current, [row.applicationId]: null }));
    setNotice(null);
    try {
      const data = await api(`/api/applications/${encodeURIComponent(row.applicationId)}/result`, {
        token: session.token,
        method: 'PATCH',
        body: { decision },
      });
      setRows((current) =>
        current.map((item) =>
          item.applicationId === row.applicationId ? { ...item, decision: data.decision } : item,
        ),
      );
      setDrafts((current) => {
        const next = { ...current };
        delete next[row.applicationId];
        return next;
      });
      setNotice(`Decision saved for application ${row.applicationId}.`);
    } catch (failure) {
      setRowErrors((current) => ({ ...current, [row.applicationId]: Failure(failure).message }));
    } finally {
      setPendingId(null);
    }
  }

  async function publish() {
    if (publishing || locked) return;
    setPublishing(true);
    setPublishErrors({});
    setPublishMessage(null);
    setNotice(null);
    try {
      const data = await api(`/api/campaigns/${encodeURIComponent(campaignId)}/results/publish`, {
        token: session.token,
        method: 'POST',
      });
      setPublishedAt(data.publishedAt);
      setNotice(`Results published at ${formatDateTime(data.publishedAt)}.`);
    } catch (failure) {
      const explained = Failure(failure);
      setPublishErrors(readableFields(explained.fields));
      setPublishMessage(explained.message);
    } finally {
      setPublishing(false);
    }
  }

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
