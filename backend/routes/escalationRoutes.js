import { Router } from 'express';
import { body } from 'express-validator';
import { createEscalation, getMyEscalations } from '../controllers/escalationController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post(
  '/',
  optionalAuth,
  [
    body('escalationReason')
      .trim()
      .isLength({ min: 5 })
      .withMessage('Please provide an escalation reason (at least 5 characters).'),
    body('urgencyLevel')
      .optional()
      .isIn(['Emergency', 'High', 'Medium', 'Low'])
      .withMessage('Invalid urgency level.')
  ],
  createEscalation
);

router.get('/my-escalations', protect, getMyEscalations);

export default router;
