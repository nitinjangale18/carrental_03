import React from "react";
import img1 from "../assets/img1.jpg"; // ✅ adjust extension if it's .png or .jpeg

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 pt-20 px-6">
      {/* Image Section */}
      <div className="w-full max-w-4xl mb-8">
        <img
          src={img1}
          alt="Car Rental"
          className="w-full h-80 object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Text Section */}
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to <span className="text-blue-600">Car Rental</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-6">
          Discover, rent, and drive your dream car at affordable prices. 
          Simple booking, fast service, and premium vehicles — all in one place!
        </p>

        
        
      </div>
    </div>
  );
};

export default Home;
