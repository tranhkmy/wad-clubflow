import React from 'react';
import { DataState, formatDateTime } from '../campaign/FeatureUi.jsx';

// C10 shells: only the interviews the API returned for this interviewer are rendered.
export function InterviewListScreen({ state, error, onRetry, interviews }) {
  const rows = interviews ?? [];
  return (
    <section className="panel">
      <h1>My interviews</h1>
      <DataState state={state} error={error} onRetry={onRetry}
        empty={rows.length === 0} emptyMessage="No interviews are assigned to you yet.">
        <p>{rows.length} assigned interviews.</p>
        <ul>
          {rows.map((row) => (
            <li key={row.id}>{formatDateTime(row.startsAt)} with {row.applicant.fullName}, {row.room.name}</li>
          ))}
        </ul>
      </DataState>
    </section>
  );
}

export function InterviewDetailScreen({ state, error, onRetry, interview }) {
  return (
    <section className="panel">
      <h1>Interview details</h1>
      <DataState state={state} error={error} onRetry={onRetry}
        empty={!interview} emptyMessage="This interview is not available.">
        <p>{interview?.applicant.fullName} for {interview?.position.title}, {formatDateTime(interview?.startsAt)}.</p>
      </DataState>
    </section>
  );
}
