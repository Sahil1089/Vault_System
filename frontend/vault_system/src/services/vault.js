// const API_URL = "http://localhost:5000/api/vault";

// function getAuthHeaders() {
//   const token = localStorage.getItem("token");
//   return {
//     "Content-Type": "application/json",
//     Authorization: token ? `Bearer ${token}` : "",
//   };
// }

// async function handleResponse(res) {
//   let data;
//   try {
//     data = await res.json();
//   } catch {
//     data = { message: "Invalid JSON response" };
//   }

//   if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
//   return data;
// }

// // Create a new item
// export async function create(payload) {
//   console.log("Sending payload to backend:", payload);
//   const res = await fetch(API_URL, {
//     method: "POST",
//     headers: getAuthHeaders(),
//     body: JSON.stringify(payload),
//   });
//   return handleResponse(res);
// }

// // List all items
// export async function list() {
//   const res = await fetch(API_URL, { headers: getAuthHeaders() });
//   return handleResponse(res);
// }

// // Remove an item by ID
// export async function remove(id) {
//   const res = await fetch(`${API_URL}/${id}`, {
//     method: "DELETE",
//     headers: getAuthHeaders(),
//   });
//   return handleResponse(res);
// }

const API_URL = "http://localhost:5000/api/vault";

// safer header helper
function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

async function handleResponse(res) {
  let data;

  try {
    data = await res.json();
  } catch {
    data = { message: "Invalid JSON response" };
  }

  if (!res.ok) {
    throw new Error(data.message || `HTTP ${res.status}`);
  }

  return data; // array OR object depending on backend
}

// Create (POST)
export async function create(payload) {
  console.log("Sending payload to backend:", payload);

  const res = await fetch(API_URL, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(payload),
  });

  return handleResponse(res);
}

// List all items (GET)
export async function list() {
  const res = await fetch(API_URL, {
    headers: getAuthHeaders(),
  });

  return handleResponse(res); // returns array of decrypted vault entries
}

// Delete (DELETE)
export async function remove(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  return handleResponse(res);
}
