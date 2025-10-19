import React, { useEffect, useContext } from "react";
import { getAllCars } from "../services/carService";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ViewCars = () => {
  const { cars, setCars, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await getAllCars();
        setCars(data.data || []);
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };
    fetchCars();
  }, [setCars]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">🚗 All Cars</h1>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {cars.length === 0 ? (
          <p className="text-gray-500 text-center col-span-full">
            No cars available.
          </p>
        ) : (
          cars.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center"
            >
              <img
                src={`http://localhost:8080${c.imageUrl}`}
                alt={c.model}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-lg font-bold">
                {c.brand} {c.model}
              </h3>
              <p className="text-gray-600">Color: {c.color}</p>
              <p className="text-gray-600">Rent/Day: ₹{c.rentPerDay}</p>

              {/* ✅ Show availability for both CUSTOMER and ADMIN */}
              <p
                className={`mt-2 font-semibold ${
                  c.available ? "text-green-600" : "text-red-600"
                }`}
              >
                {c.available ? "Available" : "Not Available"}
              </p>

              {/* ✅ Show Book button ONLY for customers */}
              {user?.role === "CUSTOMER" && c.available && (
                <button
                  onClick={() => navigate(`/book/${c.id}`)}
                  className="mt-4 bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:from-indigo-700 hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
                >
                  🚘 Book Now
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewCars;
