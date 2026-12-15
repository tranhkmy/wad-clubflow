import React from 'react';
import { Link } from 'react-router-dom';

import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';

export function InterviewListScreen({ state, error, onRetry, interviews }) {
  const rows = interviews ?? [];
  return (
    <section className="panel tiene-screen">
      <h1>My interviews</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={rows.length === 0}
        emptyMessage="No interviews are assigned to you yet. They appear after the Executive confirms the schedule."
      >
        <p>
          {rows.length} assigned {rows.length === 1 ? 'interview' : 'interviews'}.
        </p>
        <div className="tiene-scroll">
          <table className="tiene-table">
            <caption>Assigned interviews</caption>
            <thead>
              <tr>
                <th scope="col">Start</th>
                <th scope="col">Applicant</th>
                <th scope="col">Position</th>
                <th scope="col">Room</th>
                <th scope="col">Assessment</th>
                <th scope="col">Open</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{formatDateTime(row.startsAt)}</td>
                  <td>{row.applicant.fullName}</td>
                  <td>{row.position.title}</td>
                  <td>{row.room.name}</td>
                  <td>{row.assessment ? 'Submitted' : 'Not submitted'}</td>
                  <td>
                    <Link className="tiene-button" to={`/interviews/${encodeURIComponent(row.id)}`}>
                      Open {row.id}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </section>
  );
}
