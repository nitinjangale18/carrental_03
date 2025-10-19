import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllCars } from "../services/carService";
import { createBooking } from "../services/bookingService";
import AuthContext from "../context/AuthContext";

const BookCar = () => {
  const { id } = useParams(); // car id
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [totalAmount, setTotalAmount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCar = async () => {
      const res = await getAllCars();
      const carData = res.data.find((c) => c.id === parseInt(id));
      setCar(carData);
    };
    fetchCar();
  }, [id]);

  useEffect(() => {
    if (car && startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1);
      setTotalAmount(days * car.rentPerDay);
    }
  }, [startDate, endDate, car]);

  const handleBooking = async () => {
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }
    try {
      const booking = {
        carId: car.id,
        userId: user.id, // user should have id
        startDate,
        endDate,
      };
      const res = await createBooking(booking);
      if (res.success) {
        alert("Booking successful!");
        navigate("/view-cars");
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError(err.message || "Booking failed");
    }
  };

  if (!car) return <p className="text-center mt-10">Loading car details...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4 text-center">
          🚗 {car.brand} {car.model}
        </h2>
        <img
          src={`http://localhost:8080${car.imageUrl}`}
          alt={car.model}
          className="w-full h-64 object-cover rounded-lg mb-4"
        />
        <p className="text-gray-600 mb-2">Color: {car.color}</p>
        <p className="text-gray-600 mb-2">Rent/Day: ₹{car.rentPerDay}</p>
        <p className={`mb-4 font-semibold ${car.available ? "text-green-600" : "text-red-600"}`}>
          {car.available ? "Available" : "Not Available"}
        </p>

        <div className="mb-4 flex flex-col gap-3">
          <label className="font-medium">Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border p-2 rounded"
          />

          <label className="font-medium">End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border p-2 rounded"
          />
        </div>

        <p className="mb-4 font-semibold">
          Total Amount: <span className="text-blue-600">₹{totalAmount}</span>
        </p>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <button
          onClick={handleBooking}
          disabled={!car.available}
          className={`w-full py-2 rounded-full font-semibold text-white transition-all duration-300 ${
            car.available
              ? "bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
           {car.available ? "Pay And Book Now" : "Not Available"}
        </button>
      </div>
    </div>
  );
};

export default BookCar;
