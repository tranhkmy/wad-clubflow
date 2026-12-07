import express from 'express';
import { rejectNulJson } from './shared/validation.mjs';
import { createApplicationRouter } from './features/applications/router.mjs';
import { createCampaignRouter } from './features/campaigns/router.mjs';
import { errorHandler, notFound } from './shared/errors.mjs';
import { createDatabase } from './db/database.mjs';
import { createAuthRouter } from './features/auth/router.mjs';
import { createInterviewSetupRouter } from './features/interview-setup/router.mjs';
import { createApplicationReviewRouter } from './features/application-review/router.mjs';
import { createSchedulingRouter } from './features/scheduling/router.mjs';
import { createInterviewResultsRouter } from './features/interview-results/router.mjs';

// The listener uses the production namespace and never supplies configureRoutes.
// Harnesses may inject their own DB/namespace/routes without a second auth system.
export function createApp({ config, database, schemaName = 'clubflow', configureRoutes } = {}) {
  if (!config) throw new TypeError('App configuration is required.');
  const app = express();
  app.disable('x-powered-by');
  app.locals.config = config;
  app.locals.database = database ?? createDatabase(config);
  app.locals.ownsDatabase = !database;
  app.use(express.json({ limit: '100kb', strict: true }));
  app.use(rejectNulJson);
  app.use('/api/auth', createAuthRouter({ config, database: app.locals.database, schemaName }));
  app.use(
    '/api/campaigns',
    createInterviewSetupRouter({ config, database: app.locals.database, schemaName }),
  );
  app.use(
    '/api/campaigns',
    createSchedulingRouter({ config, database: app.locals.database, schemaName }),
  );
  app.use('/api', createApplicationRouter({ config, database: app.locals.database, schemaName }));
  app.use(
    '/api',
    createApplicationReviewRouter({ config, database: app.locals.database, schemaName }),
  );
  app.use(
    '/api',
    createInterviewResultsRouter({ config, database: app.locals.database, schemaName }),
  );

  app.use(
    '/api/campaigns',
    createCampaignRouter({ config, database: app.locals.database, schemaName }),
  );

  if (configureRoutes) configureRoutes(app);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
