import { useInterviewSetupPage } from './useInterviewSetupPage.js';
import React from 'react';

import { InterviewSetupScreen } from './InterviewSetupScreen.jsx';

import '../../styles/workspace.css';

export function InterviewSetupPage() {
  const { data, resource, positions } = useInterviewSetupPage();
  return <InterviewSetupScreen {...resource} setup={data?.setup} positions={positions} />;
}
