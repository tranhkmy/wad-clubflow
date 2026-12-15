import { useEffect, useId, useRef, useState } from 'react';

import { Failure, fieldId } from '../../components/FeatureUi.jsx';
import {
  applicationFormData,
  existingApplication,
  validateApplication,
  isPdfContent,
} from '../../utils/application.js';

export function useApplicationForm({
  campaign,
  position,
  slots,
  slotsState,
  existingApplications,
  initialStudent,
  onSubmit,
  onOpenApplication,
}) {
  const prefix = useId();
  const [values, setValues] = useState(() => ({
    fullName: initialStudent?.fullName ?? '',
    studentId: initialStudent?.studentId ?? '',
    email: initialStudent?.email ?? '',
    motivation: '',
    availabilitySlotIds: [],
  }));
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [duplicateId, setDuplicateId] = useState(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const attempted = useRef(false);
  const pending = useRef(false);
  const opened = useRef(null);
  const summary = useRef(null);
  const existing = existingApplication(existingApplications, campaign.id, position.id);
  useEffect(() => {
    if (focusVersion) summary.current?.focus();
  }, [focusVersion]);
  useEffect(() => {
    if (existing && onOpenApplication && opened.current !== existing.id) {
      opened.current = existing.id;
      onOpenApplication(existing.id);
    }
  }, [existing?.id, onOpenApplication]);
  const change = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    setMessage('');
    if (attempted.current) setErrors(validateApplication(next, file, slots, position.id));
  };
  const changeFile = (next) => {
    setFile(next);
    setMessage('');
    if (attempted.current) setErrors(validateApplication(values, next, slots, position.id));
  };
  async function submit(event) {
    event.preventDefault();
    if (
      pending.current ||
      result ||
      !campaign.acceptingApplications ||
      campaign.scheduleConfirmed ||
      slotsState !== 'ready'
    )
      return;
    const duplicate = existingApplication(existingApplications, campaign.id, position.id);
    if (duplicate) {
      setResult({ application: duplicate, created: false });
      onOpenApplication?.(duplicate.id);
      return;
    }
    attempted.current = true;
    const nextErrors = validateApplication(values, file, slots, position.id);
    setErrors(nextErrors);
    setMessage('');
    if (Object.keys(nextErrors).length) {
      setFocusVersion((v) => v + 1);
      return;
    }
    if (!onSubmit) {
      setMessage('This action is unavailable. Please try again later.');
      setFocusVersion((v) => v + 1);
      return;
    }
    pending.current = true;
    setBusy(true);
    try {
      if (!(await isPdfContent(file))) {
        setErrors({ cv: 'Choose a valid PDF no larger than 5 MB.' });
        setFocusVersion((v) => v + 1);
        return;
      }
      const response = await onSubmit(applicationFormData(values, file, position.id));
      if (!response?.application?.id || typeof response.created !== 'boolean')
        throw new Error(
          'Your application could not be confirmed. Check My applications before submitting again.',
        );
      setResult(response);
      onOpenApplication?.(response.application.id);
    } catch (error) {
      if (error.code === 'APPLICATION_EXISTS' && typeof error.applicationId === 'string')
        setDuplicateId(error.applicationId);
      const failure = Failure(error);
      setErrors(failure.fields);
      setMessage(failure.message);
      setFocusVersion((v) => v + 1);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const availabilityError =
    errors.availabilitySlotIds ??
    Object.entries(errors).find(([key]) => key.startsWith('availabilitySlotIds.'))?.[1];
  const availabilityId = fieldId(prefix, 'availabilitySlotIds');

  return {
    existing,
    result,
    prefix,
    values,
    file,
    errors,
    message,
    busy,
    duplicateId,
    summary,
    change,
    changeFile,
    submit,
    availabilityError,
    availabilityId,
  };
}
