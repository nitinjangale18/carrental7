import axios from "axios";

const API_URL = "http://localhost:8080/api/bookings";

// Get JWT token from localStorage
const getToken = () => localStorage.getItem("token");

// Axios config with Authorization header
const config = () => ({
  headers: {
    Authorization: `Bearer ${getToken()}`,
  },
});

export const createBooking = async (booking) => {
  try {
    const res = await axios.post(API_URL, booking, config());
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getUserBookings = async (userId) => {
  try {
    const res = await axios.get(`${API_URL}/user/${userId}`, config());
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllBookings = async () => {
  try {
    const res = await axios.get(API_URL, config());
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

// 🔹 Update booking status (approve/reject)
export const updateBookingStatus = async (id, status) => {
  try {
    const res = await axios.put(
      `${API_URL}/${id}/status?status=${status}`,
      {},
      config()
    );
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
