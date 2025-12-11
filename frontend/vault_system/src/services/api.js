// src/services/api.js
const API_URL = "http://localhost:5000/api/auth"; 

async function handleRequest(url, data) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Request failed");
  }

  return res.json();
}

export async function login(email, password) {
  return handleRequest(`${API_URL}/login`, { email,password });
}

export const auth = {
  register: async (email,password,fullname) =>
    handleRequest(`${API_URL}/register`, { email, password ,fullname})
};
