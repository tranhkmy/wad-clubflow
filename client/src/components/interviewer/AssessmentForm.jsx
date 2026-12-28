import { Button as HeroButton } from '@heroui/react/button';
import { useAssessment } from '../../pages/interviewer/useAssessment.js';
import React from 'react';

import { FormSection, ErrorSummary, Field } from '../FeatureUi.jsx';

const recommendations = [
  ['pass', 'Pass'],
  ['fail', 'Fail'],
];

export function AssessmentForm({ interview, onSaved }) {
  const {
    notes,
    setNotes,
    recommendation,
    setRecommendation,
    errors,
    message,
    pending,
    summaryRef,
    submit,
  } = useAssessment({ interview: interview, onSaved: onSaved });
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
      <FormSection disabled={pending} title="Recommendation">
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
      </FormSection>
      <HeroButton type="submit" isDisabled={pending}>
        {pending ? 'Submitting...' : 'Submit assessment'}
      </HeroButton>
    </form>
  );
}
