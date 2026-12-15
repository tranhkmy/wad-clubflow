import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createSchedulingController } from '../controllers/scheduling-controller.mjs';

export function createSchedulingRouter(options) {
  const router = Router();
  const controller = createSchedulingController(options);
  const auth = authenticate(options.config);
  const executive = requireRole('executive');
  router.get('/:campaignId/schedule', auth, executive, controller.read);
  router.post('/:campaignId/schedule/generate', auth, executive, controller.generate);
  router.post('/:campaignId/schedule/validate', auth, executive, controller.validate);
  router.put('/:campaignId/schedule', auth, executive, controller.save);
  router.post('/:campaignId/schedule/confirm', auth, executive, controller.confirm);
  return router;
}
