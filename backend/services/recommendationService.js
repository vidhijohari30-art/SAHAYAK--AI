import Organization from '../models/Organization.js';

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function recommendOrganizations({
  categories = [],
  city = '',
  state = '',
  lat = null,
  lng = null,
  limit = 5
}) {
  const cleanCategories = Array.isArray(categories) ? categories.filter(Boolean) : [categories].filter(Boolean);
  const query = cleanCategories.length
    ? { assistanceCategories: { $in: cleanCategories }, verificationStatus: { $ne: 'Rejected' } }
    : { verificationStatus: { $ne: 'Rejected' } };

  const candidates = await Organization.find(query).lean();

  const normCity = String(city || '').trim().toLowerCase();
  const normState = String(state || '').trim().toLowerCase();
  const hasCoords = Number.isFinite(Number(lat)) && Number.isFinite(Number(lng));

  const scored = candidates.map((org) => {
    let score = 0;

    // Primary category match
    if (cleanCategories.length && org.assistanceCategories.includes(cleanCategories[0])) {
      score += 40;
    } else if (cleanCategories.some((c) => org.assistanceCategories.includes(c))) {
      score += 25;
    }

    // Location relevance
    const orgCity = String(org.city || '').toLowerCase();
    const orgState = String(org.state || '').toLowerCase();
    if (normCity && (orgCity.includes(normCity) || normCity.includes(orgCity))) {
      score += 35;
    }
    if (normState && (orgState.includes(normState) || normState.includes(orgState))) {
      score += 20;
    }

    // Coordinate proximity bonus
    let distanceKm = null;
    if (
      hasCoords &&
      org.coordinates &&
      Number.isFinite(org.coordinates.lat) &&
      Number.isFinite(org.coordinates.lng)
    ) {
      distanceKm = haversineKm(Number(lat), Number(lng), org.coordinates.lat, org.coordinates.lng);
      if (distanceKm < 25) score += 30;
      else if (distanceKm < 100) score += 15;
    }

    // Verified organizations rank highest, Demo/Pending remain transparent
    if (org.verificationStatus === 'Verified') score += 20;
    else if (org.verificationStatus === 'Pending') score += 5;

    return {
      ...org,
      relevanceScore: score,
      distanceKm: distanceKm !== null ? Number(distanceKm.toFixed(1)) : null
    };
  });

  scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return scored.slice(0, limit);
}
