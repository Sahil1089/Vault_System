const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';


export async function request(path, opts = {}) {
const headers = opts.headers || {};
if (localStorage.token) headers.Authorization = `Bearer ${localStorage.token}`;
const res = await fetch(`${API_BASE}${path}`, { ...opts, headers: { 'Content-Type': 'application/json', ...headers } });
if (!res.ok) throw await res.json();
return res.json();
}


export const auth = {
register: (email, password,fullname) => request('/auth/register', { method: 'POST', body: JSON.stringify({ email, password,fullname }) }),
login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
};


export const vault = {
list: () => request('/vault'),
create: (payload) => request('/vault', { method: 'POST', body: JSON.stringify(payload) }),
update: (id, payload) => request(`/vault/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
remove: (id) => request(`/vault/${id}`, { method: 'DELETE' }),
};
