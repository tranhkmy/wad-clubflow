import { useResultsPage } from './useResultsPage.js';
import React from 'react';

import { ResultsScreen } from './ResultsScreen.jsx';
import '../../styles/workspace.css';

export function ResultsPage() {
  const { data, resource } = useResultsPage();
  return (
    <ResultsScreen
      {...resource}
      results={data?.applications}
      publishedAt={data?.publishedAt}
      campaignId={data?.campaignId}
      campaignName={resource.campaign?.name}
    />
  );
}
