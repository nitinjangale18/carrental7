// 🟡 UPDATED src/services/authService.jsx
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

const parseJwt = (token) => {
  // decode payload without adding dependencies (dev only)
  try {
    const base64Payload = token.split(".")[1];
    const jsonPayload = decodeURIComponent(
      atob(base64Payload)
        .split("")
        .map(function (c) {
          return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (err) {
    console.error("🔴 [authService] parseJwt failed:", err);
    return null;
  }
};

export const register = async (userData) => {
  try {
    console.log("🚀 [authService] register called:", userData);
    const response = await axios.post(`${API_URL}/register`, userData);
    console.log("🟩 [authService] register response:", response.data);
    return response.data;
  } catch (error) {
    console.error("🟥 [authService] register error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Registration failed!");
  }
};

// 🟡 UPDATED: login now stores token (from backend ApiResponse.data) and returns { success, message, token, user }
export const login = async (data) => {
  try {
    console.log("🚀 [authService] login called with:", data);
    const response = await axios.post(`${API_URL}/login`, data);
    console.log("📡 [authService] raw backend response:", response.data);

    // Backend ApiResponse shape: { success, message, data }
    const api = response.data;

    if (!api.success) {
      console.warn("⚠️ [authService] backend returned failure:", api.message);
      return { success: false, message: api.message };
    }

    // 🔹 Extract token & user from backend response data
    const token = api.data.token; // token now comes as part of data
    const user = {
      id: api.data.id,       // user ID now included
      name: api.data.name,
      email: api.data.email,
      role: api.data.role
    };

    // store token in localStorage
    if (token) {
      localStorage.setItem("token", token);
      console.log("💾 [authService] token saved to localStorage.");
    }

    return {
      success: true,
      message: api.message || "Login succeeded",
      token,
      user // full user object with ID!
    };
  } catch (error) {
    console.error("🟥 [authService] login error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Login failed!");
  }
};


// helper to fetch token
export const getToken = () => {
  const t = localStorage.getItem("token");
  console.log("🔑 [authService] getToken ->", t);
  return t;
};

export const logout = () => {
  console.log("🚪 [authService] logout -> clearing token");
  localStorage.removeItem("token");
};
