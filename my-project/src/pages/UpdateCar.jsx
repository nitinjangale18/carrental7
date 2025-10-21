import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCarById, updateCar } from "../services/carService";

const UpdateCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState({
    brand: "",
    model: "",
    color: "",
    rentPerDay: "",
    available: true,
    imageUrl: "",
  });

  useEffect(() => {
    const fetchCar = async () => {
      const data = await getCarById(id);
      setCar(data);
    };
    fetchCar();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCar((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateCar(id, car);
    alert("Car updated successfully!");
    navigate("/cars");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Update Car</h2>

        <label className="block mb-2 font-semibold">Brand</label>
        <input
          type="text"
          name="brand"
          value={car.brand}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
          required
        />

        <label className="block mb-2 font-semibold">Model</label>
        <input
          type="text"
          name="model"
          value={car.model}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
          required
        />

        <label className="block mb-2 font-semibold">Color</label>
        <input
          type="text"
          name="color"
          value={car.color}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
          required
        />

        <label className="block mb-2 font-semibold">Rent Per Day</label>
        <input
          type="number"
          name="rentPerDay"
          value={car.rentPerDay}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
          required
        />

        <label className="block mb-2 font-semibold">Available</label>
        <input
          type="checkbox"
          name="available"
          checked={car.available}
          onChange={handleChange}
          className="mb-4"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition-all"
        >
          Update Car
        </button>
      </form>
    </div>
  );
};

export default UpdateCar;
