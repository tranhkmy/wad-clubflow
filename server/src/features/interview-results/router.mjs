import { Router } from 'express';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { HttpError, validationError } from '../../shared/errors.mjs';
import { createInterviewResultsRepository } from './repository.mjs';

function validateRequest(req, write = false) {
  if (Object.keys(req.query).length)
    throw validationError({ query: 'Do not send query parameters.' });
  if (!write && req.body !== undefined)
    throw validationError({ body: 'Do not send a request body.' });
}

function resourceId(id, resource) {
  if (!id || id.includes('\0')) throw new HttpError(404, 'NOT_FOUND', `${resource} not found.`);
  return id;
}

const validDecision = (value) => value === 'pass' || value === 'fail';
function checkBody(body, keys) {
  if (
    body !== undefined &&
    (!body ||
      typeof body !== 'object' ||
      Array.isArray(body) ||
      Object.keys(body).some((key) => !keys.includes(key)))
  ) {
    throw validationError({ body: 'Use only supported fields.' });
  }
}

function assessmentInput(body) {
  checkBody(body, ['notes', 'recommendation']);
  const notes = typeof body?.notes === 'string' ? body.notes.trim() : '';
  const recommendation = body?.recommendation;
  const fields = {};
  if (!notes || [...notes].length > 1000 || notes.includes('\0'))
    fields.notes = 'Enter notes of 1 to 1000 characters.';
  if (!validDecision(recommendation)) fields.recommendation = 'Choose pass or fail.';
  if (Object.keys(fields).length) throw validationError(fields);
  return { notes, recommendation };
}

function decisionInput(body) {
  checkBody(body, ['decision']);
  if (!validDecision(body?.decision)) throw validationError({ decision: 'Choose pass or fail.' });
  return { decision: body.decision };
}

export function createInterviewResultsRouter({ config, database, schemaName }) {
  const router = Router();
  const auth = authenticate(config);
  const interviewer = requireRole('interviewer');
  const executive = requireRole('executive');
  const repository = createInterviewResultsRepository(database, { schemaName });

  router.get('/interviews/mine', auth, interviewer, async (req, res) => {
    validateRequest(req);
    res.json({ interviews: await repository.assigned(req.auth.userId) });
  });
  router.get('/interviews/:interviewId', auth, interviewer, async (req, res) => {
    validateRequest(req);
    const id = resourceId(req.params.interviewId, 'Interview');
    const [interview] = await repository.assigned(req.auth.userId, id);
    if (!interview) throw new HttpError(404, 'NOT_FOUND', 'Interview not found.');
    res.json({ interview });
  });
  router.put('/interviews/:interviewId/assessment', auth, interviewer, async (req, res) => {
    validateRequest(req, true);
    const id = resourceId(req.params.interviewId, 'Interview');
    const { status, assessment } = await repository.assess(
      id,
      req.auth.userId,
      req.body,
      assessmentInput,
    );
    res.status(status).json({ assessment });
  });
  router.get('/campaigns/:campaignId/results', auth, executive, async (req, res) => {
    validateRequest(req);
    res.json(
      await repository.results(resourceId(req.params.campaignId, 'Campaign'), req.auth.userId),
    );
  });
  router.patch('/applications/:applicationId/result', auth, executive, async (req, res) => {
    validateRequest(req, true);
    res.json(
      await repository.decide(
        resourceId(req.params.applicationId, 'Application'),
        req.auth.userId,
        req.body,
        decisionInput,
      ),
    );
  });
  router.post('/campaigns/:campaignId/results/publish', auth, executive, async (req, res) => {
    validateRequest(req);
    res.json(
      await repository.publish(resourceId(req.params.campaignId, 'Campaign'), req.auth.userId),
    );
  });
  return router;
}
