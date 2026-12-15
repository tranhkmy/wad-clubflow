import { Router } from 'express';
import { createAuthController } from '../controllers/auth-controller.mjs';

export function createAuthRouter(options) {
  const router = Router();
  const controller = createAuthController(options);
  router.post('/login', controller.login);
  return router;
}
