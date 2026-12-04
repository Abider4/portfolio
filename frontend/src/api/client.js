/**
 * Central API service layer. Every network call in the app goes through
 * this module so error handling and auth headers stay consistent.
 */

async function request(path, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`/api${path}`, { ...options, headers });

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }

  if (!res.ok) {
    const err = new Error((data && data.message) || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  // Public
  getProfile: () => request('/profile'),
  getProjects: () => request('/projects'),
  getProject: (slug) => request(`/projects/${slug}`),
  sendContact: (payload) =>
    request('/contact', { method: 'POST', body: JSON.stringify(payload) }),
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  // Admin
  adminProjects: () => request('/admin/projects'),
  adminProject: (id) => request(`/admin/projects/${id}`),
  createProject: (payload) =>
    request('/admin/projects', { method: 'POST', body: JSON.stringify(payload) }),
  updateProject: (id, payload) =>
    request(`/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteProject: (id) => request(`/admin/projects/${id}`, { method: 'DELETE' }),
  messages: () => request('/contact'),
  markMessageRead: (id, is_read) =>
    request(`/contact/${id}/read`, { method: 'PATCH', body: JSON.stringify({ is_read }) }),
  deleteMessage: (id) => request(`/contact/${id}`, { method: 'DELETE' }),
  updateProfile: (payload) =>
    request('/profile', { method: 'PUT', body: JSON.stringify(payload) }),
  uploadImage: (file) => {
    const token = localStorage.getItem('token');
    const form = new FormData();
    form.append('image', file);
    return fetch('/api/admin/upload', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: form,
    }).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      return data;
    });
  },
};

export default api;
