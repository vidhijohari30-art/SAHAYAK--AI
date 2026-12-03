import { validationResult } from 'express-validator';
import AssistanceRequest, { REQUEST_STATUSES } from '../models/AssistanceRequest.js';
import RequestHistory from '../models/RequestHistory.js';
import Escalation from '../models/Escalation.js';
import { generateRequestId, generateTrackingToken } from '../utils/generateRequestId.js';
import { evaluateSafetyUrgency, mergeUrgency } from '../services/urgencyService.js';
import { recommendOrganizations } from '../services/recommendationService.js';

export const createRequest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const {
      name,
      email,
      phoneNumber,
      assistanceCategory,
      problemDescription,
      location,
      preferredLanguage = 'English',
      urgencyLevel = 'Medium'
    } = req.body;

    const city = typeof location === 'string' ? location.trim() : String(location?.city || '').trim();
    const state = typeof location === 'object' ? String(location?.state || '').trim() : '';
    const addressText = typeof location === 'object' ? String(location?.addressText || '').trim() : '';
    const coords = typeof location === 'object' ? location?.coordinates || {} : {};

    const safety = evaluateSafetyUrgency({
      text: problemDescription,
      category: assistanceCategory
    });
    const finalUrgency = mergeUrgency(safety.ruleUrgency, urgencyLevel);

    const recommendedOrgs = await recommendOrganizations({
      categories: [assistanceCategory],
      city,
      state,
      lat: coords.lat ?? null,
      lng: coords.lng ?? null,
      limit: 4
    });

    let requestId = generateRequestId();
    while (await AssistanceRequest.exists({ requestId })) {
      requestId = generateRequestId();
    }
    const trackingToken = generateTrackingToken();

    const doc = await AssistanceRequest.create({
      requestId,
      trackingToken,
      userId: req.user?._id || null,
      name: String(name).trim(),
      contactInfo: {
        email: String(email).trim().toLowerCase(),
        phoneNumber: String(phoneNumber).trim()
      },
      assistanceCategory,
      problemDescription: String(problemDescription).trim(),
      location: {
        city,
        state,
        addressText,
        coordinates: {
          lat: Number.isFinite(Number(coords.lat)) ? Number(coords.lat) : null,
          lng: Number.isFinite(Number(coords.lng)) ? Number(coords.lng) : null
        }
      },
      preferredLanguage,
      urgencyLevel: finalUrgency,
      status: 'Submitted',
      recommendedOrganizations: recommendedOrgs.map((o) => o._id)
    });

    await RequestHistory.create({
      request: doc._id,
      requestIdCode: doc.requestId,
      previousStatus: null,
      newStatus: 'Submitted',
      updatedBy: req.user?._id || null,
      updatedByRole: req.user ? 'user' : 'system',
      updateMessage: 'Assistance request submitted and queued for triage.'
    });

    let escalation = null;
    if (finalUrgency === 'Emergency' || safety.isImmediateEmergency) {
      escalation = await Escalation.create({
        request: doc._id,
        requestIdCode: doc.requestId,
        userId: req.user?._id || null,
        escalationReason: `Emergency urgency request in ${assistanceCategory}`,
        urgencyLevel: 'Emergency',
        escalationStatus: 'Open',
        callbackPhone: String(phoneNumber).trim(),
        preferredLanguage
      });
    }

    return res.status(201).json({
      message: 'Assistance request submitted successfully.',
      request: {
        id: doc._id,
        requestId: doc.requestId,
        trackingToken,
        name: doc.name,
        assistanceCategory: doc.assistanceCategory,
        urgencyLevel: doc.urgencyLevel,
        status: doc.status,
        location: doc.location,
        preferredLanguage: doc.preferredLanguage,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt
      },
      recommendedOrganizations: recommendedOrgs,
      emergencyGuidance: finalUrgency === 'Emergency' ? safety.emergencyGuidance : [],
      emergencyContacts: finalUrgency === 'Emergency' ? safety.emergencyContacts : null,
      escalationId: escalation?._id || null
    });
  } catch (err) {
    next(err);
  }
};

export const getMyRequests = async (req, res, next) => {
  try {
    const requests = await AssistanceRequest.find({ userId: req.user._id })
      .populate('assignedOrganization', 'name city state contactNumber verificationStatus')
      .populate('recommendedOrganizations', 'name city state assistanceCategories verificationStatus')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ requests });
  } catch (err) {
    next(err);
  }
};

function canViewPrivateDetails(req, doc) {
  if (req.user?.role === 'admin') return true;
  if (req.user && doc.userId && doc.userId.toString() === req.user._id.toString()) return true;
  const tokenParam = req.query.token || req.headers['x-tracking-token'];
  if (tokenParam && doc.trackingToken && tokenParam === doc.trackingToken) return true;
  return false;
}

export const getRequestById = async (req, res, next) => {
  try {
    const code = String(req.params.requestId || '').trim().toUpperCase();
    const doc = await AssistanceRequest.findOne({ requestId: code })
      .select('+trackingToken')
      .populate('assignedOrganization', 'name city state contactNumber verificationStatus')
      .populate('recommendedOrganizations', 'name city state assistanceCategories verificationStatus')
      .lean();

    if (!doc) {
      return res.status(404).json({ message: `No assistance request found for ID ${code}.` });
    }

    const authorized = canViewPrivateDetails(req, doc);

    const safePayload = {
      requestId: doc.requestId,
      assistanceCategory: doc.assistanceCategory,
      urgencyLevel: doc.urgencyLevel,
      status: doc.status,
      preferredLanguage: doc.preferredLanguage,
      location: {
        city: doc.location?.city || '',
        state: doc.location?.state || ''
      },
      assignedOrganization: doc.assignedOrganization || null,
      recommendedOrganizations: doc.recommendedOrganizations || [],
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      statusSteps: REQUEST_STATUSES,
      isRestrictedView: !authorized
    };

    if (authorized) {
      safePayload.name = doc.name;
      safePayload.contactInfo = doc.contactInfo;
      safePayload.problemDescription = doc.problemDescription;
      safePayload.location.addressText = doc.location?.addressText || '';
    }

    return res.json({ request: safePayload });
  } catch (err) {
    next(err);
  }
};

export const getRequestHistory = async (req, res, next) => {
  try {
    const code = String(req.params.requestId || '').trim().toUpperCase();
    const doc = await AssistanceRequest.findOne({ requestId: code }).select('+trackingToken').lean();

    if (!doc) {
      return res.status(404).json({ message: `No assistance request found for ID ${code}.` });
    }

    const history = await RequestHistory.find({ request: doc._id })
      .select('previousStatus newStatus updatedByRole updateMessage timestamp')
      .sort({ timestamp: 1 })
      .lean();

    return res.json({ requestId: doc.requestId, history });
  } catch (err) {
    next(err);
  }
};
