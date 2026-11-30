const maxCv = 5 * 1024 * 1024

export async function readSubmission(request, campaign, slots) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size <= maxCv + 65536) chunks.push(chunk)
  }
  if (size > maxCv + 65536) return { fields: { cv: 'Upload a PDF no larger than 5 MB.' } }

  let form
  try {
    form = await new Response(Buffer.concat(chunks), {
      headers: { 'Content-Type': request.headers['content-type'] ?? '' },
    }).formData()
  } catch {
    return { fields: { body: 'Send a multipart application form.' } }
  }

  const fields = {}
  const read = (key) => typeof form.get(key) === 'string' ? form.get(key).trim() : ''
  const positionId = read('positionId')
  const position = campaign.departments.flatMap((department) => department.positions)
    .find((entry) => entry.id === positionId)
  if (!position) fields.positionId = 'Choose an available position.'
  const fullName = read('fullName')
  const studentId = read('studentId')
  const email = read('email')
  const motivation = read('motivation')
  if (!fullName) fields.fullName = 'Enter your full name.'
  if (!studentId) fields.studentId = 'Enter your student ID.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = 'Enter a valid email address.'
  if (!motivation || motivation.split(/\s+/u).length > 300) fields.motivation = 'Enter up to 300 words.'
  const cv = form.get('cv')
  if (!cv || typeof cv === 'string' || !/\.pdf$/i.test(cv.name) ||
      cv.type !== 'application/pdf' || !cv.size || cv.size > maxCv) {
    fields.cv = 'Upload a PDF no larger than 5 MB.'
  }

  let availabilitySlotIds
  try { availabilitySlotIds = JSON.parse(read('availabilitySlotIds')) } catch {}
  if (!Array.isArray(availabilitySlotIds) || !availabilitySlotIds.length ||
    new Set(availabilitySlotIds).size !== availabilitySlotIds.length ||
    !availabilitySlotIds.every((id) => slots.some((slot) => slot.id === id))) {
    fields.availabilitySlotIds = 'Choose valid interview slots.'
  }
  return Object.keys(fields).length ? { fields } : {
    position: { id: position.id, title: position.title }, fullName, studentId, email,
    cv, motivation, availabilitySlotIds,
  }
}
