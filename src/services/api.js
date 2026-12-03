const API_BASE_URL = (import.meta?.env?.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

export const TOKEN_STORAGE_KEY = 'sahayak_jwt_token';
export const TRACKING_TOKENS_KEY = 'sahayak_tracking_tokens';

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function saveTrackingToken(requestId, trackingToken) {
  if (!requestId || !trackingToken) return;
  try {
    const existing = JSON.parse(localStorage.getItem(TRACKING_TOKENS_KEY) || '{}');
    existing[requestId.toUpperCase()] = trackingToken;
    localStorage.setItem(TRACKING_TOKENS_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage errors
  }
}

export function getSavedTrackingToken(requestId) {
  if (!requestId) return null;
  try {
    const existing = JSON.parse(localStorage.getItem(TRACKING_TOKENS_KEY) || '{}');
    return existing[requestId.toUpperCase()] || null;
  } catch {
    return null;
  }
}

async function apiRequest(path, { method = 'GET', body, headers = {} } = {}) {
  const token = getAuthToken();
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers
  };

  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    const netErr = new Error(
      'Unable to connect to the Sahayak AI backend server. Ensure the backend is running on ' + API_BASE_URL
    );
    netErr.isNetworkError = true;
    throw netErr;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

export const authApi = {
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  me: () => apiRequest('/auth/me')
};

export const chatApi = {
  sendMessage: (payload) => apiRequest('/chat/message', { method: 'POST', body: payload })
};

export const requestApi = {
  create: (payload) => apiRequest('/requests', { method: 'POST', body: payload }),
  getMyRequests: () => apiRequest('/requests/my-requests'),
  getById: (requestId, trackingToken) => {
    const query = trackingToken ? `?token=${encodeURIComponent(trackingToken)}` : '';
    return apiRequest(`/requests/${encodeURIComponent(requestId)}${query}`);
  },
  getHistory: (requestId) => apiRequest(`/requests/${encodeURIComponent(requestId)}/history`)
};

export const orgApi = {
  list: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== 'All') {
        qs.set(k, String(v));
      }
    });
    const queryStr = qs.toString();
    return apiRequest(`/organizations${queryStr ? `?${queryStr}` : ''}`);
  },
  search: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== 'All') {
        qs.set(k, String(v));
      }
    });
    return apiRequest(`/organizations/search?${qs.toString()}`);
  },
  getById: (id) => apiRequest(`/organizations/${encodeURIComponent(id)}`)
};

export const escalationApi = {
  create: (payload) => apiRequest('/escalations', { method: 'POST', body: payload }),
  getMyEscalations: () => apiRequest('/escalations/my-escalations')
};

export const adminApi = {
  getDashboard: () => apiRequest('/admin/dashboard'),
  getRequests: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v && v !== 'All') qs.set(k, String(v));
    });
    const str = qs.toString();
    return apiRequest(`/admin/requests${str ? `?${str}` : ''}`);
  },
  updateRequestStatus: (id, payload) =>
    apiRequest(`/admin/requests/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: payload }),
  assignOrganization: (id, organizationId) =>
    apiRequest(`/admin/requests/${encodeURIComponent(id)}/assign`, {
      method: 'PATCH',
      body: { organizationId }
    }),
  getEscalations: () => apiRequest('/admin/escalations'),
  updateEscalation: (id, payload) =>
    apiRequest(`/admin/escalations/${encodeURIComponent(id)}`, { method: 'PATCH', body: payload }),
  createOrganization: (payload) =>
    apiRequest('/admin/organizations', { method: 'POST', body: payload }),
  updateOrganization: (id, payload) =>
    apiRequest(`/admin/organizations/${encodeURIComponent(id)}`, { method: 'PUT', body: payload }),
  deleteOrganization: (id) =>
    apiRequest(`/admin/organizations/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  verifyOrganization: (id, verificationStatus) =>
    apiRequest(`/admin/organizations/${encodeURIComponent(id)}/verify`, {
      method: 'PATCH',
      body: { verificationStatus }
    })
};
