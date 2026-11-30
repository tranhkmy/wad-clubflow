import React from 'react';
import { DataState } from '../campaign/FeatureUi.jsx';

// C4 shell: data comes from props supplied by the route; counts derive from API rows.
export function InterviewSetupScreen({ state, error, onRetry, noCampaign, setup }) {
  const interviewers = setup?.interviewers ?? [];
  const rooms = setup?.availableRooms ?? [];
  return (
    <section className="panel">
      <h1>Interview setup</h1>
      <DataState state={state} error={error} onRetry={onRetry}
        empty={noCampaign || !setup} emptyMessage="No campaign is set up for interviews yet.">
        <p>{interviewers.length} interviewers and {rooms.length} rooms are available for this campaign.</p>
      </DataState>
    </section>
  );
}
