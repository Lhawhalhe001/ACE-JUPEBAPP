// // src/utils/api.js
// // Reusable API helper functions. Replace BASE_URL with your backend API base URL.

// // TODO: Replace this with your backend URL when it's ready
// export const BASE_URL = "http://localhost:5000/api"; 

// // Fetch GET request helper
// export async function fetchData(endpoint) {
//   try {
//     // endpoint example: "students", "student/notes/allnotes", "admin/generate-code"
//     const res = await fetch(`${BASE_URL}/${endpoint}`);
//     if (!res.ok) {
//       throw new Error(`Failed to fetch ${endpoint} - status ${res.status}`);
//     }
//     return await res.json();
//   } catch (err) {
//     console.error("fetchData error:", err);
//     return null;
//   }
// }

// // POST helper
// export async function postData(endpoint, payload) {
//   try {
//     const res = await fetch(`${BASE_URL}/${endpoint}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });
//     if (!res.ok) throw new Error(`Failed POST ${endpoint}`);
//     return await res.json();
//   } catch (err) {
//     console.error("postData error:", err);
//     return null;
//   }
// }

// /*
//   ----------------
//   HOW TO CONNECT:
//   - When backend is ready, edit BASE_URL at the top.
//   - Use fetchData('student/notes/allnotes') or postData('auth/login', {email, password})
//   - The backend must provide endpoints matching the usages in pages below.
// */

// src/utils/api.js
// Reusable API helper functions for your frontend ↔ backend communication.

// ✅ Base URL (use your backend port or deployed URL)
export const BASE_URL = "http://localhost:5000/api";

// -------------------------------
// GET Request Helper
// -------------------------------
export async function fetchData(endpoint) {
  try {
    const res = await fetch(`${BASE_URL}/${endpoint}`);

    // Parse response body
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.error("❌ GET error:", data);
      throw new Error(data.message || `Failed to fetch ${endpoint}`);
    }

    return data; // ✅ Return successful data
  } catch (err) {
    console.error("fetchData error:", err.message);
    return null;
  }
}

// -------------------------------
// POST Request Helper
// -------------------------------
export async function postData(endpoint, payload) {
  try {
    const fullUrl = `${BASE_URL}/${endpoint}`;
    console.log("📡 POST:", fullUrl);
    console.log("📦 Payload:", payload);

    const res = await fetch(fullUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    // Read backend reply as text first
    const text = await res.text();

    // Log the raw response to debug
    console.log("🧩 Backend raw response:", text);
    console.log("📊 Status:", res.status, res.statusText);

    if (!res.ok) {
      // Instead of generic message, include the backend’s message
      throw new Error(`❌ Failed POST ${endpoint}: ${res.status} ${res.statusText}\n→ Response: ${text}`);
    }

    // Try to parse the text as JSON
    return JSON.parse(text);
  } catch (err) {
    console.error("🚨 postData() error:", err);
    return null; // So frontend won’t crash
  }
}

/*
  ----------------
  HOW TO USE:
  ----------------
  1️⃣ GET Example:
      const quizzes = await fetchData("quiz");

  2️⃣ POST Example:
      const login = await postData("admin/login", { username, password });

  3️⃣ Make sure your backend routes match:
      app.use("/api/admin", require("./routes/adminRoute"));
      app.use("/api/student", require("./routes/studentRoute"));
      app.use("/api", require("./routes/questionRoute"));
*/
