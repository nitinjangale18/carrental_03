import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  const isLoggedIn = user !== null;
  const role = user?.role;

  return (
    <nav className="bg-gray-900 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">Car Rental</h1>
      <div className="space-x-6">
        {!isLoggedIn && (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {isLoggedIn && role === "CUSTOMER" && (
          <>
            <Link
              to="/view-cars"
              className="px-3 py-2 hover:text-blue-400 font-semibold"
            >
              View Cars / Book Car
            </Link>
            <Link to="/profile" className="px-3 py-2 hover:text-blue-400 font-semibold">
              Profile
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                padding: "10px 20px",
                borderRadius: "6px",
                boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                border: "none",
                cursor: "pointer",
                fontWeight: "500",
                fontSize: "0.95rem",
                transition: "all 0.2s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#1d4ed8";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 5px 10px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#2563eb";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 3px 6px rgba(0,0,0,0.15)";
              }}
            >
              Logout
            </button>
          </>
        )}

        {isLoggedIn && role === "ADMIN" && (
          <>
            <Link to="/add-car">Add Car</Link>
            <Link to="/view-cars" className="px-3 py-2 hover:text-blue-600">
              View All Cars
            </Link>
            <Link to="/bookings">Bookings</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/profile" className="px-3 py-2 hover:text-blue-400 font-semibold">
              Profile
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "#2563eb",
                color: "white",
                padding: "10px 20px",
                borderRadius: "6px",
                boxShadow: "0 3px 6px rgba(0,0,0,0.15)",
                border: "none",
                cursor: "pointer",
                fontWeight: "500",
                fontSize: "0.95rem",
                transition: "all 0.2s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#1d4ed8";
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 5px 10px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "#2563eb";
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 3px 6px rgba(0,0,0,0.15)";
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
