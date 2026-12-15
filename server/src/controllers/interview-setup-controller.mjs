import { createSetupRepository } from '../repositories/interview-setup-repository.mjs';
import { validateSetupRequest } from '../validators/interview-setup.mjs';

export function createInterviewSetupController({ database, schemaName }) {
  const setup = createSetupRepository(database, { schemaName });
  return {
    read: async (req, res) => {
      validateSetupRequest(req);
      res.json({ setup: await setup.getSetup(req.params.campaignId, req.auth.userId) });
    },
    save: async (req, res) => {
      validateSetupRequest(req, { write: true });
      res.json({ setup: await setup.saveSetup(req.params.campaignId, req.auth.userId, req.body) });
    },
    slots: async (req, res) => {
      validateSetupRequest(req);
      res.json({ slots: await setup.getPublishedSlots(req.params.campaignId, req.auth.userId) });
    },
  };
}
