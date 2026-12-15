import { useApplicationDetailPage } from './useApplicationDetailPage.js';
import React from 'react';

import { ApplicationDetail } from './ApplicationDetailScreen.jsx';

import '../../styles/workspace.css';

export function ApplicationDetailPage() {
  const { data, resource, onOpenCv } = useApplicationDetailPage();
  return <ApplicationDetail {...resource} application={data?.application} onOpenCv={onOpenCv} />;
}
