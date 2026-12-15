import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { interviewSetupApi } from '../../api/interviewSetup.js';
import { Failure } from '../../components/FeatureUi.jsx';
import { formFrom, validate, toggle } from '../../utils/interviewSetup.js';

export function useInterviewSetup({ setup: initial }) {
  const { session } = useAuth();
  const [setup, setSetup] = useState(initial ?? null);
  const [form, setForm] = useState(() => formFrom(initial));
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [saved, setSaved] = useState(false);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const summaryRef = useRef(null);

  useEffect(() => {
    setSetup(initial ?? null);
    setForm(formFrom(initial));
  }, [initial]);

  const readOnly = Boolean(setup?.readOnly);

  function update(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function setAssignment(interviewerId, key, value) {
    setForm((current) => {
      const person = current.assignments[interviewerId];
      return {
        ...current,
        assignments: {
          ...current.assignments,
          [interviewerId]: { ...person, [key]: toggle(person[key], value) },
        },
      };
    });
  }

  async function save(event) {
    event.preventDefault();
    if (pendingRef.current || !setup || readOnly) return;
    setSaved(false);
    setMessage(null);
    const clientErrors = validate(form);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }
    const body = {
      interviewDate: form.interviewDate,
      windowStart: form.windowStart,
      windowEnd: form.windowEnd,
      slotDurationMinutes: Number(form.slotDurationMinutes),
      selectedRoomIds: form.selectedRoomIds,
      interviewerAssignments: Object.entries(form.assignments)
        .filter(([, person]) => person.positionIds.length > 0)
        .map(([interviewerId, person]) => ({
          interviewerId,
          positionIds: person.positionIds,
          availabilitySlotIds: person.availabilitySlotIds,
        })),
    };
    pendingRef.current = true;
    setPending(true);
    try {
      const data = await interviewSetupApi.save(setup.campaignId, body, { token: session.token });
      setSetup(data.setup);
      setForm(formFrom(data.setup));
      setErrors({});
      setSaved(true);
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

  const slots = setup?.slots ?? [];
  const rooms = setup?.availableRooms ?? [];
  const interviewers = setup?.interviewers ?? [];

  return {
    setup,
    form,
    errors,
    message,
    saved,
    pending,
    summaryRef,
    readOnly,
    update,
    setAssignment,
    save,
    slots,
    rooms,
    interviewers,
  };
}
