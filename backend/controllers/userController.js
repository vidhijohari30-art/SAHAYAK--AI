import { validationResult } from 'express-validator';
import User from '../models/User.js';

export const getProfile = async (req, res) => {
  return res.json({ user: req.user });
};

export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const updates = {};
    if (req.body.fullName) updates.fullName = String(req.body.fullName).trim();
    if (req.body.phoneNumber) updates.phoneNumber = String(req.body.phoneNumber).trim();
    if (req.body.preferredLanguage) updates.preferredLanguage = String(req.body.preferredLanguage).trim();

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    return res.json({ message: 'Profile updated.', user });
  } catch (err) {
    next(err);
  }
};
