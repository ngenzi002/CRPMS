import React, { useState, useEffect } from "react";
import { paymentsAPI, serviceRecordsAPI } from "../api/api";

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showBill, setShowBill] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    recordNumber: "",
    amountPaid: "",
    paymentDate: new Date().toISOString().split("T")[0],
    paymentMethod: "cash",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [paymentsRes, recordsRes] = await Promise.all([
        paymentsAPI.getAll(),
        serviceRecordsAPI.getAll(),
      ]);
      setPayments(paymentsRes.data);
      setRecords(recordsRes.data.filter(r => r.Status === "completed"));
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
      await paymentsAPI.create(formData);
      setFormData({
        recordNumber: "",
        amountPaid: "",
        paymentDate: new Date().toISOString().split("T")[0],
        paymentMethod: "cash",
      });
      setShowForm(false);
      fetchData();
      alert("Payment recorded successfully!");
    } catch (error) {
      alert("Error recording payment: " + (error.response?.data?.message || error.message));
    }
  };

  const handleDelete = async (paymentNumber) => {
    if (window.confirm("Are you sure you want to delete this payment?")) {
      try {
        await paymentsAPI.delete(paymentNumber);
        fetchData();
        alert("Payment deleted successfully!");
      } catch (error) {
        alert("Error deleting payment: " + (error.response?.data?.message || error.message));
      }
    }
  };

  const handleGenerateBill = async (paymentNumber) => {
    try {
      const response = await paymentsAPI.generateBill(paymentNumber);
      setSelectedPayment(response.data);
      setShowBill(true);
    } catch (error) {
      alert("Error generating bill: " + (error.response?.data?.message || error.message));
    }
  };

  const handlePrintBill = () => {
    window.print();
  };

  if (loading) return <div className="text-center py-8">Loading payments...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Payment Management</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
        >
          {showForm ? "Cancel" : "+ Record Payment"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Record Payment</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Service Record</label>
              <select
                name="recordNumber"
                value={formData.recordNumber}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select a completed service record</option>
                {records.map((record) => (
                  <option key={record.RecordNumber} value={record.RecordNumber}>
                    Record #{record.RecordNumber} - {record.PlateNumber} ({record.ServiceName})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount Paid (RWF)</label>
              <input
                type="number"
                name="amountPaid"
                value={formData.amountPaid}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0"
                step="0.01"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
              <input
                type="date"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="cheque">Cheque</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
              >
                Record Payment
              </button>
            </div>
          </form>
        </div>
      )}

      {showBill && selectedPayment && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8 print:p-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900">SMARTPARK</h3>
            <p className="text-sm text-gray-600">Car Repair Payment Management System</p>
            <p className="text-sm text-gray-600 mt-2">Rubavu District, Western Province, Rwanda</p>
          </div>

          <div className="border-t-2 border-b-2 border-gray-300 py-4 mb-4">
            <h4 className="text-lg font-bold text-gray-900 mb-4">BILL OF SERVICE</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Bill Number:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.billNumber}</p>
              </div>
              <div>
                <p className="text-gray-600">Bill Date:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.billDate}</p>
              </div>
              <div>
                <p className="text-gray-600">Car Model:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.carModel}</p>
              </div>
              <div>
                <p className="text-gray-600">License Plate:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.carPlate}</p>
              </div>
              <div>
                <p className="text-gray-600">Driver Phone:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.driverPhone}</p>
              </div>
              <div>
                <p className="text-gray-600">Service:</p>
                <p className="font-semibold text-gray-900">{selectedPayment.serviceName}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300">
                  <th className="text-left py-2">Description</th>
                  <th className="text-right py-2">Amount (RWF)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-2">{selectedPayment.serviceName}</td>
                  <td className="text-right py-2">{parseFloat(selectedPayment.amountPaid).toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-6 text-sm border border-gray-200">
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>{parseFloat(selectedPayment.amountPaid).toLocaleString()} RWF</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t-2 border-gray-300 pt-2 mt-2">
              <span>Total Amount Paid:</span>
              <span>{parseFloat(selectedPayment.amountPaid).toLocaleString()} RWF</span>
            </div>
          </div>

          <div className="text-center text-sm text-gray-600 border-t-2 border-gray-300 pt-4">
            <p>Payment Date: {selectedPayment.paymentDate}</p>
            <p>Payment Method: {selectedPayment.paymentMethod}</p>
            <p className="mt-4 font-semibold">Thank you for your business!</p>
          </div>

          <div className="flex gap-4 mt-6 print:hidden">
            <button
              onClick={handlePrintBill}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
            >
              Print Bill
            </button>
            <button
              onClick={() => setShowBill(false)}
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-900 rounded-lg hover:bg-gray-400 font-medium transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">#</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Car Plate</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Service</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Amount (RWF)</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Method</th>
              <th className="text-left px-6 py-3 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.length > 0 ? (
              payments.map((payment) => (
                <tr key={payment.PaymentNumber} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium text-gray-900">{payment.PaymentNumber}</td>
                  <td className="px-6 py-3 text-gray-700">{payment.PlateNumber}</td>
                  <td className="px-6 py-3 text-gray-700">{payment.ServiceName}</td>
                  <td className="px-6 py-3 font-semibold text-green-700">{parseFloat(payment.AmountPaid).toLocaleString()}</td>
                  <td className="px-6 py-3 text-gray-700">{payment.PaymentDate}</td>
                  <td className="px-6 py-3 text-gray-700">{payment.PaymentMethod || "cash"}</td>
                  <td className="px-6 py-3 space-x-2">
                    <button
                      onClick={() => handleGenerateBill(payment.PaymentNumber)}
                      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm font-medium"
                    >
                      Bill
                    </button>
                    <button
                      onClick={() => handleDelete(payment.PaymentNumber)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-8 text-gray-500">
                  No payments recorded yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
