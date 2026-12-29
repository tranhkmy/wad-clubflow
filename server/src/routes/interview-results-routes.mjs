import { Router } from 'express';
import { authenticate, requireRole } from '../middleware/auth.mjs';
import { createInterviewResultsController } from '../controllers/interview-results-controller.mjs';

export function createInterviewResultsRouter(options) {
  const router = Router();
  const controller = createInterviewResultsController(options);
  const auth = authenticate(options.config);
  const executive = requireRole('executive');
  const interviewer = requireRole('interviewer');
  router.get('/interviews/mine', auth, interviewer, controller.assigned);
  router.get('/interviews/history', auth, interviewer, controller.history);
  router.get('/interviews/history/:campaignId', auth, interviewer, controller.previous);
  router.get('/interviews/:interviewId', auth, interviewer, controller.interview);
  router.put('/interviews/:interviewId/assessment', auth, interviewer, controller.assess);
  router.get('/campaigns/:campaignId/results', auth, executive, controller.results);
  router.patch('/applications/:applicationId/result', auth, executive, controller.decide);
  router.post('/campaigns/:campaignId/results/publish', auth, executive, controller.publish);
  return router;
}
