import { Router } from 'express';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { HttpError, validationError } from '../../shared/errors.mjs';
import { createScheduleRepository } from './repository.mjs';

export function createSchedulingRouter({ config, database, schemaName }) {
  const router = Router();
  const execute = createScheduleRepository(database, { schemaName });
  const auth = authenticate(config);
  const executive = requireRole('executive');
  const handler =
    (action, write = false) =>
    async (req, res) => {
      if (!req.params.campaignId || req.params.campaignId.includes('\0'))
        throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
      if (Object.keys(req.query).length)
        throw validationError({ query: 'Do not send query parameters.' });
      if (!write && req.body !== undefined)
        throw validationError({ body: 'Do not send a request body.' });
      res.json(await execute(req.params.campaignId, req.auth.userId, action, req.body));
    };
  router.get('/:campaignId/schedule', auth, executive, handler('read'));
  router.post('/:campaignId/schedule/generate', auth, executive, handler('generate'));
  router.post('/:campaignId/schedule/validate', auth, executive, handler('validate', true));
  router.put('/:campaignId/schedule', auth, executive, handler('save', true));
  router.post('/:campaignId/schedule/confirm', auth, executive, handler('confirm'));
  return router;
}
