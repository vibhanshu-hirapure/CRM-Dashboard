const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

const getHeaders = () => {
  const token = localStorage.getItem('nexus_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // 1. Auth
  signup: async (data) => {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.detail || 'Signup failed');
    return json;
  },

  login: async (data) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.detail || 'Login failed');
    return json;
  },

  // 2. Leads
  getLeads: async () => {
    const res = await fetch(`${BASE_URL}/leads`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Leads load nahi ho payi');
    return res.json();
  },

  createLead: async (leadData) => {
    const res = await fetch(`${BASE_URL}/leads`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(leadData)
    });
    if (!res.ok) throw new Error('Lead save nahi ho payi');
    return res.json();
  },

  updateLead: async (id, updates) => {
    const res = await fetch(`${BASE_URL}/leads/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Update failed');
    return res.json();
  },

  addNote: async (id, text) => {
    const res = await fetch(`${BASE_URL}/leads/${id}/notes`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('Note add nahi hua');
    return res.json();
  },

  deleteLead: async (id) => {
    const res = await fetch(`${BASE_URL}/leads/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Delete failed');
    return res.json();
  }
};