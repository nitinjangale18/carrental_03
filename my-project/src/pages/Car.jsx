import React, { useState, useEffect } from "react";
import { getAllCars, addCar } from "../services/carService";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    color: "",
    rentPerDay: "",
    available: true,
    image: null,
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    const data = await getAllCars();
    setCars(data.data || []);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar({ ...car, [name]: value });
  };

  const handleFileChange = (e) => {
    setCar({ ...car, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(car).forEach((key) => formData.append(key, car[key]));
    await addCar(formData);
    setCar({
      brand: "",
      model: "",
      color: "",
      rentPerDay: "",
      available: true,
      image: null,
    });
    fetchCars();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🚗 Add New Car
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
          encType="multipart/form-data"
        >
          <div className="grid grid-cols-2 gap-4">
            <input
              name="brand"
              value={car.brand}
              onChange={handleChange}
              placeholder="Brand"
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="model"
              value={car.model}
              onChange={handleChange}
              placeholder="Model"
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="color"
              value={car.color}
              onChange={handleChange}
              placeholder="Color"
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              name="rentPerDay"
              value={car.rentPerDay}
              onChange={handleChange}
              placeholder="Rent per Day"
              type="number"
              className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Car Image
            </label>
            <input
              type="file"
              name="image"
              onChange={handleFileChange}
              className="w-full p-2 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>

          <button
  type="submit"
  className="w-full py-2 font-semibold text-white rounded-md bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
>
   Add Car
</button>

        </form>
      </div>

    
       
    </div>
  );
};

export default Cars;
