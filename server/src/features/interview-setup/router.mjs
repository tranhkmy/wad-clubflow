import { Router } from 'express';
import { authenticate, requireRole } from '../../middleware/auth.mjs';
import { createSetupRepository } from './repository.mjs';
import { validateSetupRequest } from './validation.mjs';

export function createInterviewSetupRouter({ config, database, schemaName }) {
  const router = Router();
  const auth = authenticate(config);
  const executive = requireRole('executive');
  const applicant = requireRole('applicant');
  const setup = createSetupRepository(database, { schemaName });

  router.get('/:campaignId/interview-setup', auth, executive, async (req, res) => {
    validateSetupRequest(req);
    res.json({ setup: await setup.getSetup(req.params.campaignId, req.auth.userId) });
  });
  router.put('/:campaignId/interview-setup', auth, executive, async (req, res) => {
    validateSetupRequest(req, { write: true });
    res.json({ setup: await setup.saveSetup(req.params.campaignId, req.auth.userId, req.body) });
  });
  router.get('/:campaignId/interview-slots', auth, applicant, async (req, res) => {
    validateSetupRequest(req);
    res.json({ slots: await setup.getPublishedSlots(req.params.campaignId, req.auth.userId) });
  });
  return router;
}
