import React, { useState } from "react";
import { 
  FiSearch, FiFilter, FiMail, FiPhone, 
  FiUserPlus, FiMoreVertical, FiDownload, FiStar 
} from "react-icons/fi";

const initialCustomers = [
  { id: 1, name: "Rahul Kumar", email: "rahul@example.com", phone: "+91 98765 43210", totalOrders: 12, spent: "₹14,500", status: "Active", joinDate: "12 Jan 2024", color: "bg-green-100 text-green-700" },
  { id: 2, name: "Asha Devi", email: "asha.d@example.com", phone: "+91 87654 32109", totalOrders: 5, spent: "₹4,200", status: "Active", joinDate: "05 Feb 2024", color: "bg-green-100 text-green-700" },
  { id: 3, name: "John Doe", email: "john@test.com", phone: "+91 76543 21098", totalOrders: 28, spent: "₹42,000", status: "VIP", joinDate: "20 Nov 2023", color: "bg-purple-100 text-purple-700" },
  { id: 4, name: "Priya Das", email: "priya@domain.com", phone: "+91 65432 10987", totalOrders: 0, spent: "₹0", status: "New", joinDate: "28 May 2024", color: "bg-blue-100 text-blue-700" },
  { id: 5, name: "Suresh Raina", email: "suresh@example.com", phone: "+91 99887 76655", totalOrders: 15, spent: "₹18,900", status: "Inactive", joinDate: "15 Mar 2024", color: "bg-gray-100 text-gray-600" },
];

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800">Customers Directory</h1>
            <p className="text-xs md:text-sm text-gray-500">Manage your store's customer base.</p>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-semibold">
              <FiDownload /> <span>Export</span>
            </button>
            <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md shadow-purple-200">
              <FiUserPlus /> <span>Add</span>
            </button>
          </div>
        </div>

        {/* SEARCH & FILTER */}
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-transparent focus:border-purple-500 rounded-xl outline-none transition-all text-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-50 text-gray-600 rounded-xl text-sm">
            <FiFilter /> Filter
          </button>
        </div>

        {/* MOBILE CARDS VIEW (md:hidden) */}
        <div className="md:hidden space-y-4">
          {initialCustomers.map((customer) => (
            <div key={customer.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                    {customer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{customer.name}</h3>
                    <p className="text-xs text-gray-500">{customer.email}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${customer.color}`}>
                  {customer.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-3 border-y border-gray-50 mb-4">
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Orders</p>
                  <p className="text-sm font-bold text-gray-700">{customer.totalOrders}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">Spent</p>
                  <p className="text-sm font-bold text-purple-600">{customer.spent}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg flex justify-center hover:bg-purple-50 hover:text-purple-600 transition-all"><FiMail size={18} /></button>
                <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg flex justify-center hover:bg-blue-50 hover:text-blue-600 transition-all"><FiPhone size={18} /></button>
                <button className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg flex justify-center"><FiMoreVertical size={18} /></button>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP TABLE VIEW (hidden md:block) */}
        <div className="hidden md:block bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-bold">Customer</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Orders</th>
                <th className="px-6 py-4 font-bold">Total Spent</th>
                <th className="px-6 py-4 font-bold">Joined</th>
                <th className="px-6 py-4 font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {initialCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-xs">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{customer.name}</p>
                        <p className="text-[11px] text-gray-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide ${customer.color}`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{customer.totalOrders}</td>
                  <td className="px-6 py-4 font-bold text-gray-800 text-sm">{customer.spent}</td>
                  <td className="px-6 py-4 text-xs text-gray-500">{customer.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-2 text-gray-400 hover:text-purple-600"><FiMail size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-blue-600"><FiPhone size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100">
          <p className="text-xs text-gray-500">Showing 5 of 1,240 customers</p>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600">Previous</button>
            <button className="flex-1 sm:px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-md">Next</button>
          </div>
        </div>

      </div>
    </div>
  );
}