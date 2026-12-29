import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Archive from 'lucide-react/icons/archive';
import ArrowLeft from 'lucide-react/icons/arrow-left';
import { buttonVariants } from '@heroui/styles';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';
import { interviewHistoryPath } from '../../api/interviews.js';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import { AssignedInterviews } from './InterviewListScreen.jsx';

export function InterviewHistoryPage() {
  const { session } = useAuth();
  const [params] = useSearchParams();
  const history = useResource(interviewHistoryPath, session.token);
  const seasons = history.data?.campaigns ?? [];
  const id = params.get('campaign');
  const selected = seasons.find((c) => c.id === id);
  const records = useResource(
    selected ? interviewHistoryPath + '/' + encodeURIComponent(selected.id) : null,
    session.token,
  );
  return (
    <section className="record-stack">
      <header className="record-row">
        <div>
          <h1>Campaign history</h1>
          <p>Review your confirmed interviews and assessments from past campaigns.</p>
        </div>
        {id && (
          <Link to="/interviewer/history" className={buttonVariants({ variant: 'outline' })}>
            <ArrowLeft size={16} />
            All campaigns
          </Link>
        )}
      </header>
      <DataState
        {...history}
        empty={!seasons.length}
        emptyFallback={
          <div className="record-panel review-empty">
            <Archive aria-hidden="true" />
            <h2>No archived interviews yet</h2>
            <p>Your assigned interviews will appear here once the campaign closes.</p>
          </div>
        }
      >
        {id ? (
          selected ? (
            <>
              <div className="record-row">
                <h2>{selected.name}</h2>
                <span className="record-badge">
                  {selected.cancelled ? 'Cancelled' : 'Archived'}
                </span>
              </div>
              <DataState {...records}>
                <AssignedInterviews rows={records.data?.interviews ?? []} />
              </DataState>
            </>
          ) : (
            <p role="status">You have no archived interviews in this campaign.</p>
          )
        ) : (
          seasons.map((c) => (
            <article className="record-panel" key={c.id}>
              <div className="record-row">
                <div className="record-id">
                  <span className="record-icon">
                    <Archive size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <h2>{c.name}</h2>
                    <small>
                      {c.clubName} &middot; {c.cancelled ? 'Cancelled' : 'Closed'}{' '}
                      {formatDateTime(c.archivedAt)}
                    </small>
                  </div>
                </div>
                <div className="record-row">
                  <span className="record-badge">
                    {c.interviewCount} {c.interviewCount === 1 ? 'interview' : 'interviews'}
                  </span>
                  <Link
                    className={buttonVariants({ variant: 'outline' })}
                    to={'?campaign=' + encodeURIComponent(c.id)}
                  >
                    View interviews
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </DataState>
    </section>
  );
}
