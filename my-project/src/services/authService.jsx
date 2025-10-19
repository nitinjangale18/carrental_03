import axios from "axios";

const API_URL = "http://localhost:8080/api/auth";

export const register = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    console.log("🟩 Backend Register Response:", response.data);
    return response.data; // ✅ only return backend data (ApiResponse)
  } catch (error) {
    console.error("🟥 Register API Error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Registration failed!");
  }
};

export const login = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/login`, data);
    console.log("🟩 Backend Response Data:", response.data);

   

    return response.data; // ✅ return only the actual backend data
  } catch (error) {
    console.error("🟥 Login API Error:", error.response?.data || error.message);
    throw new Error(error.response?.data?.message || "Login failed!");
  }
};


export const getAllUsers = async () => {
  const token = localStorage.getItem("token");
 // const response = await axios.get(`${API_URL}/users`, {
  //  headers: { Authorization: `Bearer ${token}` }
 // });
 // return response.data;
};
