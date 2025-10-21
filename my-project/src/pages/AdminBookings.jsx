// src/pages/AdminBookings.jsx


//This is version 6
import React, { useEffect, useState, useContext } from "react";
import { getAllBookings, updateBookingStatus } from "../services/bookingService";
import AuthContext from "../context/AuthContext";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const { cars, setCars } = useContext(AuthContext); // <-- get cars/setCars from context

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await getAllBookings();
      if (res?.success) {
        setBookings(res.data || []);
      } else {
        console.error("Failed to fetch bookings:", res?.message);
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      // call backend
      const res = await updateBookingStatus(id, status); // res is ApiResponse (res.success, res.message, res.data)

      if (!res?.success) {
        console.error("Backend failed to update:", res?.message);
        return;
      }

      // update booking in local state (use booking id)
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b))
      );

      // If backend returned updated booking with a car object, update cars in context
      const updatedBooking = res.data;
      const carFromRes = updatedBooking?.car;
      if (status === "APPROVED" && carFromRes && setCars) {
        const carId = carFromRes.id;
        setCars((prevCars = []) =>
          prevCars.map((c) => (c.id === carId ? { ...c, available: false } : c))
        );
      }

    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">
        📋 Booking Requests
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-lg">
          <thead>
            <tr className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-left">
              <th className="p-3">Car</th>
              <th className="p-3">User</th>
              <th className="p-3">Dates</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr
                key={b.id ?? index}
                className="border-t hover:bg-gray-100 transition"
              >
                <td className="p-3 font-medium text-gray-700">
                  {b.car?.brand} {b.car?.model}
                </td>
                {/* NOTE: backend returns 'username' field in getAllBookingsDetailed() */}
                <td className="p-3 text-gray-700">{b.username ?? b.user?.name}</td>
                <td className="p-3 text-gray-600">
                  {b.startDate} → {b.endDate}
                </td>
                <td className="p-3 font-semibold text-gray-800">
                  ₹{b.totalAmount}
                </td>
                <td
                  className={`p-3 font-semibold ${
                    b.status === "APPROVED"
                      ? "text-green-600"
                      : b.status === "REJECTED"
                      ? "text-red-600"
                      : "text-yellow-600"
                  }`}
                >
                  {b.status}
                </td>
                <td className="p-3 text-center">
                  {b.status === "PENDING" ? (
                    <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                      <button
                        onClick={() => handleStatusChange(b.id, "APPROVED")}
                        style={{
                          backgroundColor: "#16a34a",
                          color: "#fff",
                          fontWeight: "600",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
                          border: "none",
                          cursor: "pointer",
                          transition: "all 0.2s ease-in-out",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#15803d")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#16a34a")}
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => handleStatusChange(b.id, "REJECTED")}
                        style={{
                          backgroundColor: "#dc2626",
                          color: "#fff",
                          fontWeight: "600",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
                          border: "none",
                          cursor: "pointer",
                          transition: "all 0.2s ease-in-out",
                        }}
                        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b91c1c")}
                        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: "6px",
                        fontWeight: "600",
                        color: "#fff",
                        backgroundColor: b.status === "APPROVED" ? "#16a34a" : "#dc2626",
                      }}
                    >
                      {b.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBookings;
