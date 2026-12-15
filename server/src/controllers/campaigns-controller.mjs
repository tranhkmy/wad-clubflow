import { createCampaignRepository } from '../repositories/campaigns-repository.mjs';
import { parameterless, validateDraft } from '../validators/campaigns.mjs';

export function createCampaignController({ config, database, schemaName }) {
  const repository = createCampaignRepository(database, { config, schemaName });
  return {
    current: async (req, res) => {
      parameterless(req);
      res
        .set('Cache-Control', 'no-store')
        .json(await repository.readCurrent(req.auth?.role === 'executive'));
    },
    save: async (req, res) => {
      const input = validateDraft(req.body, req.query);
      const result = await repository.save(input);
      res
        .status(result.created ? 201 : 200)
        .set('Cache-Control', 'no-store')
        .json(result.value);
    },
    read: async (req, res) => {
      parameterless(req);
      res.set('Cache-Control', 'no-store').json(await repository.read(req.params.campaignId));
    },
    publish: async (req, res) => {
      parameterless(req);
      res.set('Cache-Control', 'no-store').json(await repository.publish(req.params.campaignId));
    },
  };
}
