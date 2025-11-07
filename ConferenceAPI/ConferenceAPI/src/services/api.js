// src/services/api.js
const API_URL = 'http://localhost:3001/api';

// Helper to get auth token
const getAuthToken = () => localStorage.getItem('token');

// Helper to make authenticated requests
const authFetch = async (url, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }
  
  return response.json();
};

// Auth endpoints
export const login = async (email, password) => {
  const data = await authFetch(`${API_URL}/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  
  // Store token in localStorage
  localStorage.setItem('token', data.token);
  return data;
};

export const logout = () => {
  localStorage.removeItem('token');
};

// Session endpoints
export const getSessions = async () => {
  return authFetch(`${API_URL}/sessions`);
};

export const createSession = async (sessionData) => {
  return authFetch(`${API_URL}/sessions`, {
    method: 'POST',
    body: JSON.stringify(sessionData),
  });
};

export const updateSession = async (id, sessionData) => {
  return authFetch(`${API_URL}/sessions/${id}`, {
    method: 'PUT',
    body: JSON.stringify(sessionData),
  });
};

export const deleteSession = async (id) => {
  return authFetch(`${API_URL}/sessions/${id}`, {
    method: 'DELETE',
  });
};