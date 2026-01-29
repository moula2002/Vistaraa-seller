import React, { useState } from "react";
import { 
  FiSearch, FiFilter, FiEye, FiTruck, 
  FiCheckCircle, FiXCircle, FiClock, FiDownload, FiChevronRight 
} from "react-icons/fi";

const initialOrders = [
  { id: "#ORD-1001", customer: "Rahul Kumar", product: "Premium T-Shirt", date: "24 May 2024", amount: 499, status: "Delivered", color: "bg-green-100 text-green-700" },
  { id: "#ORD-1002", customer: "Asha Devi", product: "Printed Mug", date: "25 May 2024", amount: 299, status: "Processing", color: "bg-blue-100 text-blue-700" },
  { id: "#ORD-1003", customer: "John Doe", product: "Business Cards", date: "26 May 2024", amount: 999, status: "Pending", color: "bg-yellow-100 text-yellow-700" },
  { id: "#ORD-1004", customer: "Priya Das", product: "Leather Diary", date: "26 May 2024", amount: 849, status: "Cancelled", color: "bg-red-100 text-red-700" },
  { id: "#ORD-1005", customer: "Vikram Singh", product: "Bluetooth Buds", date: "27 May 2024", amount: 1499, status: "Shipped", color: "bg-purple-100 text-purple-700" },
];

export default function Orders() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8">
        
        {/* HEADER: Mobile-friendly flex wrap */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Orders List</h1>
            <p className="text-xs md:text-sm text-gray-500">Manage and track customer purchases.</p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-xl transition-all shadow-sm text-sm">
            <FiDownload /> <span>Export</span>
          </button>
        </div>

        {/* QUICK STATS: 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {[
            { label: "Pending", val: "12", color: "text-yellow-600" },
            { label: "Processing", val: "08", color: "text-blue-600" },
            { label: "Shipped", val: "24", color: "text-purple-600" },
            { label: "Delivered", val: "142", color: "text-green-600" }
          ].map((stat, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-wider">{stat.label}</p>
              <h3 className={`text-lg md:text-xl font-bold ${stat.color}`}>{stat.val}</h3>
            </div>
          ))}
        </div>

        {/* FILTERS & SEARCH */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-transparent focus:border-purple-500 rounded-xl outline-none transition-all text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select className="flex-1 md:w-40 px-3 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm text-gray-600 outline-none">
              <option>All Status</option>
              <option>Pending</option>
              <option>Delivered</option>
            </select>
            <button className="p-2.5 bg-gray-50 border border-transparent rounded-xl text-gray-600">
              <FiFilter />
            </button>
          </div>
        </div>

        {/* MOBILE LIST VIEW (Visible only on small screens) */}
        <div className="md:hidden space-y-3">
          {initialOrders.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm active:scale-[0.98] transition-transform">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm font-bold text-gray-800">{order.id}</p>
                  <p className="text-xs text-gray-500">{order.date}</p>
                </div>
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${order.color}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-700 font-medium">{order.customer}</p>
                  <p className="text-xs text-purple-600 font-semibold">₹{order.amount}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FiEye size={16} /></button>
                  <button className="p-2 bg-purple-50 text-purple-600 rounded-lg"><FiTruck size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE VIEW (Hidden on mobile) */}
        <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-bold">Order / Product</th>
                <th className="px-6 py-4 font-bold">Customer</th>
                <th className="px-6 py-4 font-bold">Amount</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {initialOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-800 text-sm">{order.id}</p>
                    <p className="text-[10px] text-gray-400">{order.date}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                  <td className="px-6 py-4 font-bold text-gray-800 text-sm">₹{order.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${order.color}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><FiEye /></button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"><FiTruck /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION: Full width on mobile */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100">
          <p className="text-xs text-gray-500 order-2 sm:order-1">Showing 5 of 142 orders</p>
          <div className="flex gap-2 w-full sm:w-auto order-1 sm:order-2">
            <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600">Prev</button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-md">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}