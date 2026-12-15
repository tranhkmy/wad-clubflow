import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createApplicationReviewController } from '../controllers/application-review-controller.mjs';

const skipOwnList = (req, _res, next) =>
  next(req.params.applicationId === 'mine' ? 'route' : undefined);

export function createApplicationReviewRouter(options) {
  const router = Router();
  const controller = createApplicationReviewController(options);
  const auth = authenticate(options.config);
  const executive = requireRole('executive');
  router.get('/campaigns/:campaignId/applications', auth, executive, controller.list);
  router.get('/applications/:applicationId', skipOwnList, auth, executive, controller.detail);
  router.patch('/applications/:applicationId/review', auth, executive, controller.review);
  router.get('/applications/:applicationId/cv', auth, controller.cv);
  return router;
}
