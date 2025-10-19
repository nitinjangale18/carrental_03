import axios from "axios";
const API_URL = "http://localhost:8080/api/cars";

export const getAllCars = async () => {
  const res = await axios.get(API_URL);
  console.log("All Cars:", res); // ✅ log response

  return res.data;
};

export const addCar = async (formData) => {
  console.log("🚀 Sending car data to backend:");
  for (let [key, value] of formData.entries()) {
    console.log(`${key}:`, value);
  }

  console.log("🌐 API URL:", API_URL);

  try {
    const res = await axios.post(API_URL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    console.log("✅ Response received:", res.data);
    return res.data;
  } catch (error) {
    console.error("❌ Error while adding car:", error.response?.data || error.message);
    throw error;
  }
};

