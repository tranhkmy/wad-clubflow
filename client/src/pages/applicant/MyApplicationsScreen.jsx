import FileText from 'lucide-react/icons/file-text';
import { buttonVariants } from '@heroui/styles';
import { RecordPanel } from '../../components/RecordUi.jsx';
import { Button as HeroButton } from '@heroui/react/button';
import { useMyApplicationsList } from './useMyApplicationsList.js';
import React from 'react';
import { Link } from 'react-router-dom';
import { DataState, Field, ScreeningStatus } from '../../components/FeatureUi.jsx';
import '../../styles/campaign.css';
import { ResultLabel, InterviewLabel } from '../../components/applicant/ApplicationLabels.jsx';
const ownHref = (id) => `/applications/${encodeURIComponent(id)}`;
export function MyApplications({
  applications = [],
  state = 'ready',
  error,
  onRetry,
  applicationHref = ownHref,
}) {
  const {
    prefix,
    campaign,
    setCampaign,
    campaigns,
    search,
    setSearch,
    filter,
    setFilter,
    setPage,
    filtered,
    pages,
    currentPage,
    visible,
  } = useMyApplicationsList({ applications: applications });
  const hasSearch = search.trim().length > 0;
  return (
    <section className="thuy-feature tf-stack tf-application-list">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1>My applications</h1>
        <Link className={buttonVariants({ variant: 'outline' })} to="/recruitment">
          Browse positions
        </Link>
      </header>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!applications.length}
        emptyMessage="You have no applications yet."
      >
        <div className="tf-grid tf-grid-two tf-application-filters">
          <Field prefix={prefix} name="search" label="Search your applications">
            {(props) => (
              <input
                {...props}
                type="search"

                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(0);
                }}
              />
            )}
          </Field>
          {campaigns.length > 1 && (
            <Field prefix={prefix} name="campaign" label="Campaign">
              {(props) => (
                <select
                  {...props}
                  value={campaign}
                  onChange={(e) => {
                    setCampaign(e.target.value);
                    setPage(0);
                  }}
                >
                  <option value="">All campaigns</option>
                  {campaigns.map(([id, name]) => (
                    <option key={id} value={id}>
                      {name} ({id})
                    </option>
                  ))}
                </select>
              )}
            </Field>
          )}
          <Field prefix={prefix} name="status" label="Screening status">
            {(props) => (
              <select
                {...props}
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setPage(0);
                }}
              >
                <option value="all">All statuses</option>
                <option value="submitted">Submitted</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
              </select>
            )}
          </Field>
        </div>
        <div role="status">
          {hasSearch && (
            <p>
              {filtered.length} matching application{filtered.length === 1 ? '' : 's'}
            </p>
          )}
        </div>
        {!filtered.length ? (
          <p className="tf-alert" role="status">
            No applications match your search and filter.
          </p>
        ) : (
          <div className="record-grid">
            {visible.map((a) => (
              <RecordPanel
                key={a.id}
                icon={FileText}
                title={a.position.title}
                action={<ScreeningStatus status={a.status} />}
              >
                <small>{a.campaignName}</small>
                <dl className="record-facts">
                  <div>
                    <dt>Interview</dt>
                    <dd>
                      {a.cancelled ? 'Cancelled' : <InterviewLabel interview={a.interview} />}
                    </dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>
                      {a.cancelled ? 'Campaign cancelled' : <ResultLabel result={a.result} />}
                    </dd>
                  </div>
                </dl>
                <Link className={buttonVariants({ variant: 'outline' })} to={applicationHref(a.id)}>
                  View application {a.id}
                </Link>
              </RecordPanel>
            ))}
          </div>
        )}
        {pages > 1 && (
          <nav className="tf-actions" aria-label="Application pages">
            <HeroButton
              variant="secondary"
              type="button"
              isDisabled={currentPage === 0}
              onPress={() => setPage(currentPage - 1)}
            >
              Previous
            </HeroButton>
            <span aria-live="polite">
              Page {currentPage + 1} of {pages}
            </span>
            <HeroButton
              variant="secondary"
              type="button"
              isDisabled={currentPage + 1 >= pages}
              onPress={() => setPage(currentPage + 1)}
            >
              Next
            </HeroButton>
          </nav>
        )}
      </DataState>
    </section>
  );
}
