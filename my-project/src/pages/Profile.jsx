import React, { useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    console.log("🧑‍💻 User Data:", user);
  }, [user]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50 text-gray-600 text-lg">
        Please login to view your profile.
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 pt-20 px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-lg border border-gray-200 transition-all duration-300 hover:shadow-blue-200">
        {/* Avatar Circle */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          User Profile
        </h2>

        {/* Info Section */}
        <div className="space-y-4 text-gray-700 text-lg">
          <p>
            <span className="font-semibold text-gray-800">👤 Name:</span>{" "}
            {user.name}
          </p>
          <p>
            <span className="font-semibold text-gray-800">📧 Email:</span>{" "}
            {user.email}
          </p>
          <p>
            <span className="font-semibold text-gray-800">🛡️ Role:</span>{" "}
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                user.role === "ADMIN"
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-600"
              }`}
            >
              {user.role}
            </span>
          </p>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-gray-200"></div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
         


        </div>
      </div>
    </div>
  );
};

export default Profile;
