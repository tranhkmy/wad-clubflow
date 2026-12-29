import { InterviewLabel, DecisionBadge } from '../../components/applicant/ApplicationLabels.jsx';
import React, { useEffect, useState } from 'react';

import CalendarDays from 'lucide-react/icons/calendar-days';
import ClipboardCheck from 'lucide-react/icons/clipboard-check';
import { ProfileBand, RecordPanel } from '../RecordUi.jsx';
import { formatDateTime } from '../FeatureUi.jsx';

import { CvViewer } from './CvViewer.jsx';
import { AssessmentForm } from './AssessmentForm.jsx';
export function InterviewBody({ interview }) {
  const [assessment, setAssessment] = useState(interview.assessment ?? null);
  useEffect(() => setAssessment(interview.assessment ?? null), [interview]);
  return (
    <div className="record-stack">
      <ProfileBand
        name={interview.applicant.fullName}
        subtitle={interview.position.title}
        meta={'Application ' + interview.applicationId}
      >
        <span className="record-badge" data-tone={assessment ? 'pass' : undefined}>
          {assessment
            ? 'Assessment submitted'
            : interview.archived
              ? 'No assessment'
              : 'Awaiting assessment'}
        </span>
      </ProfileBand>
      <div className="record-grid">
        <div className="record-stack">
          <RecordPanel title="Interview schedule" icon={CalendarDays}>
            <InterviewLabel interview={interview} />
          </RecordPanel>
          <CvViewer
            applicationId={interview.applicationId}
            applicantName={interview.applicant.fullName}
          />
        </div>
        <RecordPanel title="Assessment" icon={ClipboardCheck}>
          {assessment ? (
            <>
              <div className="record-row">
                Recommendation <DecisionBadge decision={assessment.recommendation} />
              </div>
              <small>Submitted {formatDateTime(assessment.submittedAt)} (Asia/Saigon)</small>
              <h3>Assessment notes</h3>
              <p className="record-notes">{assessment.notes}</p>
            </>
          ) : interview.archived ? (
            <p>No assessment was submitted.</p>
          ) : (
            <AssessmentForm interview={interview} onSaved={setAssessment} />
          )}
        </RecordPanel>
      </div>
    </div>
  );
}
