import React from 'react';
import { DataState, formatDateTime } from '../campaign/FeatureUi.jsx';

// C11 shell (Executive): per-application decisions come from the API rows.
export function ResultsScreen({ state, error, onRetry, noCampaign, results, publishedAt }) {
  const rows = results ?? [];
  const decided = rows.filter((row) => row.decision).length;
  return (
    <section className="panel">
      <h1>Results</h1>
      <DataState state={state} error={error} onRetry={onRetry}
        empty={noCampaign || rows.length === 0} emptyMessage="No applications are ready for results yet.">
        <p>{decided} of {rows.length} applications have a final decision.</p>
        <p>{publishedAt ? `Published ${formatDateTime(publishedAt)}.` : 'Not published yet.'}</p>
      </DataState>
    </section>
  );
}
