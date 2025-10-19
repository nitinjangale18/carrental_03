import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Customers from "./pages/Customers";
import Cars from "./pages/Car";
import ViewCars from "./pages/ViewCars"; // new page
import BookCar from "./pages/BookCar";   // ✅ new page

// ✅ Updated: import context
import {  useState } from "react";
import AuthContext from "./context/AuthContext";

// ✅ Updated: create AuthContext

function App() {
  // ✅ Updated: user state managed globally
  const [user, setUser] = useState(null); // { email, role } or null
  const [cars, setCars] = useState([]); // ✅ global cars state

  return (
    // ✅ Updated: wrap app with AuthContext.Provider
    <AuthContext.Provider value={{ user, setUser, cars, setCars }}>
      <Router>
        <div className="flex flex-col min-h-screen min-w-screen">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/add-car" element={<Cars/>} />
              <Route path="/view-cars" element={<ViewCars />} /> {/* new route */}
              <Route path="/book/:id" element={<BookCar />} /> {/* ✅ book car route */}

            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
