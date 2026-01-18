import React, { useState, useEffect } from "react";
import { serviceRecordsAPI, carsAPI, servicesAPI } from "../api/api";

const ServiceRecords = () => {
  const [records, setRecords] = useState([]);
  const [cars, setCars] = useState([]);
  const [services, setServices] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    plateNumber: "",
    serviceCode: "",
    serviceDate: new Date().toISOString().split("T")[0],
    status: "pending",
    notes: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [recordsRes, carsRes, servicesRes] = await Promise.all([
        serviceRecordsAPI.getAll(),
        carsAPI.getAll(),
        servicesAPI.getAll(),
      ]);
      setRecords(recordsRes.data);
      setCars(carsRes.data);
      setServices(servicesRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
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
      await serviceRecordsAPI.create(formData);
      setFormData({
        plateNumber: "",
        serviceCode: "",
        serviceDate: new Date().toISOString().split("T")[0],
        status: "pending",
        notes: "",
      });
      setShowForm(false);
      fetchData();
      alert("Service record created successfully!");
    } catch (error) {
      alert("Error creating record: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (recordNumber) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      try {
        await serviceRecordsAPI.delete(recordNumber);
        fetchData();
        alert("Record deleted successfully!");
      } catch (error) {
        alert("Error deleting record: " + (error.response?.data?.message || error.message));
      }
    }
  };

  if (loading) return <div className="text-center py-8">Loading records...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Service Records</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
        >
          {showForm ? "Cancel" : "+ New Record"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Create Service Record</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Car License Plate</label>
              <select
                name="plateNumber"
                value={formData.plateNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a car</option>
                {cars.map((car) => (
                  <option key={car.PlateNumber} value={car.PlateNumber}>
                    {car.PlateNumber} - {car.Model}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
              <select
                name="serviceCode"
                value={formData.serviceCode}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.ServiceCode} value={service.ServiceCode}>
                    {service.ServiceName} ({service.ServiceCode})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Date</label>
              <input
                type="date"
                name="serviceDate"
                value={formData.serviceDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                rows="3"
                placeholder="Any additional notes..."
              ></textarea>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
              >
                Save Record
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">#</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Car Plate</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Service</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Status</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.length > 0 ? (
              records.map((record) => (
                <tr key={record.RecordNumber} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium text-gray-900">{record.RecordNumber}</td>
                  <td className="px-6 py-3 text-gray-700">{record.PlateNumber}</td>
                  <td className="px-6 py-3 text-gray-700">{record.ServiceName}</td>
                  <td className="px-6 py-3 text-gray-700">{record.ServiceDate}</td>
                  <td className="px-6 py-3">
                    <span className={`px-3 py-1 rounded text-xs font-semibold ${
                      record.Status === "completed" ? "bg-green-100 text-green-800" :
                      record.Status === "pending" ? "bg-yellow-100 text-yellow-800" :
                      "bg-red-100 text-red-800"
                    }`}>
                      {record.Status}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => handleDelete(record.RecordNumber)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-8 text-gray-500">
                  No service records yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceRecords;
