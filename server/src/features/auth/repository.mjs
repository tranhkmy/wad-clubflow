import { schemaIdentifier } from '../../db/namespace.mjs';

export function createAuthRepository(database, { schemaName = 'clubflow' } = {}) {
  const users = schemaIdentifier(schemaName) + '.users';
  return Object.freeze({
    async findUserByEmail(email) {
      // Only the allowlisted namespace is part of the SQL text; caller data is bound.
      const result = await database.query(
        'SELECT id,name,role,email,password_hash FROM ' + users + ' WHERE email=$1 LIMIT 1',
        [email],
      );
      return result.rows[0] ?? null;
    },
  });
}
