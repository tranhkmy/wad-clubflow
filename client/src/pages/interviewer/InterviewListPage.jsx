import { useInterviewListPage } from './useInterviewListPage.js';
import React from 'react';

import { InterviewListScreen } from './InterviewListScreen.jsx';

import '../../styles/workspace.css';

export function InterviewListPage() {
  const { data, resource } = useInterviewListPage();
  return <InterviewListScreen {...resource} interviews={data?.interviews} />;
}
