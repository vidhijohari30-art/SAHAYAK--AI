import { validationResult } from 'express-validator';
import Escalation from '../models/Escalation.js';
import AssistanceRequest from '../models/AssistanceRequest.js';

export const createEscalation = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const {
      requestIdCode = '',
      escalationReason,
      urgencyLevel = 'High',
      callbackPhone = '',
      preferredLanguage = 'English'
    } = req.body;

    let linkedRequest = null;
    if (requestIdCode) {
      linkedRequest = await AssistanceRequest.findOne({
        requestId: String(requestIdCode).trim().toUpperCase()
      });
    }

    const escalation = await Escalation.create({
      request: linkedRequest?._id || null,
      requestIdCode: linkedRequest?.requestId || String(requestIdCode).trim().toUpperCase(),
      userId: req.user?._id || null,
      escalationReason: String(escalationReason).trim(),
      urgencyLevel,
      escalationStatus: 'Open',
      callbackPhone: String(callbackPhone).trim(),
      preferredLanguage
    });

    return res.status(201).json({
      message:
        'Human escalation ticket logged for coordinator review. An administrator must review and assign this ticket.',
      escalation
    });
  } catch (err) {
    next(err);
  }
};

export const getMyEscalations = async (req, res, next) => {
  try {
    const escalations = await Escalation.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ escalations });
  } catch (err) {
    next(err);
  }
};
