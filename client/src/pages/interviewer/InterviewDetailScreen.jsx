import React from 'react';

import { DataState } from '../../components/FeatureUi.jsx';

import { InterviewBody } from '../../components/interviewer/InterviewBody.jsx';
export function InterviewDetailScreen({ state, error, onRetry, interview }) {
  return (
    <section className="panel tiene-screen">
      <h1>Interview details</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!interview}
        emptyMessage="This interview is not assigned to you."
      >
        {interview && <InterviewBody key={interview.id} interview={interview} />}
      </DataState>
    </section>
  );
}
