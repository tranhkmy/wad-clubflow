export const durations = ['15', '20', '30'];
const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

export function formFrom(setup) {
  if (!setup) return null;
  return {
    interviewDate: setup.interviewDate ?? '',
    windowStart: setup.windowStart ?? '',
    windowEnd: setup.windowEnd ?? '',
    slotDurationMinutes: setup.slotDurationMinutes ? String(setup.slotDurationMinutes) : '',
    selectedRoomIds: setup.selectedRoomIds ?? [],
    assignments: Object.fromEntries(
      (setup.interviewers ?? []).map((person) => [
        person.id,
        {
          positionIds: person.positionIds ?? [],
          availabilitySlotIds: person.availabilitySlotIds ?? [],
        },
      ]),
    ),
  };
}

export function validate(form) {
  const errors = {};
  if (!form.interviewDate) errors.interviewDate = 'Choose the interview date.';
  if (!timePattern.test(form.windowStart)) errors.windowStart = 'Enter a start time as HH:mm.';
  if (!timePattern.test(form.windowEnd)) errors.windowEnd = 'Enter an end time as HH:mm.';
  if (!errors.windowStart && !errors.windowEnd && form.windowStart >= form.windowEnd) {
    errors.windowEnd = 'The end time must be after the start time.';
  }
  if (!durations.includes(form.slotDurationMinutes))
    errors.slotDurationMinutes = 'Choose 15, 20 or 30 minutes.';
  if (form.selectedRoomIds.length === 0) errors.selectedRoomIds = 'Select at least one room.';
  return errors;
}

export const toggle = (list, value) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
