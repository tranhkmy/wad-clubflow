import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/auth.jsx';
import { api } from '../../shared/api.js';
import { DataState, ErrorSummary, Failure, Field, formatDateTime } from '../campaign/FeatureUi.jsx';
import { fetchCvUrl } from '../review/cvUrl.js';

const recommendations = [
  ['pass', 'Pass'],
  ['fail', 'Fail'],
];

export function InterviewListScreen({ state, error, onRetry, interviews }) {
  const rows = interviews ?? [];
  return (
    <section className="panel tiene-screen">
      <h1>My interviews</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={rows.length === 0}
        emptyMessage="No interviews are assigned to you yet. They appear after the Executive confirms the schedule."
      >
        <p>
          {rows.length} assigned {rows.length === 1 ? 'interview' : 'interviews'}.
        </p>
        <div className="tiene-scroll">
          <table className="tiene-table">
            <caption>Assigned interviews</caption>
            <thead>
              <tr>
                <th scope="col">Start</th>
                <th scope="col">Applicant</th>
                <th scope="col">Position</th>
                <th scope="col">Room</th>
                <th scope="col">Assessment</th>
                <th scope="col">Open</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{formatDateTime(row.startsAt)}</td>
                  <td>{row.applicant.fullName}</td>
                  <td>{row.position.title}</td>
                  <td>{row.room.name}</td>
                  <td>{row.assessment ? 'Submitted' : 'Not submitted'}</td>
                  <td>
                    <Link className="tiene-button" to={`/interviews/${encodeURIComponent(row.id)}`}>
                      Open {row.id}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataState>
    </section>
  );
}

function CvViewer({ applicationId, applicantName }) {
  const { session } = useAuth();
  const [cv, setCv] = useState({ state: 'idle' });
  const urlRef = useRef(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  async function load() {
    setCv({ state: 'loading' });
    try {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = await fetchCvUrl(applicationId, session.token);
      urlRef.current = url;
      setCv({ state: 'ready', url });
    } catch (failure) {
      setCv({ state: 'error', message: failure.message });
    }
  }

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

function AssessmentForm({ interview, onSaved }) {
  const { session } = useAuth();
  const [notes, setNotes] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const summaryRef = useRef(null);

  async function submit(event) {
    event.preventDefault();
    if (pendingRef.current) return;
    const trimmed = notes.trim();
    const clientErrors = {};
    if (trimmed.length < 1 || trimmed.length > 1000)
      clientErrors.notes = 'Enter notes of 1 to 1000 characters.';
    if (!recommendation) clientErrors.recommendation = 'Choose pass or fail.';
    setErrors(clientErrors);
    setMessage(null);
    if (Object.keys(clientErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }
    pendingRef.current = true;
    setPending(true);
    try {
      const data = await api(`/api/interviews/${encodeURIComponent(interview.id)}/assessment`, {
        token: session.token,
        method: 'PUT',
        body: { notes: trimmed, recommendation },
      });
      onSaved(data.assessment);
    } catch (failure) {
      const explained = Failure(failure);
      setErrors(explained.fields);
      setMessage(explained.message);
      summaryRef.current?.focus();
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <div ref={summaryRef} tabIndex={-1}>
        <ErrorSummary errors={errors} message={message} />
      </div>
      <Field
        prefix="assessment"
        name="notes"
        label="Assessment notes (1 to 1000 characters)"
        errors={errors}
      >
        {(props) => (
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            disabled={pending}
            {...props}
          />
        )}
      </Field>
      <fieldset disabled={pending}>
        <legend>Recommendation</legend>
        <div className="tiene-checks">
          {recommendations.map(([value, label]) => (
            <label key={value}>
              <input
                type="radio"
                name="recommendation"
                value={value}
                checked={recommendation === value}
                onChange={() => setRecommendation(value)}
                aria-describedby={
                  errors.recommendation ? 'assessment-recommendation-error' : undefined
                }
              />
              {label}
            </label>
          ))}
        </div>
        {errors.recommendation && (
          <p id="assessment-recommendation-error" className="tf-field-error">
            {errors.recommendation}
          </p>
        )}
      </fieldset>
      <button type="submit" disabled={pending}>
        {pending ? 'Submitting...' : 'Submit assessment'}
      </button>
    </form>
  );
}

function InterviewBody({ interview }) {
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

export function InterviewDetailScreen({ state, error, onRetry, interview }) {
  return (
    <section className="panel tiene-screen">
      <h1>Interview details</h1>
      <DataState
        state={state}
        error={error}
        onRetry={onRetry}
        empty={!interview}
        emptyMessage="This interview is not assigned to you."
      >
        {interview && <InterviewBody key={interview.id} interview={interview} />}
      </DataState>
    </section>
  );
}
