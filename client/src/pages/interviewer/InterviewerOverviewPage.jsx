import { buttonVariants } from '@heroui/styles';
import React from 'react';
import { Link } from 'react-router-dom';
import CalendarDays from 'lucide-react/icons/calendar-days';
import ClipboardCheck from 'lucide-react/icons/clipboard-check';
import { useInterviewerOverview } from './useInterviewerOverview.js';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import {
  OverviewHeader,
  DashboardCard,
  Completion,
  Count,
} from '../../components/overview/OverviewStats.jsx';

export function InterviewerOverviewPage() {
  const { resource, stats, queue } = useInterviewerOverview();
  return (
    <section className="cf-overview flex flex-col gap-5">
      <OverviewHeader refresh={resource.onRetry} />
      <DataState {...resource}>
        {stats && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-start">
            <div className="xl:col-span-2 min-w-0">
              <DashboardCard
                title="Awaiting assessment"
                icon={CalendarDays}
                action={
                  <Link className={buttonVariants()} to="/interviews">
                    My interviews
                  </Link>
                }
              >
                {queue.length ? (
                  <>
                    {queue.slice(0, 5).map((row) => (
                      <div
                        key={row.id}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <div>
                          <h3>{row.applicant.fullName}</h3>
                          <p>
                            {row.position.title} · {row.room?.name ?? '—'}
                          </p>
                          <p>
                            {formatDateTime(row.startsAt)} – {formatDateTime(row.endsAt)}{' '}
                            (Asia/Saigon)
                          </p>
                        </div>
                        <Link
                          className={buttonVariants({ variant: 'outline' })}
                          to={'/interviews/' + encodeURIComponent(row.id)}
                          aria-label={'Open ' + row.id + ' for ' + row.applicant.fullName}
                        >
                          Open {row.id}
                        </Link>
                      </div>
                    ))}
                    {queue.length > 5 && (
                      <Link className={buttonVariants({ variant: 'outline' })} to="/interviews">
                        View all {queue.length}
                      </Link>
                    )}
                  </>
                ) : (
                  <p>
                    {stats.assigned ? 'All assessments submitted.' : 'No interviews assigned yet.'}
                  </p>
                )}
              </DashboardCard>
            </div>
            <DashboardCard icon={ClipboardCheck} title="Your interviews">
              <Completion label="Assessed" value={stats.assessed} total={stats.assigned} />
              <Count value={stats.awaitingAssessment}>Pending</Count>
              <Count value={stats.applicants}>Applicants</Count>
            </DashboardCard>
          </div>
        )}
      </DataState>
    </section>
  );
}
