// 🟡 UPDATED src/services/userService.js
import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8080/api/users";

export const getAllCustomers = async () => {
  try {
    const token = getToken();
    console.log("🚀 [userService] getAllCustomers called. token:", token);

    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : {};

    const response = await axios.get(`${API_URL}/customers`, config);
    console.log("🟩 [userService] customers fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("🟥 [userService] fetch customers error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Failed to fetch customers");
  }
};
