import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export const getAllCustomers = async () => {
  try {
    const response = await axios.get(`${API_URL}/customers`);
    console.log("🟩 Customers fetched:", response.data);
    return response.data;
  } catch (error) {
    console.error("🟥 Error fetching customers:", error.response?.data || error.message);
    throw new Error("Failed to fetch customers");
  }
};
