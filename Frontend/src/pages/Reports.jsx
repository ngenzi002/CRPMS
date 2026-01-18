import React, { useState, useEffect } from "react";
import { paymentsAPI } from "../api/api";

const Reports = () => {
  const [reportDate, setReportDate] = useState(new Date().toISOString().split("T")[0]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allPayments, setAllPayments] = useState([]);

  useEffect(() => {
    fetchAllPayments();
  }, []);

  const fetchAllPayments = async () => {
    try {
      const response = await paymentsAPI.getAll();
      setAllPayments(response.data);
    } catch (error) {
      console.error("Error fetching payments:", error);
    }
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await paymentsAPI.getDailyReport(reportDate);
      setReport(response.data);
    } catch (error) {
      console.error("Error generating report:", error);
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  const calculateStats = () => {
    const groupedByService = {};
    let totalAmount = 0;

    allPayments.forEach((payment) => {
      const serviceName = payment.ServiceName;
      if (!groupedByService[serviceName]) {
        groupedByService[serviceName] = {
          count: 0,
          amount: 0,
        };
      }
      groupedByService[serviceName].count += 1;
      groupedByService[serviceName].amount += parseFloat(payment.AmountPaid || 0);
      totalAmount += parseFloat(payment.AmountPaid || 0);
    });

    return { groupedByService, totalAmount };
  };

  const stats = calculateStats();

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
          <p className="text-gray-600 text-sm font-medium mb-2">Total Payments</p>
          <div className="text-3xl font-bold text-blue-600">{allPayments.length}</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
          <p className="text-gray-600 text-sm font-medium mb-2">Total Revenue (RWF)</p>
          <div className="text-3xl font-bold text-green-600">{(stats.totalAmount / 1000000).toFixed(1)}M</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
          <p className="text-gray-600 text-sm font-medium mb-2">Services Offered</p>
          <div className="text-3xl font-bold text-purple-600">{Object.keys(stats.groupedByService).length}</div>
        </div>
      </div>

      {/* Daily Report Generator */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Daily Report</h3>
        <form onSubmit={handleGenerateReport} className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
            <input
              type="date"
              value={reportDate}
              onChange={(e) => setReportDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition disabled:opacity-70"
          >
            {loading ? "Generating..." : "Generate Report"}
          </button>
        </form>
      </div>

      {/* Daily Report Results */}
      {report && (
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 print:p-4">
          <div className="flex justify-between items-start mb-6 print:hidden">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Daily Report</h3>
              <p className="text-gray-600 text-sm">Date: {report.date}</p>
            </div>
            <button
              onClick={handlePrintReport}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
            >
              Print Report
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6 print:gap-2">
            <div className="bg-blue-50 p-4 rounded border border-blue-200">
              <p className="text-gray-600 text-sm font-medium">Total Transactions</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">{report.totalPayments}</p>
            </div>
            <div className="bg-green-50 p-4 rounded border border-green-200">
              <p className="text-gray-600 text-sm font-medium">Total Amount (RWF)</p>
              <p className="text-2xl font-bold text-green-600 mt-2">{parseFloat(report.totalAmount).toLocaleString()}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded border border-purple-200">
              <p className="text-gray-600 text-sm font-medium">Average Transaction</p>
              <p className="text-2xl font-bold text-purple-600 mt-2">
                {report.totalPayments > 0 ? (report.totalAmount / report.totalPayments).toFixed(0) : 0}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Record #</th>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Car Plate</th>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Model</th>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Service</th>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Driver Phone</th>
                  <th className="text-right px-6 py-3 font-semibold text-gray-700">Amount (RWF)</th>
                  <th className="text-left px-6 py-3 font-semibold text-gray-700">Time</th>
                </tr>
              </thead>
              <tbody>
                {report.payments.length > 0 ? (
                  report.payments.map((payment, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-3 text-gray-900">{payment.RecordNumber}</td>
                      <td className="px-6 py-3 font-medium text-gray-900">{payment.PlateNumber}</td>
                      <td className="px-6 py-3 text-gray-700">{payment.Model}</td>
                      <td className="px-6 py-3 text-gray-700">{payment.ServiceName}</td>
                      <td className="px-6 py-3 text-gray-700">{payment.DriverPhone}</td>
                      <td className="px-6 py-3 text-right font-semibold text-green-700">{parseFloat(payment.AmountPaid).toLocaleString()}</td>
                      <td className="px-6 py-3 text-gray-700">{payment.PaymentDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-6 text-gray-500">
                      No payments for this date
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Service Statistics */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Service Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Service Name</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Transactions</th>
                <th className="text-right px-6 py-3 font-semibold text-gray-700">Total Revenue (RWF)</th>
                <th className="text-right px-6 py-3 font-semibold text-gray-700">Avg Revenue (RWF)</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(stats.groupedByService).length > 0 ? (
                Object.entries(stats.groupedByService).map(([service, data]) => (
                  <tr key={service} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium text-gray-900">{service}</td>
                    <td className="px-6 py-3 text-gray-700">{data.count}</td>
                    <td className="px-6 py-3 text-right font-semibold text-green-700">
                      {parseFloat(data.amount).toLocaleString()}
                    </td>
                    <td className="px-6 py-3 text-right text-gray-700">
                      {data.count > 0 ? (data.amount / data.count).toFixed(0) : 0}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">
                    No service data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
