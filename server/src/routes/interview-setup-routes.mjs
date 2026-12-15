import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createInterviewSetupController } from '../controllers/interview-setup-controller.mjs';

export function createInterviewSetupRouter(options) {
  const router = Router();
  const controller = createInterviewSetupController(options);
  const auth = authenticate(options.config);
  const executive = requireRole('executive');
  const applicant = requireRole('applicant');
  router.get('/:campaignId/interview-setup', auth, executive, controller.read);
  router.put('/:campaignId/interview-setup', auth, executive, controller.save);
  router.get('/:campaignId/interview-slots', auth, applicant, controller.slots);
  return router;
}
