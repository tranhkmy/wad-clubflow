import React from 'react';
import { DataState } from '../campaign/FeatureUi.jsx';

// C7 shell: statistics are computed from the rows the API returned.
export function ApplicationReviewScreen({ state, error, onRetry, noCampaign, applications }) {
  const rows = applications ?? [];
  const shortlisted = rows.filter((row) => row.status === 'shortlisted').length;
  const rejected = rows.filter((row) => row.status === 'rejected').length;
  return (
    <section className="panel">
      <h1>Application review</h1>
      <DataState state={state} error={error} onRetry={onRetry}
        empty={noCampaign || rows.length === 0} emptyMessage="No applications have been submitted yet.">
        <p>{rows.length} applications, {shortlisted} shortlisted, {rejected} rejected.</p>
      </DataState>
    </section>
  );
}
