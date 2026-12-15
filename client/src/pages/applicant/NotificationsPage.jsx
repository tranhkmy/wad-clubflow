import { useNotificationsPage } from './useNotificationsPage.js';
import React from 'react';

import { ApplicantNotifications } from './NotificationsScreen.jsx';

import '../../styles/workspace.css';

export function NotificationsPage() {
  const { data, resource } = useNotificationsPage();
  return <ApplicantNotifications {...resource} notifications={data?.notifications} />;
}
