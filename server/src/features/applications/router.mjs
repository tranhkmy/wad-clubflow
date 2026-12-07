import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir, open, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { HttpError, validationError } from '../../shared/errors.mjs';
import { createApplicationRepository } from './repository.mjs';
import { parseSubmission } from './multipart.mjs';
export function createApplicationRouter({ config, database, schemaName }) {
  const router = Router(),
    repo = createApplicationRepository(database, { schemaName });
  const auth = authenticate(config),
    applicant = requireRole('applicant');
  const parameterless = (req) => {
    if (Object.keys(req.query).length)
      throw validationError({ query: 'Do not send query parameters.' });
    if (req.body !== undefined) throw validationError({ body: 'Do not send a request body.' });
  };
  router.get('/notifications/mine', auth, applicant, async (req, res) => {
    parameterless(req);
    res
      .set('Cache-Control', 'no-store')
      .json({ notifications: await repo.notifications(req.auth.userId) });
  });
  router.get('/applications/mine', auth, applicant, async (req, res) => {
    parameterless(req);
    res.set('Cache-Control', 'no-store').json({ applications: await repo.own(req.auth.userId) });
  });
  router.get('/applications/mine/:applicationId', auth, applicant, async (req, res) => {
    parameterless(req);
    const [application] = await repo.own(req.auth.userId, req.params.applicationId);
    if (!application) throw new HttpError(404, 'NOT_FOUND', 'Application not found.');
    res.set('Cache-Control', 'no-store').json({ application });
  });
  router.post('/campaigns/:campaignId/applications', auth, applicant, async (req, res) => {
    // D3: lifecycle checks precede parsing/duplicate checks, then recheck under the write lock.
    await repo.check(req.params.campaignId, req.auth.userId);
    if (Object.keys(req.query).length)
      throw validationError({ query: 'Do not send query parameters.' });
    const input = await parseSubmission(req);
    const key = 'clubflow/cv/' + randomUUID() + '.pdf';
    const file = path.join(config.uploadDir, ...key.split('/'));
    let written = false,
      committed = false;
    try {
      const application = await repo.submit(
        req.params.campaignId,
        req.auth.userId,
        input,
        async () => {
          if (req.aborted || res.destroyed)
            throw validationError({ body: 'The upload was interrupted.' });
          // Only generated components; reject pre-existing symlink directories.
          let dir = config.uploadDir;
          for (const name of ['clubflow', 'cv']) {
            dir = path.join(dir, name);
            await mkdir(dir, { recursive: true });
            const st = await lstat(dir);
            if (!st.isDirectory() || st.isSymbolicLink())
              throw new Error('Unsafe CV storage directory');
          }
          const handle = await open(file, 'wx', 0o600);
          written = true;
          try {
            await handle.writeFile(input.file.bytes);
          } finally {
            await handle.close();
          }
          if (req.aborted || res.destroyed)
            throw validationError({ body: 'The upload was interrupted.' });
          return key;
        },
      );
      committed = true;
      res.status(201).set('Cache-Control', 'no-store').json({ application, created: true });
    } finally {
      if (written && !committed) await rm(file, { force: true });
    }
  });
  return router;
}
