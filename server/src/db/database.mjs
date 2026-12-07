import pg from 'pg';

// The caller supplies the already-validated DATABASE_URL configuration.
// No alternate database locator or process.env reads belong in this module.
export function createDatabase(config, { max = 4 } = {}) {
  if (!config?.databaseUrl) throw new TypeError('Database configuration is required.');
  if (!Number.isInteger(max) || max < 1 || max > 10) {
    throw new TypeError('Pool size must be an integer between 1 and 10.');
  }

  const pool = new pg.Pool({
    connectionString: config.databaseUrl,
    max,
    connectionTimeoutMillis: 3000,
    idleTimeoutMillis: 1000,
    statement_timeout: 10000,
  });
  // Never print connection objects, query arguments or connection error details.
  pool.on('error', () => console.error('An idle database connection was lost.'));

  async function transaction(work) {
    const client = await pool.connect();
    let discard;
    try {
      await client.query('BEGIN');
      const result = await work(
        Object.freeze({
          query: (text, values) => client.query(text, values),
        }),
      );
      await client.query('COMMIT');
      return result;
    } catch (error) {
      try {
        await client.query('ROLLBACK');
      } catch (rollbackError) {
        discard = rollbackError;
      }
      throw error;
    } finally {
      client.release(discard);
    }
  }

  return Object.freeze({
    query: (text, values) => pool.query(text, values),
    transaction,
    close: () => pool.end(),
  });
}
