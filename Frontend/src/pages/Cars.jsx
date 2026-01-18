import React, { useState, useEffect } from "react";
import { carsAPI } from "../api/api";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    plateNumber: "",
    type: "",
    model: "",
    manufacturingYear: new Date().getFullYear(),
    driverPhone: "",
    mechanicName: "",
  });

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await carsAPI.getAll();
      setCars(response.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await carsAPI.create(formData);
      setFormData({
        plateNumber: "",
        type: "",
        model: "",
        manufacturingYear: new Date().getFullYear(),
        driverPhone: "",
        mechanicName: "",
      });
      setShowForm(false);
      fetchCars();
      alert("Car added successfully!");
    } catch (error) {
      alert("Error adding car: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (plateNumber) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      try {
        await carsAPI.delete(plateNumber);
        fetchCars();
        alert("Car deleted successfully!");
      } catch (error) {
        alert("Error deleting car: " + (error.response?.data?.message || error.message));
      }
    }
  };

  if (loading) return <div className="text-center py-8">Loading cars...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Manage Cars</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 font-medium transition duration-150 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {showForm ? "Cancel" : "+ Add Car"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Add New Car</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">License Plate</label>
              <input
                type="text"
                name="plateNumber"
                value={formData.plateNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Car Type</label>
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Sedan, SUV, Truck"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Toyota Corolla"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Manufacturing Year</label>
              <input
                type="number"
                name="manufacturingYear"
                value={formData.manufacturingYear}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Driver Phone</label>
              <input
                type="tel"
                name="driverPhone"
                value={formData.driverPhone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="+250..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Mechanic Name</label>
              <input
                type="text"
                name="mechanicName"
                value={formData.mechanicName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
              >
                Save Car
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.length > 0 ? (
          cars.map((car) => (
            <div
              key={car.PlateNumber}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">{car.PlateNumber}</h3>
              
              <div className="space-y-3 mb-6">
                <div>
                  <p className="text-xs uppercase font-semibold text-gray-600">Type</p>
                  <p className="text-gray-900">{car.Type}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-semibold text-gray-600">Model</p>
                  <p className="text-gray-900">{car.Model}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-semibold text-gray-600">Year</p>
                  <p className="text-gray-900">{car.ManufacturingYear}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-semibold text-gray-600">Driver Phone</p>
                  <p className="text-gray-900">{car.DriverPhone}</p>
                </div>
                <div>
                  <p className="text-xs uppercase font-semibold text-gray-600">Mechanic</p>
                  <p className="text-gray-900">{car.MechanicName}</p>
                </div>
              </div>

              <button
                onClick={() => handleDelete(car.PlateNumber)}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">
            No cars registered yet
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
