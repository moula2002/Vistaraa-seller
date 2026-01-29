import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  FiHome, 
  FiPackage, 
  FiPlusCircle, 
  FiEdit, 
  FiShoppingCart,
  FiUsers,
  FiUser,
  FiSettings,
  FiChevronRight,
  FiTrendingUp,
  FiMenu,
  FiX
} from "react-icons/fi";

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const navItems = [
    { path: "/", label: "Dashboard", icon: <FiHome /> },
    { path: "/products", label: "Products", icon: <FiPackage /> },
    { path: "/products/add", label: "Add Product", icon: <FiPlusCircle /> },
    { path: "/products/edit", label: "Edit Products", icon: <FiEdit /> },
    { path: "/orders", label: "Orders", icon: <FiShoppingCart /> },
    { path: "/customers", label: "Customers", icon: <FiUsers /> },
    { path: "/profile", label: "Profile", icon: <FiUser /> },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button 
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-3 bg-gray-900 text-white rounded-xl md:hidden shadow-lg border border-gray-700"
      >
        {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Main Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-40 w-72 h-screen bg-[#0f172a] text-white
        transition-transform duration-300 ease-in-out border-r border-gray-800 flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}>
        
        {/* Subtle Background Glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Header Section */}
        <div className="p-6 relative z-10">
          <div className="flex items-center space-x-3 mt-8 md:mt-0">
            <div className="p-2.5 bg-gradient-to-br from-purple-600 to-blue-500 rounded-xl shadow-lg shadow-purple-500/20">
              <FiTrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Seller Panel
              </h2>
              <p className="text-[10px] uppercase tracking-[2px] text-gray-500 font-bold">Administration</p>
            </div>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="flex-1 px-4 overflow-y-auto custom-scrollbar relative z-10">
          <div className="mb-4 px-2">
            <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest">Main Menu</p>
          </div>
          
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex items-center justify-between p-3.5 rounded-xl transition-all duration-200 group
                      ${isActive 
                        ? 'bg-gradient-to-r from-purple-600/15 to-transparent border-l-2 border-purple-500 text-white' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`
                        transition-colors duration-200
                        ${isActive ? 'text-purple-400' : 'group-hover:text-white'}
                      `}>
                        {item.icon}
                      </div>
                      <span className="font-medium text-sm leading-none">
                        {item.label}
                      </span>
                    </div>
                    
                    <FiChevronRight className={`
                      w-4 h-4 transition-all duration-200
                      ${isActive ? 'opacity-100 translate-x-0 text-purple-400' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}
                    `} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Profile Section */}
        <div className="p-4 mt-auto border-t border-gray-800/50 bg-gray-900/30 relative z-10">
          <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-400 flex items-center justify-center text-white font-bold shadow-inner">
                S
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0f172a] rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate text-gray-200">Seller Name</p>
              <p className="text-xs text-gray-500 truncate">Online</p>
            </div>
            <FiSettings className="w-4 h-4 text-gray-500 group-hover:rotate-90 transition-transform duration-500" />
          </div>
        </div>
      </aside>
    </>
  );
}