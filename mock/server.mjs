import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'
import { createScheduling } from './schedule.mjs'
import { prepareSetup } from './interview-setup.mjs'
import { readSubmission } from './submission.mjs'
import { createTiene } from './tiene.mjs'

const read = (file) => JSON.parse(readFileSync(new URL(`./data/${file}.json`, import.meta.url)))
const accounts = read('accounts')
const { setup, applications, campaign: current } = read('scheduling')
const mode = process.env.MOCK_MODE ?? 'normal'
const fixedTime = process.env.MOCK_NOW
if (!['normal', 'slow', 'error', 'empty'].includes(mode)) throw new Error('Invalid MOCK_MODE')
if (fixedTime && !Number.isFinite(Date.parse(fixedTime))) throw new Error('Invalid MOCK_NOW timestamp')
let fixtureTime = current.serverTime
const now = () => fixedTime || fixtureTime
const advanceClock = (value) => {
  if (!fixedTime) fixtureTime = value
}
const scheduler = createScheduling({ campaign: current.campaign, setup, applications, now })
const accountByAuth = (header) => accountByToken.get(header)
const tiene = createTiene({ scheduler, now, advanceClock, applications, campaign: current.campaign, user: accountByAuth })
const accountByToken = new Map(accounts.map((account) => [`Bearer token-${account.id}`, account]))
const ok = (body) => ({ status: 200, body })
const fail = (status, code, message, fields = {}) => ({ status, body: { error: { code, message, fields } } })
const invalid = (fields) => fail(400, 'VALIDATION_ERROR', 'Correct the highlighted fields.', fields)
const missing = (message = 'Resource not found.') => fail(404, 'NOT_FOUND', message)
const locked = () => fail(409, 'CAMPAIGN_LOCKED', 'This campaign is read-only after schedule confirmation.')
const internal = () => fail(500, 'INTERNAL_ERROR', 'The request could not be completed. Try again.')

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size <= 64 * 1024) chunks.push(chunk)
  }
  if (size > 64 * 1024) return null
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')) } catch { return null }
}

async function login(req) {
  const body = await readBody(req)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = body?.password
  const fields = {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = 'Enter a valid email address.'
  if (typeof password !== 'string' || !password) fields.password = 'Enter your password.'
  if (body && Object.keys(body).some((key) => !['email', 'password'].includes(key))) fields.body = 'Use email and password only.'
  if (Object.keys(fields).length) return invalid(fields)
  const account = accounts.find((entry) => entry.email === email && entry.password === password)
  if (!account) return fail(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.')
  const { password: ignored, ...user } = account
  return ok({ token: `token-${user.id}`, user })
}

function campaignResponse() {
  return ok({
    serverTime: now(),
    campaign: {
      ...current.campaign,
      acceptingApplications: !scheduler.locked && Date.parse(now()) >= Date.parse(current.campaign.opensAt) &&
        Date.parse(now()) < Date.parse(current.campaign.closesAt),
      scheduleConfirmed: scheduler.locked,
    },
  })
}

async function route(req, path) {
  const method = req.method
  if (method === 'POST' && path === '/api/auth/login') return login(req)
  if (mode === 'error') return internal()
  const tieneResult = await tiene.handle(req, path, readBody)
  if (tieneResult) return tieneResult
  if (method === 'GET' && path === '/api/campaigns/current') return campaignResponse()
  const campaignRoute = /^\/api\/campaigns\/([^/]+)(?:\/(publish))?$/.exec(path)
  if (campaignRoute && ((method === 'GET' && !campaignRoute[2]) ||
    (method === 'POST' && campaignRoute[2]) || (method === 'PUT' && campaignRoute[1] === 'current' && !campaignRoute[2]))) {
    const user = accountByToken.get(req.headers.authorization)
    if (!user) return fail(401, 'UNAUTHORIZED', 'Sign in to continue.')
    if (user.role !== 'executive') return fail(403, 'FORBIDDEN', 'This action is not available for your role.')
    if (campaignRoute[1] !== current.campaign.id && !(method === 'PUT' && campaignRoute[1] === 'current')) {
      return missing('Campaign not found.')
    }
    if (method === 'GET') return campaignResponse()
    if (scheduler.locked) return locked()
    if (method === 'POST') return campaignResponse()
    const body = await readBody(req)
    if (scheduler.locked) return locked()
    if (!body || typeof body !== 'object' || Array.isArray(body)) return invalid({ body: 'Provide campaign fields.' })
    const fields = {}
    for (const key of ['opensAt', 'closesAt']) {
      if (body[key] !== null && (typeof body[key] !== 'string' || !Number.isFinite(Date.parse(body[key])))) {
        fields[key] = 'Provide a valid timestamp.'
      }
    }
    if (!fields.opensAt && !fields.closesAt && body.opensAt && body.closesAt &&
      Date.parse(body.closesAt) <= Date.parse(body.opensAt)) fields.closesAt = 'Closing time must be after opening time.'
    if (Object.keys(fields).length) return invalid(fields)
    return fail(409, 'CONFLICT', 'The published campaign is read-only in this preview.')
  }
  const submission = /^\/api\/campaigns\/([^/]+)\/applications$/.exec(path)
  if (method === 'POST' && submission) {
    const user = accountByToken.get(req.headers.authorization)
    if (!user) return fail(401, 'UNAUTHORIZED', 'Sign in to continue.')
    if (user.role !== 'applicant') return fail(403, 'FORBIDDEN', 'This action is not available for your role.')
    const campaign = current.campaign
    if (submission[1] !== campaign.id || campaign.status !== 'published') return missing('Campaign not found.')
    const checkAvailability = () => scheduler.locked ? locked() :
      campaignResponse().body.campaign.acceptingApplications ? null :
        fail(409, 'CAMPAIGN_CLOSED', 'This campaign is closed for applications.')
    const initialError = checkAvailability()
    if (initialError) return initialError
    const data = await readSubmission(req, campaign, setup.slots)
    const latestError = checkAvailability()
    if (latestError) return latestError
    if (data.fields) return invalid(data.fields)
    const ownProjection = ({ reviewerNotes, ...app }) => ({
      ...app, interview: tiene.interviewFor(app.id), result: tiene.resultFor(app.id),
    })
    const existing = applications.find((app) => app.applicant.id === user.id && app.position.id === data.position.id)
    if (existing) return ok({ application: ownProjection(existing), created: false })
    const id = 'A' + String(Math.max(0, ...applications.map((app) => Number(app.id.slice(1)))) + 1).padStart(2, '0')
    const application = {
      id, campaignId: campaign.id, campaignName: campaign.name, position: data.position,
      applicant: { id: user.id, fullName: data.fullName, studentId: data.studentId, email: data.email },
      cv: { id: 'cv-' + id, fileName: data.cv.name, mimeType: data.cv.type, sizeBytes: data.cv.size },
      motivation: data.motivation, availabilitySlotIds: data.availabilitySlotIds, submittedAt: now(),
      status: 'submitted',
    }
    applications.push(application)
    return { status: 201, body: { application: ownProjection(application), created: true } }
  }
  const ownPath = /^\/api\/applications\/mine(?:\/([^/]+))?$/.exec(path)
  const slotsPath = /^\/api\/campaigns\/([^/]+)\/interview-slots$/.exec(path)
  if (method === 'GET' && (ownPath || slotsPath)) {
    const user = accountByToken.get(req.headers.authorization)
    if (!user) return fail(401, 'UNAUTHORIZED', 'Sign in to continue.')
    if (user.role !== 'applicant') return fail(403, 'FORBIDDEN', 'This action is not available for your role.')
    if (slotsPath) return slotsPath[1] === current.campaign.id
      ? ok({ slots: setup.slots }) : missing('Campaign not found.')
    const own = [...applications, ...tiene.visibleScreened()].filter((app) => app.applicant.id === user.id).map((app) => {
      const { id, campaignId, campaignName, position, applicant, cv, motivation, availabilitySlotIds, submittedAt, status } = app
      return { id, campaignId, campaignName, position, applicant, cv, motivation, availabilitySlotIds, submittedAt, status,
        interview: tiene.interviewFor(id), result: tiene.resultFor(id) }
    })
    if (!ownPath[1]) return ok({ applications: own })
    const application = own.find((app) => app.id === ownPath[1])
    return application ? ok({ application }) : missing('Application not found.')
  }
  const review = /^\/api\/applications\/([^/]+)(?:\/(review))?$/.exec(path)
  const applicationList = /^\/api\/campaigns\/([^/]+)\/applications$/.exec(path)
  if ((applicationList && method === 'GET') || (review && (review[2] ? method === 'PATCH' : method === 'GET'))) {
    const user = accountByToken.get(req.headers.authorization)
    if (!user) return fail(401, 'UNAUTHORIZED', 'Sign in to continue.')
    if (user.role !== 'executive') return fail(403, 'FORBIDDEN', 'This action is not available for your role.')
    if (applicationList) {
      if (applicationList[1] !== current.campaign.id) return missing('Campaign not found.')
      return ok({ applications: applications.map(({ id, position, submittedAt, status, applicant }) => ({
        id, position, submittedAt, status, applicant: { id: applicant.id, fullName: applicant.fullName },
      })) })
    }
    const app = applications.find(({ id }) => id === review[1])
    if (!app) return missing('Application not found.')
    if (method === 'PATCH') {
      if (scheduler.locked) return locked()
      const payload = await readBody(req)
      if (scheduler.locked) return locked()
      if (!payload || typeof payload !== 'object' || !Object.keys(payload).length ||
        Object.keys(payload).some((key) => !['status', 'reviewerNotes'].includes(key))) {
        return invalid({ body: 'Provide a status or reviewer note.' })
      }
      const fields = {}
      if (Object.hasOwn(payload, 'status') && !['shortlisted', 'rejected'].includes(payload.status)) {
        fields.status = 'Choose shortlisted or rejected.'
      }
      if (Object.hasOwn(payload, 'reviewerNotes') && typeof payload.reviewerNotes !== 'string') {
        fields.reviewerNotes = 'Provide reviewer notes as text.'
      }
      if (Object.keys(fields).length) return invalid(fields)
      if (payload.status === 'rejected') scheduler.remove(app.id)
      Object.assign(app, payload)
    }
    return ok({ application: { reviewerNotes: '', assessment: null, draftResult: null, ...app, interview: tiene.interviewFor(app.id), result: tiene.resultFor(app.id) } })
  }
  const match = /^\/api\/campaigns\/([^/]+)\/(interview-setup|schedule)(?:\/(generate|validate|confirm))?$/.exec(path)
  if (!match) return missing()

  const [, campaignId, resource, action] = match
  const user = accountByToken.get(req.headers.authorization)
  if (!user) return fail(401, 'UNAUTHORIZED', 'Sign in to continue.')
  if (user.role !== 'executive') return fail(403, 'FORBIDDEN', 'This action is not available for your role.')
  if (campaignId !== current.campaign.id) return missing('Campaign not found.')

  if (resource === 'interview-setup') {
    if (action) return missing()
    if (method === 'GET') return ok({ setup: { ...setup, readOnly: scheduler.locked } })
    if (method !== 'PUT') return missing()
    if (scheduler.locked) return locked()
    const body = await readBody(req)
    if (scheduler.locked) return locked()
    const { fields, conflict, next } = prepareSetup(body, setup, current.campaign, applications, scheduler.view().schedule)
    if (fields) return invalid(fields)
    if (conflict) {
      const key = ['windowStart', 'windowEnd', 'interviewDate', 'slotDurationMinutes'].find((field) => setup[field] !== body[field])
      return fail(409, 'CONFLICT', 'This setup change would invalidate existing application availability or schedule references.',
        { [key]: 'Existing applications or schedule assignments refer to these slots.' })
    }
    Object.assign(setup, next)
    return ok({ setup: { ...setup, readOnly: false } })
  }
  if (method === 'GET' && !action) return ok(scheduler.view())
  const editing = method === 'POST' && ['generate', 'validate', 'confirm'].includes(action) ||
    method === 'PUT' && !action
  if (!editing) return missing()
  if (scheduler.locked) return locked()
  if (action === 'generate') {
    if (!setup.interviewDate || !setup.slots.length || !setup.selectedRoomIds.length || !setup.interviewers.length) {
      return invalid({ interviewDate: 'Complete interview setup before generating a schedule.' })
    }
    advanceClock(current.campaign.closesAt)
    return ok(scheduler.generate())
  }
  if (action === 'confirm') {
    const { confirmation } = scheduler.view().schedule
    if (confirmation.blockers.some((item) => item.code === 'CAMPAIGN_OPEN')) {
      return fail(409, 'SCHEDULE_NOT_READY', 'The schedule cannot be confirmed yet.', {
        campaign: 'Generate the schedule to close applications before confirmation.',
      })
    }
    if (!confirmation.canConfirm) {
      const fields = {}
      for (const blocker of confirmation.blockers) {
        const keys = blocker.applicationIds.length ? blocker.applicationIds.map((id) => `assignments.${id}`) :
          [blocker.code === 'CAMPAIGN_OPEN' ? 'campaign' : 'assignments']
        for (const key of keys) fields[key] = [fields[key], blocker.message].filter(Boolean).join(' ')
      }
      return fail(409, 'SCHEDULE_NOT_READY', 'The schedule cannot be confirmed yet.', fields)
    }
    const confirmed = scheduler.confirm()
    advanceClock(setup.slots.at(-1)?.endsAt ?? now())
    return ok(confirmed)
  }
  const body = await readBody(req)
  if (scheduler.locked) return locked()
  const { fields, next } = scheduler.validate(body)
  if (Object.keys(fields).length) return invalid(fields)
  return ok(action === 'validate' ? scheduler.view(next) : scheduler.save(next))
}

function emptyLists(value) {
  if (Array.isArray(value)) return []
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, emptyLists(item)]))
  }
  return value
}

createServer(async (req, res) => {
  const path = (req.url ?? '/').split('?')[0]
  let result
  try {
    await delay(mode === 'slow' ? 2000 : 150)
    result = await route(req, path)
  } catch (error) {
    console.error(error)
    result = internal()
  }
  if (result.raw) {
    const headers = { 'Content-Type': result.contentType, 'Cache-Control': 'no-store' }
    if (result.disposition) headers['Content-Disposition'] = result.disposition
    res.writeHead(result.status, headers)
    res.end(result.raw)
  } else {
    const body = mode === 'empty' && result.status === 200 ? emptyLists(result.body) : result.body
    res.writeHead(result.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
    res.end(JSON.stringify(body))
  }
  console.log(req.method, path, result.status)
}).listen(Number(process.env.PORT ?? 3001), () => console.log(`ClubFlow mock (${mode})`))
