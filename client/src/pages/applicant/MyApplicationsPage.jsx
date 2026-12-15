import { useMyApplicationsPage } from './useMyApplicationsPage.js';
import React from 'react';

import { MyApplications } from './MyApplicationsScreen.jsx';

import '../../styles/workspace.css';

export function MyApplicationsPage() {
  const { data, resource } = useMyApplicationsPage();
  return <MyApplications {...resource} applications={data?.applications} />;
}
