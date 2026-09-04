// Small API client for the EPSU Legon admin panel
const TOKEN_KEY = 'epsu_admin_token';
const API_BASE = (import.meta.env.VITE_API_BASE || '').replace(/\/$/, '');

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401) {
    setToken('');
    throw new Error('unauthorized');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export const api = {
  login: (password) => request('/api/auth/login', { method: 'POST', body: { password } }),
  stats: () => request('/api/stats'),
  submissions: (params = {}) => {
    const qs = new URLSearchParams();
    if (params.type) qs.set('type', params.type);
    if (params.q) qs.set('q', params.q);
    if (params.limit) qs.set('limit', params.limit);
    if (params.offset !== undefined) qs.set('offset', params.offset);
    return request(`/api/submissions?${qs.toString()}`);
  },
  setSubmissionStatus: (id, status) => request(`/api/submissions/${id}`, { method: 'PATCH', body: { status } }),
  deleteSubmission: (id) => request(`/api/submissions/${id}`, { method: 'DELETE' }),
  events: () => request('/api/events'),
  createEvent: (item) => request('/api/events', { method: 'POST', body: item }),
  updateEvent: (id, item) => request(`/api/events/${id}`, { method: 'PUT', body: item }),
  deleteEvent: (id) => request(`/api/events/${id}`, { method: 'DELETE' }),
  sermons: () => request('/api/sermons'),
  createSermon: (item) => request('/api/sermons', { method: 'POST', body: item }),
  updateSermon: (id, item) => request(`/api/sermons/${id}`, { method: 'PUT', body: item }),
  deleteSermon: (id) => request(`/api/sermons/${id}`, { method: 'DELETE' }),
  exportUrl: (type) => `${API_BASE}/api/submissions/export.csv${type ? `?type=${encodeURIComponent(type)}` : ''}`,
};

export function submissionLabel(type) {
  if (type === 'connect') return 'Get Connected';
  if (type === 'contact') return 'Contact Message';
  return type;
}
