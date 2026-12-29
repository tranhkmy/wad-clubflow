import { HttpError, validationError } from '../shared/errors.mjs';
import { createInterviewResultsRepository } from '../repositories/interview-results-repository.mjs';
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

export function createInterviewResultsController({ database, schemaName }) {
  const repository = createInterviewResultsRepository(database, { schemaName });
  return {
    history: async (req, res) => {
      validateRequest(req);
      res
        .set('Cache-Control', 'no-store')
        .json({ campaigns: await repository.history(req.auth.userId) });
    },
    previous: async (req, res) => {
      validateRequest(req);
      const id = resourceId(req.params.campaignId, 'Campaign');
      const interviews = await repository.assigned(req.auth.userId, null, id);
      if (!interviews.length) throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
      res.set('Cache-Control', 'no-store').json({ interviews });
    },
    assigned: async (req, res) => {
      validateRequest(req);
      res
        .set('Cache-Control', 'no-store')
        .json({ interviews: await repository.assigned(req.auth.userId) });
    },
    interview: async (req, res) => {
      validateRequest(req);
      const id = resourceId(req.params.interviewId, 'Interview');
      const [interview] = await repository.assigned(req.auth.userId, id);
      if (!interview) throw new HttpError(404, 'NOT_FOUND', 'Interview not found.');
      res.set('Cache-Control', 'no-store').json({ interview });
    },
    assess: async (req, res) => {
      validateRequest(req, true);
      const id = resourceId(req.params.interviewId, 'Interview');
      const { status, assessment } = await repository.assess(
        id,
        req.auth.userId,
        req.body,
        assessmentInput,
      );
      res.status(status).json({ assessment });
    },
    results: async (req, res) => {
      validateRequest(req);
      res.json(
        await repository.results(resourceId(req.params.campaignId, 'Campaign'), req.auth.userId),
      );
    },
    decide: async (req, res) => {
      validateRequest(req, true);
      res.json(
        await repository.decide(
          resourceId(req.params.applicationId, 'Application'),
          req.auth.userId,
          req.body,
          decisionInput,
        ),
      );
    },
    publish: async (req, res) => {
      validateRequest(req);
      res.json(
        await repository.publish(resourceId(req.params.campaignId, 'Campaign'), req.auth.userId),
      );
    },
  };
}
