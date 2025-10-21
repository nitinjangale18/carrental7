import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8080/api/cars";

// Helper to attach token
const getAuthConfig = () => {
  const token = getToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

// Get all cars
export const getAllCars = async () => {
  const res = await axios.get(API_URL, getAuthConfig());
  console.log("All Cars:", res.data);
  return res.data;
};

// Add a new car
export const addCar = async (formData) => {
  console.log("🚀 Sending car data to backend:");
  for (let [key, value] of formData.entries()) {
    console.log(`${key}:`, value);
  }

  try {
    const res = await axios.post(API_URL, formData, {
      ...getAuthConfig(),
      headers: {
        ...getAuthConfig().headers,
        "Content-Type": "multipart/form-data",
      },
    });
    console.log("✅ Response received:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error while adding car:", error.response?.data || error.message);
    throw error;
  }
};

// Update car
export const updateCar = async (id, car) => {
  const res = await axios.put(`${API_URL}/${id}`, car, {
    ...getAuthConfig(),
    headers: {
      ...getAuthConfig().headers,
      "Content-Type": "application/json",
    },
  });
  return res.data;
};

// Delete car
export const deleteCar = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`, getAuthConfig());
  return res.data;
};

// Toggle availability
export const updateCarAvailability = async (id, available) => {
  const res = await axios.put(
    `${API_URL}/${id}/availability`,
    { available },
    {
      ...getAuthConfig(),
      headers: {
        ...getAuthConfig().headers,
        "Content-Type": "application/json",
      },
    }
  );
  return res.data;
};

// Get single car by ID
export const getCarById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`, getAuthConfig());
  return res.data;
};
