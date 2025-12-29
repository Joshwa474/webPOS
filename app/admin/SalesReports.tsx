'use client';

import * as XLSX from 'xlsx';
import { Download, TrendingUp, ShoppingBag, Calendar } from 'lucide-react';

interface SalesReportData {
  totalSales: number;
  totalOrders: number;
  salesByDate: { date: string; amount: number; count: number }[];
  topProducts: { name: string; quantity: number; revenue: number }[];
}

export default function SalesReports({ data }: { data: SalesReportData }) {
  const exportToExcel = () => {
    const wb = XLSX.utils.book_new();

    // Summary Sheet
    const summaryData = [
      { Metric: 'Total Sales', Value: data.totalSales },
      { Metric: 'Total Orders', Value: data.totalOrders },
      { Metric: 'Generated At', Value: new Date().toLocaleString() }
    ];
    const wsSummary = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, wsSummary, "Summary");

    // Daily Sales Sheet
    const wsDaily = XLSX.utils.json_to_sheet(data.salesByDate);
    XLSX.utils.book_append_sheet(wb, wsDaily, "Daily Sales");

    // Top Products Sheet
    const wsProducts = XLSX.utils.json_to_sheet(data.topProducts);
    XLSX.utils.book_append_sheet(wb, wsProducts, "Top Products");

    XLSX.writeFile(wb, `Sales_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Sales Reports</h2>
        <button
          onClick={exportToExcel}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700"
        >
          <Download size={18} />
          Export to Excel
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-orange-100 p-3 text-orange-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <h3 className="text-2xl font-bold text-gray-900">₹{data.totalSales.toFixed(2)}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-blue-100 p-3 text-blue-600">
              <ShoppingBag size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Orders</p>
              <h3 className="text-2xl font-bold text-gray-900">{data.totalOrders}</h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-full bg-purple-100 p-3 text-purple-600">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Days Active</p>
              <h3 className="text-2xl font-bold text-gray-900">{data.salesByDate.length}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Daily Sales Table */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-gray-900">Recent Daily Sales</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="border-b bg-gray-50 text-xs uppercase text-gray-700">
                <tr>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2 text-center">Orders</th>
                  <th className="px-4 py-2 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.salesByDate.slice(0, 5).map((day, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium text-gray-900">{day.date}</td>
                    <td className="px-4 py-2 text-center">{day.count}</td>
                    <td className="px-4 py-2 text-right text-gray-900">₹{day.amount.toFixed(2)}</td>
                  </tr>
                ))}
                {data.salesByDate.length === 0 && (
                  <tr><td colSpan={3} className="px-4 py-2 text-center">No data available</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products Table */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-gray-900">Top Selling Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="border-b bg-gray-50 text-xs uppercase text-gray-700">
                <tr>
                  <th className="px-4 py-2">Product</th>
                  <th className="px-4 py-2 text-center">Sold</th>
                  <th className="px-4 py-2 text-right">Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.topProducts.slice(0, 5).map((product, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium text-gray-900">{product.name}</td>
                    <td className="px-4 py-2 text-center">{product.quantity}</td>
                    <td className="px-4 py-2 text-right text-gray-900">₹{product.revenue.toFixed(2)}</td>
                  </tr>
                ))}
                {data.topProducts.length === 0 && (
                  <tr><td colSpan={3} className="px-4 py-2 text-center">No data available</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
