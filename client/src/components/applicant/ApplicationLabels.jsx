import React from 'react';

import { formatDateTime } from '../FeatureUi.jsx';
import '../../styles/campaign.css';

export function ResultLabel({ result }) {
  return (
    <>
      {result?.decision === 'pass'
        ? 'Pass'
        : result?.decision === 'fail'
          ? 'Fail'
          : 'No published result'}
    </>
  );
}
export function InterviewLabel({ interview }) {
  return interview ? (
    <>
      {formatDateTime(interview.startsAt)} – {formatDateTime(interview.endsAt)}
      <br />
      {interview.room?.name}
    </>
  ) : (
    <>No confirmed interview</>
  );
}
