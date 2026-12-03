import { Router } from 'express';
import { body } from 'express-validator';
import {
  createRequest,
  getMyRequests,
  getRequestById,
  getRequestHistory
} from '../controllers/requestController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';
import { ASSISTANCE_CATEGORIES, URGENCY_LEVELS } from '../models/AssistanceRequest.js';

const router = Router();

router.post(
  '/',
  optionalAuth,
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Full name is required.'),
    body('email').isEmail().withMessage('Valid email is required.'),
    body('phoneNumber').matches(/^[+\d\s()-]{7,18}$/).withMessage('Valid phone number is required.'),
    body('assistanceCategory')
      .isIn(ASSISTANCE_CATEGORIES)
      .withMessage('Invalid assistance category.'),
    body('problemDescription')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Problem description must be at least 10 characters.'),
    body('urgencyLevel').optional().isIn(URGENCY_LEVELS).withMessage('Invalid urgency level.'),
    body('location').custom((val) => {
      const city = typeof val === 'string' ? val : val?.city;
      if (!city || !String(city).trim()) {
        throw new Error('Location city is required.');
      }
      return true;
    })
  ],
  createRequest
);

router.get('/my-requests', protect, getMyRequests);
router.get('/:requestId', optionalAuth, getRequestById);
router.get('/:requestId/history', optionalAuth, getRequestHistory);

export default router;
