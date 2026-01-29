import React, { useState, useEffect } from "react";
import { 
  FiPackage, FiDollarSign, FiTag, FiImage, 
  FiUploadCloud, FiSave, FiX, FiTrash2, FiAlertCircle 
} from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams(); // URL-லிருந்து product ID எடுக்க
  const navigate = useNavigate();

  // இதைப் பின்னர் உங்கள் API-யுடன் இணைக்கலாம்
  const [productData, setProductData] = useState({
    name: "Premium Cotton T-Shirt",
    description: "This is a high-quality cotton t-shirt with a premium finish. Perfect for casual wear.",
    price: 499,
    stock: 45,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=60"
  });

  const [previewImage, setPreviewImage] = useState(productData.image);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    // Update logic here
    alert("Product Updated Successfully!");
    navigate("/products");
  };

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        
        {/* HEADER & ACTIONS */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Edit Product</h1>
            <p className="text-sm text-gray-500">Update your product information and stock levels.</p>
          </div>
          <button 
            onClick={() => confirm("Are you sure you want to delete this product?")}
            className="flex items-center justify-center gap-2 bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 px-5 py-2.5 rounded-xl transition-all"
          >
            <FiTrash2 /> <span>Delete Product</span>
          </button>
        </div>

        <form onSubmit={handleUpdate} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Main Info */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                <FiPackage className="text-purple-600" /> Basic Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input 
                    type="text" 
                    value={productData.name}
                    onChange={(e) => setProductData({...productData, name: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    rows="6"
                    value={productData.description}
                    onChange={(e) => setProductData({...productData, description: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all resize-none"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                <FiDollarSign className="text-green-600" /> Inventory & Pricing
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                  <input 
                    type="number" 
                    value={productData.price}
                    onChange={(e) => setProductData({...productData, price: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all font-bold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock Level</label>
                  <input 
                    type="number" 
                    value={productData.stock}
                    onChange={(e) => setProductData({...productData, stock: e.target.value})}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
                  />
                </div>
              </div>
              {productData.stock < 10 && (
                <div className="mt-4 flex items-center gap-2 text-orange-600 bg-orange-50 p-3 rounded-lg text-xs">
                  <FiAlertCircle /> <span>This product is running low on stock!</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Media & Save */}
          <div className="space-y-6">
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                <FiImage className="text-blue-600" /> Product Image
              </h2>
              
              <div className="relative group">
                <img 
                  src={previewImage} 
                  alt="Preview" 
                  className="rounded-2xl w-full h-52 object-cover border border-gray-100 shadow-inner" 
                />
                <label className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl cursor-pointer backdrop-blur-[2px]">
                  <FiUploadCloud size={24} />
                  <span className="text-xs mt-2">Change Image</span>
                  <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                </label>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800">
                <FiTag className="text-orange-600" /> Category
              </h2>
              <select 
                value={productData.category}
                onChange={(e) => setProductData({...productData, category: e.target.value})}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all appearance-none cursor-pointer"
              >
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion</option>
                <option value="gifts">Gifts</option>
              </select>
            </div>

            <div className="sticky bottom-4 space-y-3">
              <button 
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-purple-200 transition-all flex items-center justify-center gap-2"
              >
                <FiSave /> Save Changes
              </button>
              <button 
                type="button"
                onClick={() => navigate("/products")}
                className="w-full bg-white border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}