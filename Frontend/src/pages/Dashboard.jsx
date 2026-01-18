import React, { useEffect, useState } from "react";
import { carsAPI, serviceRecordsAPI, paymentsAPI } from "../api/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalCars: 0,
    totalRecords: 0,
    totalPayments: 0,
    totalRevenue: 0,
  });
  const [recentPayments, setRecentPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [carsRes, recordsRes, paymentsRes] = await Promise.all([
        carsAPI.getAll(),
        serviceRecordsAPI.getAll(),
        paymentsAPI.getAll(),
      ]);

      const totalRevenue = paymentsRes.data.reduce((sum, payment) => sum + parseFloat(payment.AmountPaid || 0), 0);

      setStats({
        totalCars: carsRes.data.length,
        totalRecords: recordsRes.data.length,
        totalPayments: paymentsRes.data.length,
        totalRevenue: totalRevenue,
      });

      setRecentPayments(paymentsRes.data.slice(0, 5));
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      label: "Total Cars",
      value: stats.totalCars,
      color: "text-blue-600",
    },
    {
      label: "Service Records",
      value: stats.totalRecords,
      color: "text-green-600",
    },
    {
      label: "Payments Processed",
      value: stats.totalPayments,
      color: "text-purple-600",
    },
    {
      label: "Total Revenue (RWF)",
      value: `${(stats.totalRevenue / 1000).toFixed(1)}K`,
      color: "text-red-600",
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition">
            <p className="text-gray-600 text-sm font-medium mb-2">{card.label}</p>
            <div className={`text-3xl font-bold ${card.color}`}>{card.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Payments */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Recent Payments</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Payment #</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Car Plate</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Service</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Amount (RWF)</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.length > 0 ? (
                recentPayments.map((payment) => (
                  <tr key={payment.PaymentNumber} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-3 text-gray-900">{payment.PaymentNumber}</td>
                    <td className="px-6 py-3 text-gray-900 font-medium">{payment.PlateNumber}</td>
                    <td className="px-6 py-3 text-gray-700">{payment.ServiceName}</td>
                    <td className="px-6 py-3 text-green-700 font-semibold">{payment.AmountPaid}</td>
                    <td className="px-6 py-3 text-gray-700">{payment.PaymentDate}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-500">
                    No payments yet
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

export default Dashboard;
