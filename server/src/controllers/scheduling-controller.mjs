import { HttpError, validationError } from '../shared/errors.mjs';
import { createScheduleRepository } from '../repositories/scheduling-repository.mjs';

export function createSchedulingController({ database, schemaName }) {
  const execute = createScheduleRepository(database, { schemaName });
  const handler =
    (action, write = false) =>
    async (req, res) => {
      if (!req.params.campaignId || req.params.campaignId.includes('\0'))
        throw new HttpError(404, 'NOT_FOUND', 'Campaign not found.');
      if (Object.keys(req.query).length)
        throw validationError({ query: 'Do not send query parameters.' });
      if (!write && req.body !== undefined)
        throw validationError({ body: 'Do not send a request body.' });
      res.json(await execute(req.params.campaignId, req.auth.userId, action, req.body));
    };
  return {
    read: handler('read'),
    generate: handler('generate'),
    validate: handler('validate', true),
    save: handler('save', true),
    confirm: handler('confirm'),
  };
}
