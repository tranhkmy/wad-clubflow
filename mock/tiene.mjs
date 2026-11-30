// Mock handlers for Tiến's endpoints: CV, assigned interviews, assessments,
// results, publication and applicant notifications (docs/api/04, 06, 07, 08).
// Node built-in modules only. State is in memory and resets on restart.
import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('./data/tiene.json', import.meta.url)))
const PUBLISH_AT = '2026-12-01T10:05:00+07:00'
const CV_STUB = Buffer.from('%PDF-1.4\n% ClubFlow mock CV stub. Not a real document.\n%%EOF\n')

const json = (status, body) => ({ status, body })
const fail = (status, code, message, fields = {}) => json(status, { error: { code, message, fields } })
const suffix = (id) => id.slice(1)
const interviewId = (applicationId) => 'I' + suffix(applicationId)
const messageFor = (applicationId) =>
  `The result for application ${applicationId} has been published. Open it to view the decision.`

export function createTiene({ scheduler, now, advanceClock, applications, campaign, user }) {
  const screened = data.screened.map((app) => structuredClone(app))
  const remainingFixtures = () => screened.filter((item) => !applications.some((app) => app.id === item.id))
  const everyApp = () => [...applications, ...remainingFixtures()]
  const findApp = (id) => everyApp().find((app) => app.id === id)
  const assessments = new Map()
  const decisions = new Map()
  const notifications = []
  let publication = null

  const isConfirmed = () => scheduler.view().schedule.state === 'confirmed'
  const rows = () => (isConfirmed() ? scheduler.view().schedule.assignments.filter((row) => row.startsAt) : [])
  const rowFor = (applicationId) => rows().find((row) => row.applicationId === applicationId) ?? null
  const rowForInterview = (id) => rows().find((row) => interviewId(row.applicationId) === id) ?? null
  const completed = (row) => Date.parse(now()) >= Date.parse(row.endsAt)
  const assessmentFor = (id) => assessments.get(id) ?? null

  function toInterview(row) {
    const id = interviewId(row.applicationId)
    return {
      id,
      campaignId: campaign.id,
      applicationId: row.applicationId,
      applicant: { id: row.applicant.id, fullName: row.applicant.fullName },
      position: { id: row.position.id, title: row.position.title },
      startsAt: row.startsAt,
      endsAt: row.endsAt,
      room: { id: row.room.id, name: row.room.name },
      cv: findApp(row.applicationId).cv,
      assessment: assessmentFor(id),
    }
  }

  function resultRow(app) {
    const row = rowFor(app.id)
    const id = row ? interviewId(app.id) : null
    return {
      applicationId: app.id,
      screeningStatus: app.status,
      interviewId: id,
      assessment: id ? assessmentFor(id) : null,
      decision: decisions.get(app.id) ?? null,
    }
  }

  function publishBody() {
    return {
      campaignId: campaign.id,
      publishedAt: publication.publishedAt,
      publishedApplicationIds: publication.publishedApplicationIds,
    }
  }

  function cvAllowed(app, current) {
    if (current.role === 'executive') return true
    if (current.role === 'applicant') {
      return app.applicant.id === current.id && (applications.includes(app) || publication !== null)
    }
    if (current.role === 'interviewer') {
      return rows().some((row) => row.applicationId === app.id && row.interviewer.id === current.id)
    }
    return false
  }

  function authorize(req, role) {
    const current = user(req.headers.authorization)
    if (!current) return { response: fail(401, 'UNAUTHORIZED', 'Sign in to continue.') }
    if (role && current.role !== role) {
      return { response: fail(403, 'FORBIDDEN', 'This action is not available for your role.') }
    }
    return { current }
  }

  async function handle(req, path, readBody) {
    const method = req.method
    let m

    if (method === 'GET' && (m = /^\/api\/applications\/([^/]+)\/cv$/.exec(path))) {
      const auth = authorize(req)
      if (auth.response) return auth.response
      const app = findApp(m[1])
      if (!app || !cvAllowed(app, auth.current)) return fail(404, 'NOT_FOUND', 'CV not found.')
      return { status: 200, raw: CV_STUB, contentType: 'application/pdf', disposition: `inline; filename="${app.cv.fileName}"` }
    }

    if (method === 'GET' && path === '/api/interviews/mine') {
      const auth = authorize(req, 'interviewer')
      if (auth.response) return auth.response
      const list = rows()
        .filter((row) => row.interviewer.id === auth.current.id)
        .map(toInterview)
        .sort((a, b) => a.startsAt.localeCompare(b.startsAt) || a.id.localeCompare(b.id))
      return json(200, { interviews: list })
    }

    if (method === 'GET' && (m = /^\/api\/interviews\/([^/]+)$/.exec(path))) {
      const auth = authorize(req, 'interviewer')
      if (auth.response) return auth.response
      const row = rowForInterview(m[1])
      if (!row || row.interviewer.id !== auth.current.id) return fail(404, 'NOT_FOUND', 'Interview not found.')
      return json(200, { interview: toInterview(row) })
    }

    if (method === 'PUT' && (m = /^\/api\/interviews\/([^/]+)\/assessment$/.exec(path))) {
      const auth = authorize(req, 'interviewer')
      if (auth.response) return auth.response
      const row = rowForInterview(m[1])
      if (!row || row.interviewer.id !== auth.current.id) return fail(404, 'NOT_FOUND', 'Interview not found.')
      const body = await readBody(req)
      const notes = typeof body?.notes === 'string' ? body.notes.trim() : ''
      const fields = {}
      if (!notes || notes.length > 1000) fields.notes = 'Enter notes of 1 to 1000 characters.'
      if (!['pass', 'fail'].includes(body?.recommendation)) fields.recommendation = 'Choose pass or fail.'
      if (Object.keys(fields).length) return fail(400, 'VALIDATION_ERROR', 'Correct the highlighted fields.', fields)
      if (!completed(row)) return fail(409, 'INTERVIEW_NOT_COMPLETED', 'The interview has not completed yet.')
      const id = m[1]
      const existing = assessmentFor(id)
      if (existing) {
        if (existing.notes === notes && existing.recommendation === body.recommendation) {
          return json(200, { assessment: existing })
        }
        return fail(409, 'ASSESSMENT_EXISTS', 'This interview already has an assessment.')
      }
      const assessment = {
        id: 'AS' + suffix(row.applicationId),
        interviewId: id,
        notes,
        recommendation: body.recommendation,
        submittedAt: now(),
      }
      assessments.set(id, assessment)
      return json(201, { assessment })
    }

    if (method === 'GET' && (m = /^\/api\/campaigns\/([^/]+)\/results$/.exec(path))) {
      const auth = authorize(req, 'executive')
      if (auth.response) return auth.response
      if (m[1] !== campaign.id) return fail(404, 'NOT_FOUND', 'Campaign not found.')
      return json(200, {
        campaignId: campaign.id,
        publishedAt: publication?.publishedAt ?? null,
        applications: everyApp().map(resultRow),
      })
    }

    if (method === 'PATCH' && (m = /^\/api\/applications\/([^/]+)\/result$/.exec(path))) {
      const auth = authorize(req, 'executive')
      if (auth.response) return auth.response
      const app = findApp(m[1])
      if (!app) return fail(404, 'NOT_FOUND', 'Application not found.')
      if (publication) return fail(409, 'RESULTS_PUBLISHED', 'Published results cannot be edited.')
      const body = await readBody(req)
      if (!['pass', 'fail'].includes(body?.decision)) {
        return fail(400, 'VALIDATION_ERROR', 'Correct the highlighted fields.', { decision: 'Choose pass or fail.' })
      }
      if (!isConfirmed()) return fail(409, 'SCHEDULE_NOT_READY', 'The schedule cannot be confirmed yet.')
      const row = rowFor(app.id)
      if (row && !completed(row)) return fail(409, 'INTERVIEW_NOT_COMPLETED', 'The interview has not completed yet.')
      decisions.set(app.id, body.decision)
      return json(200, { applicationId: app.id, decision: body.decision, publishedAt: null })
    }

    if (method === 'POST' && (m = /^\/api\/campaigns\/([^/]+)\/results\/publish$/.exec(path))) {
      const auth = authorize(req, 'executive')
      if (auth.response) return auth.response
      if (m[1] !== campaign.id) return fail(404, 'NOT_FOUND', 'Campaign not found.')
      if (publication) return json(200, publishBody())
      if (!isConfirmed()) {
        return fail(409, 'RESULTS_NOT_READY', 'Results cannot be published yet.',
          { campaign: 'Confirm the schedule before publishing results.' })
      }
      const fields = {}
      for (const app of everyApp()) {
        const key = `applications.${app.id}`
        if (!decisions.has(app.id)) {
          fields[key] = 'Enter a final decision.'
          continue
        }
        const row = rowFor(app.id)
        if (row && !completed(row)) fields[key] = 'The interview has not completed yet.'
        else if (row && !assessmentFor(interviewId(app.id))) fields[key] = 'The interview assessment is missing.'
      }
      if (Object.keys(fields).length) return fail(409, 'RESULTS_NOT_READY', 'Results cannot be published yet.', fields)
      advanceClock(PUBLISH_AT)
      const publishedAt = now()
      publication = {
        campaignId: campaign.id,
        publishedAt,
        publishedApplicationIds: everyApp().map((app) => app.id),
      }
      for (const app of everyApp()) {
        notifications.push({
          id: 'N' + suffix(app.id),
          applicationId: app.id,
          applicantId: app.applicant.id,
          kind: 'application_result',
          message: messageFor(app.id),
          createdAt: publishedAt,
        })
      }
      return json(200, publishBody())
    }

    if (method === 'GET' && path === '/api/notifications/mine') {
      const auth = authorize(req, 'applicant')
      if (auth.response) return auth.response
      const list = notifications
        .filter((item) => item.applicantId === auth.current.id)
        .map(({ applicantId, ...item }) => item)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id))
      return json(200, { notifications: list })
    }

    return null
  }

  return {
    handle,
    // Applicant own-read projections, used by server.mjs.
    interviewFor(applicationId) {
      const row = rowFor(applicationId)
      return row ? { id: interviewId(applicationId), startsAt: row.startsAt, endsAt: row.endsAt, room: row.room } : null
    },
    resultFor(applicationId) {
      if (!publication || !decisions.has(applicationId)) return null
      return { decision: decisions.get(applicationId), publishedAt: publication.publishedAt }
    },
    // Screened-out applications are visible to the applicant only after publication.
    visibleScreened() {
      return publication ? remainingFixtures() : []
    },
  }
}
