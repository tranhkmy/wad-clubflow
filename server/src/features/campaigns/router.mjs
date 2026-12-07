import { Router } from 'express';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { createCampaignRepository } from './repository.mjs';
import { parameterless, validateDraft } from './validation.mjs';

export function createCampaignRouter({ config, database, schemaName }) {
  const router = Router();
  const repository = createCampaignRepository(database, { config, schemaName });
  const auth = authenticate(config);
  const executive = requireRole('executive');
  router.get(
    '/current',
    (req, res, next) => {
      if (req.get('Authorization') !== undefined) return auth(req, res, next);
      next();
    },
    async (req, res) => {
      parameterless(req);
      res
        .set('Cache-Control', 'no-store')
        .json(await repository.readCurrent(req.auth?.role === 'executive'));
    },
  );
  router.put('/current', auth, executive, async (req, res) => {
    const input = validateDraft(req.body, req.query);
    const result = await repository.save(input);
    res
      .status(result.created ? 201 : 200)
      .set('Cache-Control', 'no-store')
      .json(result.value);
  });
  router.get('/:campaignId', auth, executive, async (req, res) => {
    parameterless(req);
    res.set('Cache-Control', 'no-store').json(await repository.read(req.params.campaignId));
  });
  router.post('/:campaignId/publish', auth, executive, async (req, res) => {
    parameterless(req);
    res.set('Cache-Control', 'no-store').json(await repository.publish(req.params.campaignId));
  });
  return router;
}
