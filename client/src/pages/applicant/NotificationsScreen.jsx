import Bell from 'lucide-react/icons/bell';
import { buttonVariants } from '@heroui/styles';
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
    <section className="thuy-feature tf-stack tf-notifications-page">
      <header>
        <h1>Notifications</h1>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!notifications.length}
        emptyMessage="You have no notifications."
      >
        <ul className="record-stack">
          {notifications.map((n) => (
            <li key={n.id} className="record-panel record-row">
              <span className="record-icon">
                <Bell aria-hidden="true" size={18} />
              </span>
              <div className="record-id">
                <p>{n.message}</p>
                <time dateTime={n.createdAt}>{formatDateTime(n.createdAt)} (Asia/Saigon)</time>
              </div>
              <Link
                className={buttonVariants({ variant: 'outline' })}
                to={applicationHref(n.applicationId)}
              >
                View application {n.applicationId}
              </Link>
            </li>
          ))}
        </ul>
      </DataState>
    </section>
  );
}
