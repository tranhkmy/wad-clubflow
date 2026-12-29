import { ProfileBand } from '../../components/RecordUi.jsx';
import { buttonVariants } from '@heroui/styles';
import React from 'react';
import { Link } from 'react-router-dom';

import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';

export function InterviewListScreen({ state, error, onRetry, interviews }) {
  const rows = interviews ?? [];
  return (
    <section className="record-stack">
      <h1>My interviews</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={rows.length === 0}
        emptyMessage="No interviews assigned yet."
      >
        <AssignedInterviews rows={rows} />
      </DataState>
    </section>
  );
}

export function AssignedInterviews({ rows }) {
  return (
    <>
      <h2>Assigned interviews ({rows.length})</h2>
      {rows.map((row) => (
        <article key={row.id} className="record-panel">
          <ProfileBand
            name={row.applicant.fullName}
            subtitle={row.position.title}
            meta={formatDateTime(row.startsAt) + ' (Asia/Saigon) · ' + row.room.name}
          >
            <span className="record-badge" data-tone={row.assessment ? 'pass' : undefined}>
              {row.assessment ? 'Submitted' : 'Not submitted'}
            </span>
            <Link
              className={buttonVariants({ variant: 'outline' })}
              to={'/interviews/' + encodeURIComponent(row.id)}
            >
              Open {row.id}
            </Link>
          </ProfileBand>
        </article>
      ))}
    </>
  );
}
