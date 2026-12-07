import jwt from 'jsonwebtoken';
import { HttpError } from '../shared/errors.mjs';

const roles = new Set(['executive', 'applicant', 'interviewer']);
const unauthorized = () => new HttpError(401, 'UNAUTHORIZED', 'Sign in to continue.');

export function authenticate(config) {
  if (typeof config?.jwtSecret !== 'string' || !config.jwtSecret.trim()) {
    throw new TypeError('JWT_SECRET is required.');
  }
  return (req, _res, next) => {
    try {
      const token = /^Bearer ([a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+)$/i.exec(
        req.get('Authorization') ?? '',
      );
      if (!token) throw unauthorized();
      const claims = jwt.verify(token[1], config.jwtSecret, {
        algorithms: ['HS256'],
        maxAge: '24h',
      });
      const now = Math.floor(Date.now() / 1000);
      if (
        !claims ||
        typeof claims !== 'object' ||
        Array.isArray(claims) ||
        typeof claims.sub !== 'string' ||
        !claims.sub.trim() ||
        !roles.has(claims.role) ||
        !Number.isInteger(claims.iat) ||
        !Number.isInteger(claims.exp) ||
        claims.iat > now ||
        claims.exp <= claims.iat ||
        claims.exp - claims.iat > 86400
      ) {
        throw unauthorized();
      }
      req.auth = Object.freeze({ userId: claims.sub, role: claims.role });
    } catch {
      return next(unauthorized());
    }
    // Route parameters are available here; authenticate before refusing an invalid
    // ID so missing/invalid bearer tokens still receive the standard 401.
    const invalid = Object.entries(req.params ?? {}).find(
      ([, value]) => typeof value === 'string' && value.includes('\0'),
    );
    if (invalid) {
      const resource =
        { campaignId: 'Campaign', applicationId: 'Application', interviewId: 'Interview' }[
          invalid[0]
        ] ?? 'Resource';
      return next(new HttpError(404, 'NOT_FOUND', resource + ' not found.'));
    }
    next();
  };
}

export function requireRole(...allowed) {
  if (!allowed.length || allowed.some((role) => !roles.has(role))) {
    throw new TypeError('Specify valid allowed roles.');
  }
  return (req, _res, next) => {
    if (!req.auth) return next(unauthorized());
    if (!allowed.includes(req.auth.role))
      return next(new HttpError(403, 'FORBIDDEN', 'This action is not available for your role.'));
    return next();
  };
}

export function assertOwner(principal, ownerId, notFoundMessage = 'Resource not found.') {
  if (!principal?.userId) throw unauthorized();
  if (principal.userId !== ownerId) throw new HttpError(404, 'NOT_FOUND', notFoundMessage);
}
