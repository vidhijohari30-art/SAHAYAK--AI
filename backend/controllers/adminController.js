import { validationResult } from 'express-validator';
import AssistanceRequest, { REQUEST_STATUSES } from '../models/AssistanceRequest.js';
import Organization from '../models/Organization.js';
import Escalation from '../models/Escalation.js';
import RequestHistory from '../models/RequestHistory.js';

export const getAdminDashboard = async (_req, res, next) => {
  try {
    const [
      totalRequests,
      emergencyRequests,
      highPriorityRequests,
      resolvedRequests,
      openEscalations,
      totalOrganizations,
      verifiedOrganizations,
      requestsByCategory
    ] = await Promise.all([
      AssistanceRequest.countDocuments(),
      AssistanceRequest.countDocuments({ urgencyLevel: 'Emergency' }),
      AssistanceRequest.countDocuments({ urgencyLevel: { $in: ['Emergency', 'High'] } }),
      AssistanceRequest.countDocuments({ status: 'Resolved' }),
      Escalation.countDocuments({ escalationStatus: { $in: ['Open', 'Under Review'] } }),
      Organization.countDocuments(),
      Organization.countDocuments({ verificationStatus: 'Verified' }),
      AssistanceRequest.aggregate([
        { $group: { _id: '$assistanceCategory', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ])
    ]);

    return res.json({
      stats: {
        totalRequests,
        emergencyRequests,
        highPriorityRequests,
        resolvedRequests,
        openEscalations,
        totalOrganizations,
        verifiedOrganizations,
        requestsByCategory
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getAllRequests = async (req, res, next) => {
  try {
    const { category, urgency, status, search } = req.query;
    const filter = {};

    if (category && category !== 'All') filter.assistanceCategory = category;
    if (urgency && urgency !== 'All') filter.urgencyLevel = urgency;
    if (status && status !== 'All') filter.status = status;
    if (search && String(search).trim()) {
      const rx = new RegExp(String(search).trim(), 'i');
      filter.$or = [{ requestId: rx }, { name: rx }, { 'location.city': rx }, { problemDescription: rx }];
    }

    const requests = await AssistanceRequest.find(filter)
      .populate('assignedOrganization', 'name city state verificationStatus')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ count: requests.length, requests });
  } catch (err) {
    next(err);
  }
};

export const updateRequestStatus = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const { status, updateMessage } = req.body;
    if (!REQUEST_STATUSES.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Allowed: ${REQUEST_STATUSES.join(', ')}` });
    }

    const doc = await AssistanceRequest.findById(req.params.id);
    if (!doc) {
      return res.status(404).json({ message: 'Assistance request not found.' });
    }

    const previousStatus = doc.status;
    doc.status = status;
    await doc.save();

    await RequestHistory.create({
      request: doc._id,
      requestIdCode: doc.requestId,
      previousStatus,
      newStatus: status,
      updatedBy: req.user._id,
      updatedByRole: 'admin',
      updateMessage: updateMessage || `Status updated from ${previousStatus} to ${status} by administrator.`
    });

    return res.json({ message: 'Request status updated.', request: doc });
  } catch (err) {
    next(err);
  }
};

export const assignOrganization = async (req, res, next) => {
  try {
    const { organizationId } = req.body;
    const [doc, org] = await Promise.all([
      AssistanceRequest.findById(req.params.id),
      Organization.findById(organizationId)
    ]);

    if (!doc) return res.status(404).json({ message: 'Assistance request not found.' });
    if (!org) return res.status(404).json({ message: 'Organization not found.' });

    const previousStatus = doc.status;
    doc.assignedOrganization = org._id;
    if (doc.status === 'Submitted' || doc.status === 'Under Review') {
      doc.status = 'Assigned';
    }
    await doc.save();

    await RequestHistory.create({
      request: doc._id,
      requestIdCode: doc.requestId,
      previousStatus,
      newStatus: doc.status,
      updatedBy: req.user._id,
      updatedByRole: 'admin',
      updateMessage: `Assigned to ${org.name} (${org.city}).`
    });

    const populated = await AssistanceRequest.findById(doc._id)
      .populate('assignedOrganization', 'name city state verificationStatus');

    return res.json({ message: 'Organization assigned.', request: populated });
  } catch (err) {
    next(err);
  }
};

export const getAllEscalations = async (_req, res, next) => {
  try {
    const escalations = await Escalation.find()
      .populate('request', 'requestId assistanceCategory status urgencyLevel location')
      .populate('assignedAdmin', 'fullName email')
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ count: escalations.length, escalations });
  } catch (err) {
    next(err);
  }
};

export const updateEscalation = async (req, res, next) => {
  try {
    const { escalationStatus, adminNotes } = req.body;
    const esc = await Escalation.findById(req.params.id);
    if (!esc) return res.status(404).json({ message: 'Escalation record not found.' });

    if (escalationStatus) esc.escalationStatus = escalationStatus;
    if (typeof adminNotes === 'string') esc.adminNotes = adminNotes.trim();
    esc.assignedAdmin = req.user._id;
    await esc.save();

    return res.json({ message: 'Escalation updated.', escalation: esc });
  } catch (err) {
    next(err);
  }
};

export const createOrganization = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() });
    }

    const org = await Organization.create({
      ...req.body,
      verificationStatus: req.body.verificationStatus || 'Pending',
      isDemo: Boolean(req.body.isDemo)
    });
    return res.status(201).json({ message: 'Organization added.', organization: org });
  } catch (err) {
    next(err);
  }
};

export const updateOrganization = async (req, res, next) => {
  try {
    const org = await Organization.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!org) return res.status(404).json({ message: 'Organization not found.' });
    return res.json({ message: 'Organization updated.', organization: org });
  } catch (err) {
    next(err);
  }
};

export const deleteOrganization = async (req, res, next) => {
  try {
    const org = await Organization.findByIdAndDelete(req.params.id);
    if (!org) return res.status(404).json({ message: 'Organization not found.' });
    return res.json({ message: 'Organization deleted.' });
  } catch (err) {
    next(err);
  }
};

export const verifyOrganization = async (req, res, next) => {
  try {
    const { verificationStatus = 'Verified' } = req.body;
    const allowed = ['Pending', 'Demo', 'Verified', 'Rejected'];
    if (!allowed.includes(verificationStatus)) {
      return res.status(400).json({ message: `Invalid verification status. Allowed: ${allowed.join(', ')}` });
    }

    const org = await Organization.findById(req.params.id);
    if (!org) return res.status(404).json({ message: 'Organization not found.' });

    org.verificationStatus = verificationStatus;
    org.verifiedBy = verificationStatus === 'Verified' ? req.user._id : null;
    org.verifiedAt = verificationStatus === 'Verified' ? new Date() : null;
    if (verificationStatus === 'Verified') org.isDemo = false;
    await org.save();

    return res.json({ message: `Organization marked as ${verificationStatus}.`, organization: org });
  } catch (err) {
    next(err);
  }
};
