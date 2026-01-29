import React, { useState } from "react";
import { 
  FiUser, FiMail, FiPhone, FiMapPin, 
  FiCamera, FiShield, FiBell, FiCheckCircle, FiGlobe 
} from "react-icons/fi";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="min-h-screen bg-gray-50 md:ml-72 transition-all duration-300">
      <div className="p-4 md:p-8 max-w-5xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="text-sm text-gray-500">Manage your personal information and store settings.</p>
        </div>

        {/* PROFILE BANNER & AVATAR */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="h-32 bg-gradient-to-r from-purple-600 to-blue-500"></div>
          <div className="px-8 pb-8">
            <div className="relative -top-12 flex flex-col md:flex-row md:items-end gap-5">
              <div className="relative group">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moula" 
                  alt="Profile" 
                  className="w-32 h-32 rounded-3xl border-4 border-white bg-white shadow-md object-cover"
                />
                <label className="absolute bottom-2 right-2 p-2 bg-purple-600 text-white rounded-xl cursor-pointer hover:bg-purple-700 transition-all shadow-lg">
                  <FiCamera size={18} />
                  <input type="file" className="hidden" />
                </label>
              </div>
              <div className="md:mb-2">
                <h2 className="text-2xl font-bold text-gray-800">Moula Ahmed</h2>
                <p className="text-gray-500 flex items-center gap-2 text-sm font-medium">
                  <FiGlobe className="text-purple-500" /> Vistaraa Seller Hub
                </p>
              </div>
            </div>

            {/* TABS MENU */}
            <div className="flex items-center gap-6 border-b border-gray-100 mt-2">
              {["general", "security", "notifications"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold capitalize transition-all relative ${
                    activeTab === tab ? "text-purple-600" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-purple-600 rounded-t-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* TAB CONTENT: GENERAL */}
        {activeTab === "general" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <FiUser className="text-purple-600" /> Account Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Full Name</label>
                    <input type="text" defaultValue="Moula Ahmed" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Display Name</label>
                    <input type="text" defaultValue="Moula Designs" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input type="email" defaultValue="moula@example.com" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                    <input type="text" defaultValue="+91 98765 43210" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <FiMapPin className="text-red-500" /> Business Location
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Street Address</label>
                    <input type="text" defaultValue="123, Vistaraa Tech Street" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <input type="text" defaultValue="Chennai" placeholder="City" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                    <input type="text" defaultValue="Tamil Nadu" placeholder="State" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all" />
                    <input type="text" defaultValue="600001" placeholder="Zip" className="px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:border-purple-500 transition-all col-span-2 md:col-span-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* SIDEBAR INFO */}
            <div className="space-y-6">
              <div className="bg-purple-600 p-6 rounded-3xl text-white shadow-lg shadow-purple-200">
                <h4 className="font-bold text-lg mb-2">Store Status</h4>
                <p className="text-purple-100 text-sm mb-4">Your store is currently verified and active.</p>
                <div className="flex items-center gap-2 bg-white/20 p-3 rounded-2xl">
                   <FiCheckCircle />
                   <span className="font-bold">Verified Partner</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                 <button className="w-full bg-gray-900 text-white font-bold py-3.5 rounded-2xl hover:bg-gray-800 transition-all mb-3">
                    Save Changes
                 </button>
                 <button className="w-full bg-white border border-gray-200 text-gray-600 font-bold py-3.5 rounded-2xl hover:bg-gray-50 transition-all">
                    Discard
                 </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: SECURITY (Simple Placeholder) */}
        {activeTab === "security" && (
           <div className="bg-white p-12 rounded-3xl border border-gray-100 text-center">
              <FiShield size={48} className="mx-auto text-purple-600 mb-4" />
              <h3 className="text-xl font-bold text-gray-800">Password & Security</h3>
              <p className="text-gray-500 mt-2 mb-6">Manage your account security and two-factor authentication.</p>
              <button className="bg-purple-600 text-white px-8 py-3 rounded-2xl font-bold">Change Password</button>
           </div>
        )}
      </div>
    </div>
  );
}