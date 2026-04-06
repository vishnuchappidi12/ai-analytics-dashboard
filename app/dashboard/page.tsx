"use client";

import SalesChart from "@/components/charts/SalesChart";
import AiInsights from "@/components/dashboard/AiInsights";

export default function Dashboard() {
  const data = [
    { name: "Jan", sales: 120 },
    { name: "Feb", sales: 210 },
    { name: "Mar", sales: 170 },
    { name: "Apr", sales: 300 },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Dashboard 📊
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Total Sales</p>
          <h2 className="text-2xl font-bold">₹800</h2>
        </div>

        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Growth</p>
          <h2 className="text-2xl font-bold">+25%</h2>
        </div>

        <div className="p-4 bg-white rounded-xl shadow">
          <p className="text-gray-500">Users</p>
          <h2 className="text-2xl font-bold">120</h2>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Sales Trend</h2>
        <SalesChart data={data} />
      </div>

      {/* AI Insights */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">AI Insights</h2>
        <AiInsights data={data} />
      </div>

    </div>
  );
}