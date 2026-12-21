import React from 'react';
import { Link } from 'react-router-dom';
import { useInterviewerOverview } from './useInterviewerOverview.js';
import { DataState, formatDateTime } from '../../components/FeatureUi.jsx';
import { OverviewStats } from '../../components/overview/OverviewStats.jsx';
import '../../styles/overview.css';
export function InterviewerOverviewPage() {
  const { resource, stats, queue } = useInterviewerOverview();
  return (
    <section className="cf-overview cf-daisy">
      <header className="cf-overview-heading">
        <div>
          <p>Interviewer</p>
          <h1>Overview</h1>
          <p>Your confirmed assignments and assessment progress.</p>
        </div>
        <button type="button" className="cfui-btn" onClick={resource.onRetry}>
          Refresh overview
        </button>
      </header>
      <DataState {...resource}>
        {stats && (
          <>
            <section
              className="cf-overview-section cfui-card"
              aria-labelledby="overview-your-interviews"
            >
              <div className="cf-overview-section-heading">
                <h2 id="overview-your-interviews">Your interviews</h2>
                <Link to="/interviews">View all assigned interviews ↗</Link>
              </div>
              <OverviewStats
                label="Your interview statistics"
                items={[
                  { title: 'Assigned interviews', value: stats.assigned },
                  { title: 'Individual applicants', value: stats.applicants },
                  { title: 'Assessments submitted', value: stats.assessed },
                  { title: 'Awaiting assessment', value: stats.awaitingAssessment },
                ]}
              />
              {stats.assigned === 0 && (
                <p>
                  No interviews are assigned to you yet. They appear after the Executive confirms
                  the schedule.
                </p>
              )}
            </section>
            <section
              className="cf-overview-section cfui-card"
              aria-labelledby="overview-assessment-queue"
            >
              <h2 id="overview-assessment-queue">Awaiting your assessment</h2>
              <p>
                Open an assigned interview to read its CV and submit feedback when the interview is
                complete.
              </p>
              {queue.length ? (
                <>
                  <ul className="cf-overview-interviews">
                    {queue.slice(0, 5).map((interview) => (
                      <li key={interview.id}>
                        <div>
                          <h3>{interview.applicant.fullName}</h3>
                          <dl className="cf-overview-details" aria-label="Interview details">
                            <div>
                              <dt>Position</dt>
                              <dd>{interview.position.title}</dd>
                            </div>
                            <div>
                              <dt>Room</dt>
                              <dd>{interview.room?.name ?? '—'}</dd>
                            </div>
                            <div>
                              <dt>Starts (Asia/Saigon)</dt>
                              <dd>{formatDateTime(interview.startsAt)}</dd>
                            </div>
                            <div>
                              <dt>Ends (Asia/Saigon)</dt>
                              <dd>{formatDateTime(interview.endsAt)}</dd>
                            </div>
                          </dl>
                        </div>
                        <Link
                          to={'/interviews/' + encodeURIComponent(interview.id)}
                          aria-label={`Open ${interview.id} for ${interview.applicant.fullName}`}
                        >
                          Open {interview.id} ↗
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {queue.length > 5 && (
                    <Link to="/interviews">
                      View all {queue.length} assignments awaiting assessment
                    </Link>
                  )}
                </>
              ) : stats.assigned > 0 ? (
                <p>All your assigned interviews have an assessment.</p>
              ) : (
                <p>Your assigned interviews will appear here after confirmation.</p>
              )}
            </section>
          </>
        )}
      </DataState>
    </section>
  );
}
