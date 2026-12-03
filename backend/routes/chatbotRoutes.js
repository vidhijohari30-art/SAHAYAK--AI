import { Router } from 'express';
import { body } from 'express-validator';
import { handleChatMessage } from '../controllers/chatbotController.js';
import { optionalAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.post(
  '/message',
  optionalAuth,
  [
    body('message')
      .isString()
      .trim()
      .isLength({ min: 2, max: 2000 })
      .withMessage('Please enter a message between 2 and 2000 characters.')
  ],
  handleChatMessage
);

export default router;
