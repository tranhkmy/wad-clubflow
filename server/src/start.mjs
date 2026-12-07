import { once } from 'node:events';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createApp } from './app.mjs';
import { ConfigurationError, loadConfig } from './config/env.mjs';

export async function startServer(config = loadConfig()) {
  const app = createApp({ config });
  // Omitting host binds on all available interfaces, as required for marking.
  const server = app.listen(config.port);
  let closingDatabase;
  const closeDatabase = () => (closingDatabase ??= app.locals.database.close());
  server.once('close', () => {
    if (app.locals.ownsDatabase)
      void closeDatabase().catch(() => console.error('Database pool cleanup failed.'));
  });
  try {
    await once(server, 'listening');
    return server;
  } catch (error) {
    if (app.locals.ownsDatabase) await closeDatabase();
    throw error;
  }
}

async function main() {
  try {
    const server = await startServer();
    console.log('ClubFlow listening on port ' + server.address().port);
    let closing = false;
    const shutdown = () => {
      if (closing) return;
      closing = true;
      const deadline = setTimeout(() => {
        server.closeAllConnections();
        process.exitCode = 1;
      }, 5000);
      deadline.unref();
      server.close((error) => {
        clearTimeout(deadline);
        if (error) process.exitCode = 1;
      });
    };
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  } catch (error) {
    console.error(error instanceof ConfigurationError ? error.message : 'Server startup failed.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await main();
}
