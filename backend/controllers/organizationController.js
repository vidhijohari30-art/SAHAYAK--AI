import Organization from '../models/Organization.js';
import { recommendOrganizations } from '../services/recommendationService.js';

export const getOrganizations = async (req, res, next) => {
  try {
    const { category, city, state, search, verifiedOnly } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.assistanceCategories = category;
    }
    if (city && city !== 'All') {
      filter.city = new RegExp(String(city).trim(), 'i');
    }
    if (state && state !== 'All') {
      filter.state = new RegExp(String(state).trim(), 'i');
    }
    if (verifiedOnly === 'true') {
      filter.verificationStatus = 'Verified';
    } else {
      filter.verificationStatus = { $ne: 'Rejected' };
    }
    if (search && String(search).trim()) {
      const rx = new RegExp(String(search).trim(), 'i');
      filter.$or = [
        { name: rx },
        { description: rx },
        { city: rx },
        { state: rx },
        { servicesOffered: rx },
        { assistanceCategories: rx }
      ];
    }

    const organizations = await Organization.find(filter).sort({ verificationStatus: 1, createdAt: -1 }).lean();
    return res.json({ count: organizations.length, organizations });
  } catch (err) {
    next(err);
  }
};

export const searchOrganizations = async (req, res, next) => {
  try {
    const { category, city, state, lat, lng, limit } = req.query;
    const results = await recommendOrganizations({
      categories: category && category !== 'All' ? [category] : [],
      city,
      state,
      lat: lat ? Number(lat) : null,
      lng: lng ? Number(lng) : null,
      limit: limit ? Math.min(Number(limit), 25) : 12
    });

    return res.json({ count: results.length, organizations: results });
  } catch (err) {
    next(err);
  }
};

export const getOrganizationById = async (req, res, next) => {
  try {
    const org = await Organization.findById(req.params.id).lean();
    if (!org) {
      return res.status(404).json({ message: 'Organization not found.' });
    }
    return res.json({ organization: org });
  } catch (err) {
    next(err);
  }
};
