import axios from "axios";
const API_URL = "http://localhost:8080/api/bookings";

export const createBooking = async (booking) => {
  try {
    const res = await axios.post(API_URL, booking);
    return res.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getUserBookings = async (userId) => {
  const res = await axios.get(`${API_URL}/user/${userId}`);
  return res.data;
};
