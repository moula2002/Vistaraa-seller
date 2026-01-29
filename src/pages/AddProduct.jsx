import React, { useState } from "react";
import { 
  FiPackage, FiDollarSign, FiTag, 
  FiImage, FiUploadCloud, FiCheckCircle, FiX 
} from "react-icons/fi";

export default function AddProduct() {
  const [dragActive, setDragActive] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  // Simple handle for image upload preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
          <p className="text-sm text-gray-500">Create a new listing for your store inventory.</p>
        </div>

        <form className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Basic Info */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* PRODUCT DETAILS CARD */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FiPackage className="text-purple-600" /> General Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Premium Cotton T-Shirt"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    rows="5"
                    placeholder="Describe your product features, material, etc."
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all resize-none"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* PRICING & INVENTORY CARD */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FiDollarSign className="text-green-600" /> Pricing & Stock
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Base Price (₹)</label>
                  <input 
                    type="number" 
                    placeholder="0.00"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 100"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Media & Categories */}
          <div className="space-y-6">
            
            {/* IMAGE UPLOAD CARD */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FiImage className="text-blue-600" /> Product Media
              </h2>
              
              <div 
                className={`relative border-2 border-dashed rounded-2xl p-4 transition-all flex flex-col items-center justify-center min-h-[200px] 
                ${previewImage ? 'border-purple-500 bg-purple-50/30' : 'border-gray-200 hover:border-purple-400 bg-gray-50'}`}
              >
                {previewImage ? (
                  <div className="relative w-full h-full">
                    <img src={previewImage} alt="Preview" className="rounded-xl w-full h-40 object-cover" />
                    <button 
                      onClick={() => setPreviewImage(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                ) : (
                  <>
                    <FiUploadCloud className="text-gray-400 mb-2" size={32} />
                    <p className="text-xs text-gray-500 text-center">Click or Drag image here</p>
                    <input 
                      type="file" 
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                      onChange={handleImageChange}
                      accept="image/*"
                    />
                  </>
                )}
              </div>
            </div>

            {/* CATEGORY CARD */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FiTag className="text-orange-600" /> Organization
              </h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-purple-500 transition-all appearance-none cursor-pointer">
                  <option value="">Select Category</option>
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="gifts">Gifts</option>
                  <option value="home">Home Decor</option>
                </select>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-3 mt-4">
              <button 
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-purple-200 transition-all flex items-center justify-center gap-2"
              >
                <FiCheckCircle /> Publish Product
              </button>
              <button 
                type="button"
                className="w-full bg-white border border-gray-200 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-all"
              >
                Save as Draft
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}