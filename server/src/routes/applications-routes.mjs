import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createApplicationController } from '../controllers/applications-controller.mjs';

export function createApplicationRouter(options) {
  const router = Router();
  const controller = createApplicationController(options);
  const auth = authenticate(options.config);
  const applicant = requireRole('applicant');
  router.get('/notifications/mine', auth, applicant, controller.notifications);
  router.get('/applications/mine', auth, applicant, controller.ownList);
  router.get('/applications/mine/:applicationId', auth, applicant, controller.ownDetail);
  router.post('/campaigns/:campaignId/applications', auth, applicant, controller.submit);
  return router;
}
