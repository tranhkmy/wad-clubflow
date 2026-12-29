import { createCampaignRepository } from '../repositories/campaigns-repository.mjs';
import { parameterless, validateDraft } from '../validators/campaigns.mjs';

export function createCampaignController({ config, database, schemaName }) {
  const repository = createCampaignRepository(database, { config, schemaName });
  return {
    history: async (req, res) => {
      parameterless(req);
      res
        .set('Cache-Control', 'no-store')
        .json({ campaigns: await repository.history(req.auth.userId) });
    },
    cancel: async (req, res) => {
      parameterless(req);
      const result = await repository.archive(req.params.campaignId, req.auth.userId, {
        cancel: true,
        startNext: false,
      });
      res.set('Cache-Control', 'no-store').json(result);
    },
    close: async (req, res) => {
      parameterless(req);
      const result = await repository.archive(req.params.campaignId, req.auth.userId, {
        startNext: false,
      });
      res.set('Cache-Control', 'no-store').json(result);
    },
    create: async (req, res) => {
      parameterless(req);
      const draft = await repository.create(req.auth.userId);
      res.status(201).set('Cache-Control', 'no-store').json(draft);
    },
    archive: async (req, res) => {
      parameterless(req);
      const next = await repository.archive(req.params.campaignId, req.auth.userId);
      res.status(201).set('Cache-Control', 'no-store').json(next);
    },
    current: async (req, res) => {
      parameterless(req);
      res
        .set('Cache-Control', 'no-store')
        .json(await repository.readCurrent(req.auth?.role === 'executive'));
    },
    save: async (req, res) => {
      const input = validateDraft(req.body, req.query);
      const result = await repository.save(input, req.get('X-Campaign-Id'));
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
