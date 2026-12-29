import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createCampaignController } from '../controllers/campaigns-controller.mjs';

export function createCampaignRouter(options) {
  const router = Router();
  const controller = createCampaignController(options);
  const auth = authenticate(options.config);
  const executive = requireRole('executive');
  router.get(
    '/current',
    (req, res, next) => {
      if (req.get('Authorization') !== undefined) return auth(req, res, next);
      next();
    },
    controller.current,
  );
  router.post('/', auth, executive, controller.create);
  router.post('/:campaignId/cancel', auth, executive, controller.cancel);
  router.post('/:campaignId/close', auth, executive, controller.close);
  router.get('/', auth, executive, controller.history);
  router.post('/:campaignId/archive', auth, executive, controller.archive);
  router.put('/current', auth, executive, controller.save);
  router.get('/:campaignId', auth, executive, controller.read);
  router.post('/:campaignId/publish', auth, executive, controller.publish);
  return router;
}
