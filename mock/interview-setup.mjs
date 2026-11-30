const timePattern = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const minutes = (value) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3))
const clock = (value) => [Math.floor(value / 60), value % 60].map((part) => String(part).padStart(2, '0')).join(':')
const uniqueIds = (value, allowed) => Array.isArray(value) && new Set(value).size === value.length &&
  value.every((id) => allowed.has(id))

export function prepareSetup(body, setup, campaign, applications, schedule) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { fields: { body: 'Provide an interview setup object.' } }
  const { interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds, interviewerAssignments } = body
  const fields = {}
  const allowed = new Set(['interviewDate', 'windowStart', 'windowEnd', 'slotDurationMinutes', 'selectedRoomIds', 'interviewerAssignments'])
  if (Object.keys(body).some((key) => !allowed.has(key))) fields.body = 'Use only supported interview setup fields.'
  if (interviewDate !== null) {
    const date = typeof interviewDate === 'string' && /^\d{4}-\d\d-\d\d$/.test(interviewDate)
      ? new Date(interviewDate + 'T00:00:00Z') : null
    if (!date || !Number.isFinite(+date) || date.toISOString().slice(0, 10) !== interviewDate ||
      interviewDate <= campaign.closesAt.slice(0, 10)) fields.interviewDate = 'Choose an interview date after applications close.'
  }
  for (const key of ['windowStart', 'windowEnd']) {
    if (body[key] !== null && !timePattern.test(body[key])) fields[key] = 'Use a time in HH:mm format.'
  }
  if (!fields.windowStart && !fields.windowEnd && windowStart && windowEnd && windowStart >= windowEnd) {
    fields.windowEnd = 'Choose an end time after the start time.'
  }
  if (![null, 15, 20, 30].includes(slotDurationMinutes)) fields.slotDurationMinutes = 'Choose 15, 20 or 30 minutes.'
  const rooms = new Set(setup.availableRooms.map((room) => room.id))
  if (!uniqueIds(selectedRoomIds, rooms)) fields.selectedRoomIds = 'Select existing rooms without duplicates.'
  if (!Array.isArray(interviewerAssignments)) fields.interviewerAssignments = 'Provide an interviewer assignment list.'
  if (Object.keys(fields).length) return { fields }

  const sameSlotSettings = interviewDate === setup.interviewDate && windowStart === setup.windowStart &&
    windowEnd === setup.windowEnd && slotDurationMinutes === setup.slotDurationMinutes
  const slots = []
  if (interviewDate && windowStart && windowEnd && slotDurationMinutes) {
    for (let start = minutes(windowStart); start + slotDurationMinutes <= minutes(windowEnd); start += slotDurationMinutes) {
      const time = clock(start)
      slots.push({
        id: 'slot-' + time.replace(':', ''),
        startsAt: `${interviewDate}T${time}:00+07:00`,
        endsAt: `${interviewDate}T${clock(start + slotDurationMinutes)}:00+07:00`,
      })
    }
  }
  const referenced = new Set([
    ...applications.flatMap((app) => app.availabilitySlotIds),
    ...schedule.assignments.map((row) => row.slotId).filter(Boolean),
  ])
  const oldSlots = new Map(setup.slots.map((slot) => [slot.id, slot]))
  const nextSlots = new Map(slots.map((slot) => [slot.id, slot]))
  if (!sameSlotSettings && [...referenced].some((id) => {
    const old = oldSlots.get(id)
    const next = nextSlots.get(id)
    return !old || !next || old.startsAt !== next.startsAt || old.endsAt !== next.endsAt
  })) return { conflict: true }

  const positions = new Set(campaign.departments.flatMap((dep) => dep.positions.map((position) => position.id)))
  const slotIds = new Set(nextSlots.keys())
  const assignments = new Map()
  for (const [index, input] of interviewerAssignments.entries()) {
    const path = `interviewerAssignments.${index}`
    if (!input || typeof input !== 'object' ||
      Object.keys(input).some((key) => !['interviewerId', 'positionIds', 'availabilitySlotIds'].includes(key))) {
      fields[path] = 'Provide an interviewer assignment object.'
      continue
    }
    if (!setup.interviewers.some((person) => person.id === input.interviewerId) || assignments.has(input.interviewerId)) {
      fields[path + '.interviewerId'] = 'Choose an existing interviewer once.'
    }
    if (!uniqueIds(input.positionIds, positions) || !input.positionIds.length) {
      fields[path + '.positionIds'] = 'Select at least one campaign position.'
    }
    if (!uniqueIds(input.availabilitySlotIds, slotIds)) {
      fields[path + '.availabilitySlotIds'] = 'Choose valid slots without duplicates.'
    }
    assignments.set(input.interviewerId, input)
  }
  if (Object.keys(fields).length) return { fields }

  const interviewers = setup.interviewers.map(({ id, name }) => ({
    id, name, positionIds: assignments.get(id)?.positionIds ?? [],
    availabilitySlotIds: assignments.get(id)?.availabilitySlotIds ?? [],
  }))
  const availableRooms = setup.availableRooms.map((room) => ({
    ...room, availabilitySlotIds: room.availabilitySlotIds.filter((id) => slotIds.has(id)),
  }))
  return { next: { interviewDate, windowStart, windowEnd, slotDurationMinutes, selectedRoomIds, interviewers, availableRooms, slots } }
}
