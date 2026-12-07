import { validationError } from '../../shared/errors.mjs';

const inputKeys = [
  'interviewDate',
  'windowStart',
  'windowEnd',
  'slotDurationMinutes',
  'selectedRoomIds',
  'interviewerAssignments',
];
const assignmentKeys = ['interviewerId', 'positionIds', 'availabilitySlotIds'];
const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const time = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
const hhmm = (value) =>
  [Math.floor(value / 60), value % 60].map((n) => String(n).padStart(2, '0')).join(':');

function localDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000'))
    return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}

export function validateSetupRequest(req, { write = false } = {}) {
  const fields = {};
  if (Object.keys(req.query).length) fields.query = 'Do not send query parameters.';
  if (!write && req.body !== undefined) fields.body = 'Do not send a request body.';
  if (Object.keys(fields).length) throw validationError(fields);
}

export function prepareSetup(body, { closesOn, roomIds, interviewerIds, positionIds }) {
  if (!record(body) || Object.keys(body).some((key) => !inputKeys.includes(key))) {
    throw validationError({ body: 'Use only supported interview setup fields.' });
  }

  const fields = {};
  const {
    interviewDate,
    windowStart,
    windowEnd,
    slotDurationMinutes,
    selectedRoomIds,
    interviewerAssignments,
  } = body;
  if (
    interviewDate !== null &&
    (!localDate(interviewDate) || (closesOn && interviewDate <= closesOn))
  ) {
    fields.interviewDate = 'Choose an interview date after applications close.';
  }
  for (const key of ['windowStart', 'windowEnd']) {
    if (body[key] !== null && (typeof body[key] !== 'string' || !time.test(body[key]))) {
      fields[key] = 'Use the HH:mm format, for example 09:00.';
    }
  }
  if (
    !fields.windowStart &&
    !fields.windowEnd &&
    windowStart &&
    windowEnd &&
    windowStart >= windowEnd
  ) {
    fields.windowEnd = 'Window end must be after window start.';
  }
  if (![null, 15, 20, 30].includes(slotDurationMinutes))
    fields.slotDurationMinutes = 'Use 15, 20 or 30 minutes.';

  if (!Array.isArray(selectedRoomIds) || selectedRoomIds.some((id) => !roomIds.has(id))) {
    fields.selectedRoomIds = 'Select existing rooms.';
  } else if (new Set(selectedRoomIds).size !== selectedRoomIds.length) {
    fields.selectedRoomIds = 'Each room may be selected only once.';
  }
  if (!Array.isArray(interviewerAssignments))
    fields.interviewerAssignments = 'Provide an interviewer assignment list.';
  if (Object.keys(fields).length) throw validationError(fields);

  const slots = [];
  if (
    interviewDate !== null &&
    windowStart !== null &&
    windowEnd !== null &&
    slotDurationMinutes !== null
  ) {
    for (
      let start = minutes(windowStart);
      start + slotDurationMinutes <= minutes(windowEnd);
      start += slotDurationMinutes
    ) {
      const from = hhmm(start);
      slots.push({
        id: `slot-${from.replace(':', '')}`,
        startsAt: `${interviewDate}T${from}:00+07:00`,
        endsAt: `${interviewDate}T${hhmm(start + slotDurationMinutes)}:00+07:00`,
      });
    }
  }
  const slotIds = new Set(slots.map(({ id }) => id));
  const seen = new Set();
  const uniqueAllowed = (ids, allowed) =>
    Array.isArray(ids) && new Set(ids).size === ids.length && ids.every((id) => allowed.has(id));
  for (const [index, assignment] of interviewerAssignments.entries()) {
    const path = `interviewerAssignments.${index}`;
    if (
      !record(assignment) ||
      Object.keys(assignment).some((key) => !assignmentKeys.includes(key))
    ) {
      fields[path] = 'Provide an interviewer assignment object.';
      continue;
    }
    const { interviewerId, positionIds: qualified, availabilitySlotIds } = assignment;
    if (!interviewerIds.has(interviewerId) || seen.has(interviewerId))
      fields[`${path}.interviewerId`] = 'Choose an existing interviewer once.';
    seen.add(interviewerId);
    if (!uniqueAllowed(qualified, positionIds) || qualified.length === 0)
      fields[`${path}.positionIds`] = 'Select at least one campaign position without duplicates.';
    if (!uniqueAllowed(availabilitySlotIds, slotIds))
      fields[`${path}.availabilitySlotIds`] = 'Choose valid slots without duplicates.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return {
    interviewDate,
    windowStart,
    windowEnd,
    slotDurationMinutes,
    selectedRoomIds,
    interviewerAssignments,
    slots,
  };
}
