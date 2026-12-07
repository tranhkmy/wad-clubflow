import { Router } from 'express';
import { pipeline } from 'node:stream/promises';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { HttpError, validationError } from '../../shared/errors.mjs';
import { openPrivateCv } from './cv-file.mjs';
import { createReviewRepository } from './repository.mjs';

function validateRequest(req, { write = false } = {}) {
  if (Object.keys(req.query).length)
    throw validationError({ query: 'Do not send query parameters.' });
  if (!write && req.body !== undefined)
    throw validationError({ body: 'Do not send a request body.' });
}

function reviewChanges(body) {
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    Object.keys(body).length === 0 ||
    Object.keys(body).some((key) => !['status', 'reviewerNotes'].includes(key))
  ) {
    throw validationError({ body: 'Provide a screening status or reviewer note only.' });
  }
  const fields = {};
  if (Object.hasOwn(body, 'status') && !['shortlisted', 'rejected'].includes(body.status)) {
    fields.status = 'Status must be shortlisted or rejected.';
  }
  if (
    Object.hasOwn(body, 'reviewerNotes') &&
    (typeof body.reviewerNotes !== 'string' || body.reviewerNotes.includes('\0'))
  ) {
    fields.reviewerNotes = 'Provide reviewer notes as text.';
  }
  if (Object.keys(fields).length) throw validationError(fields);
  return { status: body.status, reviewerNotes: body.reviewerNotes };
}

const skipOwnList = (req, _res, next) =>
  next(req.params.applicationId === 'mine' ? 'route' : undefined);
const cvNotFound = () => new HttpError(404, 'NOT_FOUND', 'CV not found.');

function resourceId(id, notFound) {
  if (!id || id.includes('\0')) throw notFound();
  return id;
}

export function createApplicationReviewRouter({ config, database, schemaName }) {
  const router = Router();
  const auth = authenticate(config);
  const executive = requireRole('executive');
  const applications = createReviewRepository(database, { schemaName });
  const campaignNotFound = () => new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
  const applicationNotFound = () => new HttpError(404, 'NOT_FOUND', 'Application not found.');

  router.get('/campaigns/:campaignId/applications', auth, executive, async (req, res) => {
    validateRequest(req);
    res.json({
      applications: await applications.list(
        resourceId(req.params.campaignId, campaignNotFound),
        req.auth.userId,
      ),
    });
  });
  router.get('/applications/:applicationId', skipOwnList, auth, executive, async (req, res) => {
    validateRequest(req);
    res.json({
      application: await applications.detail(
        resourceId(req.params.applicationId, applicationNotFound),
        req.auth.userId,
      ),
    });
  });
  router.patch('/applications/:applicationId/review', auth, executive, async (req, res) => {
    validateRequest(req, { write: true });
    const id = resourceId(req.params.applicationId, applicationNotFound);
    res.json({
      application: await applications.review(id, req.auth.userId, reviewChanges(req.body)),
    });
  });
  router.get('/applications/:applicationId/cv', auth, async (req, res) => {
    validateRequest(req);
    const cv = await applications.authorizedCv(
      resourceId(req.params.applicationId, cvNotFound),
      req.auth,
    );
    if (!cv) throw cvNotFound();
    const file = await openPrivateCv(config.uploadDir, cv.storage_key);
    if (!file) throw cvNotFound();
    const filename = cv.file_name.replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 180);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${filename || 'CV.pdf'}"`,
      'Content-Length': String(file.size),
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
    });
    await pipeline(file.handle.createReadStream(), res);
  });
  return router;
}
