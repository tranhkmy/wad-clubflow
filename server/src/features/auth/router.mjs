import { Router } from 'express';
import { randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { createAuthRepository } from './repository.mjs';
import { hashPassword, verifyPassword } from '../../shared/passwords.mjs';
import { validateLogin } from '../../shared/validation.mjs';
import { HttpError } from '../../shared/errors.mjs';

// Non-account random hash: unknown accounts still perform password verification.
const dummyHash = hashPassword(randomBytes(32).toString('hex'));

export function createAuthRouter({ config, database, schemaName = 'clubflow' }) {
  const router = Router();
  const repository = createAuthRepository(database, { schemaName });
  router.post('/login', async (req, res) => {
    const { email, password } = validateLogin(req.body, req.query);
    const user = await repository.findUserByEmail(email);
    const matches = await verifyPassword(password, user?.password_hash ?? (await dummyHash));
    if (!user || !matches)
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email or password is incorrect.');
    const token = jwt.sign({ role: user.role }, config.jwtSecret, {
      algorithm: 'HS256',
      subject: user.id,
      expiresIn: 3600,
    });
    res.set('Cache-Control', 'no-store');
    res.json({
      token,
      user: { id: user.id, name: user.name, role: user.role, email: user.email },
    });
  });
  return router;
}
