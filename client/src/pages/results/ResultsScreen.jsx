import { ArchiveCampaign } from '../../components/campaign/ArchiveCampaign.jsx';
import { ScreeningStatus } from '../../components/FeatureUi.jsx';
import { Metrics } from '../../components/overview/Recruitment.jsx';

import { Button as HeroButton } from '@heroui/react/button';
import { useResults } from './useResults.js';
import React from 'react';

import {
  DataState,
  ReadOnlyNotice,
  ErrorSummary,
  formatDateTime,
} from '../../components/FeatureUi.jsx';

// Maps "applications.A01" to "Application A01" so each publish message names its record.

export function ResultsScreen({
  state,
  error,
  onRetry,
  noCampaign,
  results,
  publishedAt: initialPublished,
  campaignId,
  campaignName,
}) {
  const {
    rows,
    publishedAt,
    drafts,
    setDrafts,
    rowErrors,
    pendingId,
    publishing,
    publishErrors,
    publishMessage,
    notice,
    decided,
    locked,
    saveDecision,
    publish,
  } = useResults({ results: results, publishedAt: initialPublished, campaignId: campaignId });
  return (
    <section className="results-page stack">
      <div className="head">
        <div>
          <h1>Recruitment results</h1>
          <p>Record final outcomes after interview assessments.</p>
        </div>
        <div className="actions">
          <span className={locked ? 'pill green' : 'pill'}>
            {locked ? 'Published' : 'Unpublished'}
          </span>
          {state === 'ready' && locked && campaignId && (
            <ArchiveCampaign id={campaignId} name={campaignName} />
          )}
          {state === 'ready' && !locked && rows.length > 0 && (
            <HeroButton
              type="button"
              onPress={publish}
              isDisabled={locked || publishing || rows.length === 0}
            >
              {publishing ? 'Publishing...' : 'Publish results'}
            </HeroButton>
          )}
        </div>
      </div>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={noCampaign || rows.length === 0}
        emptyMessage="No applications are ready for results yet."
      >
        <Metrics
          items={[
            ['Assessed', rows.filter((row) => row.assessment).length, 'Completed assessments'],
            [
              'Awaiting assessment',
              rows.filter((row) => row.interviewId && !row.assessment).length,
              'Scheduled interviews',
            ],
            ['Decisions saved', decided, 'Out of ' + rows.length + ' applications'],
          ]}
        />
        {locked && (
          <ReadOnlyNotice title="Results published">
            Published {formatDateTime(publishedAt)}. Decisions are now read-only.
          </ReadOnlyNotice>
        )}
        {notice && !locked && (
          <p className="tf-alert" role="status">
            {notice}
          </p>
        )}
        <ErrorSummary errors={publishErrors} message={publishMessage} />

        <div className="tiene-scroll card">
          <table className="tiene-table">
            <caption>Final decision for each application</caption>
            <thead>
              <tr>
                <th scope="col">Application</th>
                <th scope="col">Screening</th>
                <th scope="col">Interview</th>
                <th scope="col">Assessment</th>
                <th scope="col">Decision</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const selectId = `decision-${row.applicationId}`;
                const current = drafts[row.applicationId] ?? row.decision ?? '';
                return (
                  <tr key={row.applicationId}>
                    <td data-label="Application">{row.applicationId}</td>
                    <td data-label="Screening">
                      <ScreeningStatus status={row.screeningStatus} />
                    </td>
                    <td data-label="Interview">{row.interviewId ?? 'No interview'}</td>
                    <td data-label="Assessment">
                      {row.assessment ? row.assessment.recommendation : 'None'}
                    </td>
                    <td data-label="Decision">
                      <div className="decision-actions">
                        <label className="sr-only" htmlFor={selectId}>
                          Decision for {row.applicationId}
                        </label>
                        <select
                          id={selectId}
                          data-decision={current}
                          value={current}
                          disabled={locked || pendingId === row.applicationId}
                          onChange={(event) =>
                            setDrafts((items) => ({
                              ...items,
                              [row.applicationId]: event.target.value,
                            }))
                          }
                        >
                          <option value="">Not decided</option>
                          <option value="pass">Pass</option>
                          <option value="fail">Fail</option>
                        </select>
                        <HeroButton
                          type="button"
                          variant={current && current !== row.decision ? 'primary' : 'outline'}
                          onPress={() => saveDecision(row)}
                          isDisabled={locked || pendingId !== null}
                        >
                          Save decision
                        </HeroButton>
                      </div>
                      {rowErrors[row.applicationId] && (
                        <p className="tf-field-error" role="alert">
                          {rowErrors[row.applicationId]}
                        </p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </DataState>
    </section>
  );
}
