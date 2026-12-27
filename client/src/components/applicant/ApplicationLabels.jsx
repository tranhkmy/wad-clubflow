import React from 'react';

import { formatInterviewSlot } from '../../utils/application.js';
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
      {formatInterviewSlot(interview.startsAt, interview.endsAt)}
      {interview.room?.name && (
        <>
          <br />
          Room: {interview.room.name}
        </>
      )}
    </>
  ) : (
    <>No confirmed interview</>
  );
}
