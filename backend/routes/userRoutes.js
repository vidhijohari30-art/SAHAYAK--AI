import { Router } from 'express';
import { body } from 'express-validator';
import { getProfile, updateProfile } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.get('/profile', getProfile);
router.put(
  '/profile',
  [
    body('fullName').optional().isLength({ min: 2 }).withMessage('Name must be at least 2 characters.'),
    body('phoneNumber').optional().matches(/^[+\d\s()-]{7,18}$/).withMessage('Invalid phone number.')
  ],
  updateProfile
);

export default router;
