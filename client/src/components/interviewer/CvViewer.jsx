import { useCvViewer } from '../../pages/interviewer/useCvViewer.js';
import React from 'react';

export function CvViewer({ applicationId, applicantName }) {
  const { cv, load } = useCvViewer({ applicationId: applicationId });
  return (
    <section aria-labelledby="cv-heading">
      <h2 id="cv-heading">CV</h2>
      {cv.state === 'idle' && (
        <button type="button" onClick={load}>
          Load CV
        </button>
      )}
      {cv.state === 'loading' && <p role="status">Loading CV...</p>}
      {cv.state === 'error' && (
        <div className="tf-alert tf-alert-error" role="alert">
          <p>{cv.message}</p>
          <button type="button" onClick={load}>
            Retry
          </button>
        </div>
      )}
      {cv.state === 'ready' && (
        <>
          <iframe className="tiene-cv" src={cv.url} title={`CV of ${applicantName}`} />
          <p>
            <a className="tiene-button" href={cv.url} target="_blank" rel="noopener">
              Open CV in a new tab
            </a>
          </p>
        </>
      )}
    </section>
  );
}
