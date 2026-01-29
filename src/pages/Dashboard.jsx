import React from "react";
import {
  FiUsers,
  FiShoppingBag,
  FiDollarSign,
  FiPackage,
  FiArrowUpRight,
  FiChevronRight,
} from "react-icons/fi";

// சமீபத்திய ஆர்டர்கள் தரவு
const recentOrders = [
  { id: "#1001", customer: "Rahul Kumar", product: "Custom T-Shirt", amount: "₹499", status: "Delivered", color: "bg-green-100 text-green-700" },
  { id: "#1002", customer: "Asha Devi", product: "Printed Mug", amount: "₹299", status: "Pending", color: "bg-yellow-100 text-yellow-700" },
  { id: "#1003", customer: "John Doe", product: "Business Cards", amount: "₹999", status: "Cancelled", color: "bg-red-100 text-red-700" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      
      {/* TOP HEADER AREA */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 p-4 md:px-8">
        <div className="flex flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 tracking-tight">Seller Dashboard</h1>
            <p className="hidden sm:block text-xs md:text-sm text-gray-500 font-medium">Welcome back, here is your store overview.</p>
          </div>
          <div className="flex items-center gap-2">
             <span className="flex items-center gap-1.5 text-[10px] md:text-xs font-bold px-3 py-1.5 bg-green-50 text-green-600 rounded-xl border border-green-100">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Shop Active
             </span>
          </div>
        </div>
      </header>

      <main className="p-4 md:p-8">
        
        {/* ================= STATS CARDS ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">

          {/* TOTAL SALES */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-green-50 w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-green-600 mb-4">
              <FiDollarSign size={22} />
            </div>
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-wider">Total Sales</p>
            <div className="flex items-center justify-between mt-1">
              <h2 className="text-lg md:text-2xl font-black text-gray-800">₹1.2L</h2>
              <span className="text-[10px] md:text-xs font-bold text-green-500 flex items-center gap-0.5">
                +12% <FiArrowUpRight />
              </span>
            </div>
          </div>

          {/* TOTAL ORDERS */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-blue-50 w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
              <FiShoppingBag size={22} />
            </div>
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-wider">Orders</p>
            <div className="flex items-center justify-between mt-1">
              <h2 className="text-lg md:text-2xl font-black text-gray-800">320</h2>
              <span className="text-[10px] md:text-xs font-bold text-blue-500 flex items-center gap-0.5">
                +5% <FiArrowUpRight />
              </span>
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-purple-50 w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-purple-600 mb-4">
              <FiPackage size={22} />
            </div>
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-wider">Items</p>
            <h2 className="text-lg md:text-2xl font-black text-gray-800 mt-1">85</h2>
          </div>

          {/* CUSTOMERS */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
            <div className="bg-orange-50 w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-orange-600 mb-4">
              <FiUsers size={22} />
            </div>
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase tracking-wider">Users</p>
            <div className="flex items-center justify-between mt-1">
              <h2 className="text-lg md:text-2xl font-black text-gray-800">1.2K</h2>
              <span className="text-[10px] md:text-xs font-bold text-orange-500 flex items-center gap-0.5">
                +18% <FiArrowUpRight />
              </span>
            </div>
          </div>
        </div>

        {/* ================= RECENT ORDERS SECTION ================= */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              Recent Orders 
              <span className="text-xs font-normal text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">Today</span>
            </h2>
            <button className="text-xs font-bold text-purple-600 hover:bg-purple-50 px-3 py-2 rounded-xl transition-all">View All</button>
          </div>

          {/* MOBILE LIST (md:hidden) */}
          <div className="md:hidden divide-y divide-gray-50">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${order.color.split(' ')[0]} flex items-center justify-center`}>
                    <FiShoppingBag className={order.color.split(' ')[1]} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{order.customer}</p>
                    <p className="text-[11px] text-gray-500 font-medium">{order.product}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-gray-800">{order.amount}</p>
                  <p className={`text-[10px] font-bold uppercase ${order.color.split(' ')[1]}`}>{order.status}</p>
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP TABLE (hidden md:block) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-gray-400 uppercase text-[11px] font-bold tracking-widest">
                  <th className="px-8 py-4">Order ID</th>
                  <th className="px-8 py-4">Customer</th>
                  <th className="px-8 py-4">Product</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-5 font-bold text-gray-800 text-sm">{order.id}</td>
                    <td className="px-8 py-5 text-sm font-semibold text-gray-600">{order.customer}</td>
                    <td className="px-8 py-5 text-sm text-gray-500 font-medium">{order.product}</td>
                    <td className="px-8 py-5 font-black text-gray-800 text-sm">{order.amount}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${order.color}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button className="p-2 text-gray-400 group-hover:text-purple-600 group-hover:bg-purple-50 rounded-lg transition-all">
                        <FiChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}