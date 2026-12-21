import React from 'react';
import { Link } from 'react-router-dom';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import '../../styles/campaign.css';
import '../../styles/owned-page-layout.css';

const ownHref = (id) => `/applications/${encodeURIComponent(id)}`;
export function ApplicantNotifications({
  notifications = [],
  state = 'ready',
  error,
  onRetry,
  applicationHref = ownHref,
}) {
  return (
    <section className="thuy-feature tf-stack tf-notifications-page cf-daisy">
      <header>
        <p className="tf-eyebrow">Applicant</p>
        <h1>Notifications</h1>
        <p className="tf-lead">Open the linked application to see its published decision.</p>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!notifications.length}
        emptyMessage="You have no notifications."
      >
        <ul className="tf-notifications tf-stack tf-notification-list">
          {notifications.map((n) => (
            <li key={n.id} className="tf-card tf-notification-item cfui-card">
              <p>{n.message}</p>
              <p className="tf-hint">{formatDateTime(n.createdAt)} (Asia/Saigon)</p>
              <Link className="tf-link-button cfui-btn" to={applicationHref(n.applicationId)}>
                View application {n.applicationId}
              </Link>
            </li>
          ))}
        </ul>
      </DataState>
    </section>
  );
}
