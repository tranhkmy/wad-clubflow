import React, { useEffect, useState } from 'react';

import { formatDateTime } from '../FeatureUi.jsx';

import { CvViewer } from './CvViewer.jsx';
import { AssessmentForm } from './AssessmentForm.jsx';
export function InterviewBody({ interview }) {
  const [assessment, setAssessment] = useState(interview.assessment ?? null);
  useEffect(() => setAssessment(interview.assessment ?? null), [interview]);
  return (
    <div className="tiene-screen">
      <dl>
        <dt>Applicant</dt>
        <dd>{interview.applicant.fullName}</dd>
        <dt>Position</dt>
        <dd>{interview.position.title}</dd>
        <dt>Start</dt>
        <dd>{formatDateTime(interview.startsAt)}</dd>
        <dt>End</dt>
        <dd>{formatDateTime(interview.endsAt)}</dd>
        <dt>Room</dt>
        <dd>{interview.room.name}</dd>
      </dl>
      <CvViewer
        applicationId={interview.applicationId}
        applicantName={interview.applicant.fullName}
      />
      <section aria-labelledby="assessment-heading">
        <h2 id="assessment-heading">Assessment</h2>
        {assessment ? (
          <div>
            <p>
              Submitted at {formatDateTime(assessment.submittedAt)}. Recommendation:{' '}
              {assessment.recommendation}.
            </p>
            <p>{assessment.notes}</p>
          </div>
        ) : (
          <AssessmentForm interview={interview} onSaved={setAssessment} />
        )}
      </section>
    </div>
  );
}
