// 🟡 UPDATED src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Customers from "./pages/Customers";
import Cars from "./pages/Car";
import ViewCars from "./pages/ViewCars";
import BookCar from "./pages/BookCar";
import AdminBookings from "./pages/AdminBookings";
import UpdateCar from "./pages/UpdateCar";
import { ToastContainer } from "react-toastify";

import { useState, useEffect } from "react";
import AuthContext from "./context/AuthContext";
import { getToken } from "./services/authService"; // 🟢 ADDED

function App() {
  const [user, setUser] = useState(null); // { email, role } or null
  const [cars, setCars] = useState([]);

  // 🟢 NEW: auto load user from token on app start
  useEffect(() => {
    console.log("👋 [App] checking token on startup...");
    const token = getToken();
    if (token) {
      try {
        // decode token payload without extra dependency
        const base64Payload = token.split(".")[1];
        const jsonPayload = decodeURIComponent(
          atob(base64Payload)
            .split("")
            .map(function (c) {
              return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
            })
            .join("")
        );
        const payload = JSON.parse(jsonPayload);
        console.log("🔍 [App] token payload:", payload);
        setUser({  id: payload.id,       // ✅ need id
 email: payload.sub || payload.email, role: payload.role });
      } catch (err) {
        console.error("🔴 [App] failed to parse token:", err);
      }
    } else {
      console.log("⚠️ [App] no token present");
    }
  }, []);

  return (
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
              <Route path="/add-car" element={<Cars />} />
              <Route path="/view-cars" element={<ViewCars />} />
              <Route path="/book/:id" element={<BookCar />} />
              <Route path="/admin-bookings" element={<AdminBookings />} />
              <Route path="/update-car/:id" element={<UpdateCar />} />
            </Routes>
          </div>
          <Footer />
        </div>
                <ToastContainer position="top-center" autoClose={3000} />

      </Router>
    </AuthContext.Provider>
  );
}

export default App;
