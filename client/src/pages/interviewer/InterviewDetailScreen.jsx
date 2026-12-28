import { Link } from 'react-router-dom';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import { buttonVariants } from '@heroui/styles';
import React from 'react';

import { DataState } from '../../components/FeatureUi.jsx';

import { InterviewBody } from '../../components/interviewer/InterviewBody.jsx';
export function InterviewDetailScreen({ state, error, onRetry, interview }) {
  return (
    <section className="record-stack">
      <div className="record-row">
        <h1>Interview details</h1>
        <Link to="/interviews" className={buttonVariants({ variant: 'outline' })}>
          <ArrowLeft size={16} aria-hidden="true" />
          Back to interviews
        </Link>
      </div>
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
