import React, { useEffect, useContext } from "react";
import { getAllCars, deleteCar, updateCarAvailability } from "../services/carService";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const ViewCars = () => {
  const { cars, setCars, user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchCars = async () => {
    try {
      const res = await getAllCars(); // res = { success, data } or res.data = [cars]
      console.log("Cars fetched:", res);
      setCars(res.data || res); // adjust based on actual API response
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };
  fetchCars();
}, [setCars]);


  // Delete car
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      try {
        await deleteCar(id);
        setCars(cars.filter((c) => c.id !== id));
      } catch (error) {
        console.error("Error deleting car:", error);
      }
    }
  };

  // Toggle availability
  const toggleAvailability = async (car) => {
    try {
      const updatedCar = await updateCarAvailability(car.id, !car.available);
      setCars(
        cars.map((c) => (c.id === car.id ? { ...c, available: updatedCar.available } : c))
      );
    } catch (error) {
      console.error("Error updating availability:", error);
    }
  };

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

              <p
                className={`mt-2 font-semibold ${
                  c.available ? "text-green-600" : "text-red-600"
                }`}
              >
                {c.available ? "Available" : "Not Available"}
              </p>

              <div className="mt-4 flex gap-3">
                {/* Customer: Book button */}
                {user?.role === "CUSTOMER" && c.available && (
                  <button
                    onClick={() => navigate(`/book/${c.id}`)}
                    className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:from-indigo-700 hover:to-blue-600 transition-all duration-300 transform hover:scale-105"
                  >
                    🚘 Book Now
                  </button>
                )}

                {/* Admin: Update, Delete, Toggle Availability */}
                {user?.role === "ADMIN" && (
                  <>
                   <button
  onClick={() => navigate(`/update-car/${c.id}`)}
  style={{
    backgroundColor: "#facc15",
    color: "#fff",
    fontWeight: 600,
    padding: "10px 16px",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    marginRight: "8px"
  }}
  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#eab308")}
  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#facc15")}
>
  ✏️ Update
</button>

<button
  onClick={() => handleDelete(c.id)}
  style={{
    backgroundColor: "#dc2626",
    color: "#fff",
    fontWeight: 600,
    padding: "10px 16px",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out",
    marginRight: "8px"
  }}
  onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b91c1c")}
  onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#dc2626")}
>
  🗑️ Delete
</button>

<button
  onClick={() => toggleAvailability(c)}
  style={{
    backgroundColor: c.available ? "#dc2626" : "#16a34a",
    color: "#fff",
    fontWeight: 600,
    padding: "10px 16px",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
    border: "none",
    cursor: "pointer",
    transition: "all 0.2s ease-in-out"
  }}
  onMouseOver={(e) =>
    (e.currentTarget.style.backgroundColor = c.available ? "#b91c1c" : "#15803d")
  }
  onMouseOut={(e) =>
    (e.currentTarget.style.backgroundColor = c.available ? "#dc2626" : "#16a34a")
  }
>
  {c.available ? "Mark Not Available" : "Mark Available"}
</button>

                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewCars;
