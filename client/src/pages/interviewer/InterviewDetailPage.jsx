import { useInterviewDetailPage } from './useInterviewDetailPage.js';
import React from 'react';

import { InterviewDetailScreen } from './InterviewDetailScreen.jsx';

import '../../styles/workspace.css';

export function InterviewDetailPage() {
  const { data, resource } = useInterviewDetailPage();
  return <InterviewDetailScreen {...resource} interview={data?.interview} />;
}
