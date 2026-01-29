import React, { useState } from "react";
import { 
  FiSearch, FiFilter, FiPlus, FiEdit2, 
  FiTrash2, FiEye, FiMoreVertical 
} from "react-icons/fi";

// Sample Data
const initialProducts = [
  { id: 1, name: "Premium Cotton T-Shirt", category: "Apparel", price: 499, stock: 45, status: "In Stock", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60" },
  { id: 2, name: "Customized Coffee Mug", category: "Gifts", price: 299, stock: 12, status: "Low Stock", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60" },
  { id: 3, name: "Leather Diary 2024", category: "Stationary", price: 899, stock: 0, status: "Out of Stock", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=60" },
  { id: 4, name: "Wireless Bluetooth Earbuds", category: "Electronics", price: 1499, stock: 28, status: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60" },
];

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Products Management</h1>
            <p className="text-sm text-gray-500">Manage your inventory and product listings.</p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-purple-200">
            <FiPlus /> <span>Add New Product</span>
          </button>
        </div>

        {/* SEARCH & FILTER BAR */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by product name..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all text-gray-600">
              <FiFilter /> <span>Filters</span>
            </button>
            <select className="px-4 py-2.5 border border-gray-200 rounded-xl bg-white text-gray-600 outline-none focus:border-purple-500">
              <option>All Categories</option>
              <option>Apparel</option>
              <option>Electronics</option>
              <option>Gifts</option>
            </select>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {initialProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
              
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-gray-600 hover:text-purple-600 shadow-sm"><FiEdit2 size={16} /></button>
                   <button className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 hover:bg-red-50 shadow-sm"><FiTrash2 size={16} /></button>
                </div>
                <div className={`absolute bottom-3 left-3 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                  product.status === "In Stock" ? "bg-green-500 text-white" : 
                  product.status === "Low Stock" ? "bg-orange-500 text-white" : "bg-red-500 text-white"
                }`}>
                  {product.status}
                </div>
              </div>

              {/* Product Details */}
              <div className="p-5">
                <p className="text-[10px] text-purple-600 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="font-bold text-gray-800 mb-2 truncate">{product.name}</h3>
                
                <div className="flex items-center justify-between mt-4">
                  <div>
                    <p className="text-xs text-gray-400">Price</p>
                    <p className="text-lg font-bold text-gray-900">₹{product.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Stock</p>
                    <p className={`text-sm font-semibold ${product.stock < 15 ? 'text-red-500' : 'text-gray-700'}`}>
                      {product.stock} units
                    </p>
                  </div>
                </div>

                <button className="w-full mt-5 py-2.5 flex items-center justify-center gap-2 border-2 border-gray-100 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 hover:border-gray-200 transition-all">
                  <FiEye /> View Details
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}