import { Router } from 'express';
import { body } from 'express-validator';
import { register, login, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Please enter a valid email address.'),
    body('phoneNumber')
      .matches(/^[+\d\s()-]{7,18}$/)
      .withMessage('Please enter a valid phone number.'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long.'),
    body('confirmPassword').custom((val, { req }) => {
      if (val !== req.body.password) {
        throw new Error('Passwords do not match.');
      }
      return true;
    }),
    body().custom((val) => {
      const fullName = val.fullName || val.name || '';
      if (String(fullName).trim().length < 2) {
        throw new Error('Full name must be at least 2 characters.');
      }
      return true;
    })
  ],
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please enter a valid email address.'),
    body('password').notEmpty().withMessage('Password is required.')
  ],
  login
);

router.get('/me', protect, getMe);

export default router;
