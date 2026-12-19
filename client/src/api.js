const BASE = '/api/applications';

async function request(url, options = {}) {
  let res;
  try {
    res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?');
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const error = new Error(data?.message || 'Request failed');
    error.details = data?.errors || [];
    throw error;
  }
  return data;
}

export const getApplications = (params = {}) => {
  const query = new URLSearchParams(Object.entries(params).filter(([, value]) => value)).toString();
  return request(query ? `${BASE}?${query}` : BASE);
};

export const getStats = () => request(`${BASE}/stats`);

export const createApplication = (data) =>
  request(BASE, { method: 'POST', body: JSON.stringify(data) });

export const updateApplication = (id, data) =>
  request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteApplication = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });