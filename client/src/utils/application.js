export const MAX_CV_BYTES = 5 * 1024 * 1024;

const interviewSlotFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Ho_Chi_Minh',
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function formatInterviewSlot(startsAt, endsAt) {
  const start = new Date(startsAt);
  const end = new Date(endsAt);
  if (!startsAt || !endsAt || !Number.isFinite(+start) || !Number.isFinite(+end) || end < start)
    return 'Time not provided';
  return interviewSlotFormatter.formatRange(start, end);
}

export function wordCount(value) {
  return value.trim() ? value.trim().split(/\s+/u).length : 0;
}
export function existingApplication(applications, campaignId, positionId) {
  return (
    applications.find((a) => a.campaignId === campaignId && a.position.id === positionId) ?? null
  );
}
export function validateApplication(values, file, slots, positionId) {
  const errors = {};
  if (!positionId) errors.positionId = 'Choose an available position.';
  if (!values.fullName.trim()) errors.fullName = 'Enter your full name.';
  if (!values.studentId.trim()) errors.studentId = 'Enter your student ID.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(values.email))
    errors.email = 'Enter a valid email address.';
  if (!file) errors.cv = 'Choose a PDF CV.';
  else if (!file.size || file.size > MAX_CV_BYTES)
    errors.cv = 'Upload a nonempty PDF no larger than 5 MB.';
  if (!values.motivation.trim()) errors.motivation = 'Enter a motivation statement.';
  else if (wordCount(values.motivation) > 300) errors.motivation = 'Use at most 300 words.';
  const available = new Set(slots.map((s) => s.id));
  if (!values.availabilitySlotIds.length)
    errors.availabilitySlotIds = 'Select at least one available interview slot.';
  else if (
    new Set(values.availabilitySlotIds).size !== values.availabilitySlotIds.length ||
    values.availabilitySlotIds.some((id) => !available.has(id))
  )
    errors.availabilitySlotIds = 'Choose slots from the current club-provided list.';
  return errors;
}
export function applicationFormData(values, file, positionId) {
  const data = new FormData();
  for (const name of ['fullName', 'studentId', 'email', 'motivation'])
    data.append(name, values[name]);
  data.append('positionId', positionId);
  data.append('availabilitySlotIds', JSON.stringify(values.availabilitySlotIds));
  data.append('cv', file);
  return data;
}

export async function isPdfContent(file) {
  if (!file || !file.size || file.size > MAX_CV_BYTES) return false;
  const bytes = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  return bytes.length === 5 && String.fromCharCode(...bytes) === '%PDF-';
}
