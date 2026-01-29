import { motion, AnimatePresence } from "framer-motion";
import { 
  FiBell, FiUser, FiSearch, FiChevronDown,
  FiLogOut, FiSettings, FiX, FiMoon, FiSun
} from "react-icons/fi";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  const navigate = useNavigate();

  const [notifications] = useState([
    { id: 1, text: "New order received", time: "2 min ago", read: false },
    { id: 2, text: "Product out of stock", time: "1 hour ago", read: false },
    { id: 3, text: "Customer review received", time: "3 hours ago", read: true },
  ]);

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [theme]);

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <>
      {/* CHANGED: 'sticky' to 'fixed'. 
        'top-0' and 'w-full' ensures it stays at the top.
        'md:pl-72' ensures it doesn't cover the sidebar content.
      */}
      <nav className="fixed top-0 left-0 right-0 z-30 h-16 md:h-20 bg-white/80 dark:bg-[#0f172a]/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 transition-all duration-300 md:pl-72">
        <div className="h-full px-4 md:px-8 flex items-center justify-between">

          {/* LEFT: Search Bar (Desktop) */}
          <div className="flex-1 hidden md:flex items-center">
            <div className="relative group">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
              <input
                type="text"
                placeholder="Search analytics, orders..."
                className="w-64 xl:w-96 pl-11 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800/50 border border-transparent focus:border-purple-500/50 focus:bg-white dark:focus:bg-gray-800 rounded-xl outline-none transition-all text-sm"
              />
            </div>
          </div>

          {/* MOBILE LOGO */}
          <div className="md:hidden flex items-center space-x-2 ml-12">
              <span className="text-xl">🚀</span>
              <span className="font-bold text-gray-800 dark:text-white">Vistaraa</span>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center space-x-1 md:space-x-4">
            
            <button 
              onClick={() => setIsMobileSearchOpen(true)}
              className="p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl md:hidden"
            >
              <FiSearch size={20} />
            </button>

            <button 
              onClick={toggleTheme}
              className="p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
            >
              {theme === "light" ? <FiMoon size={20} /> : <FiSun size={20} className="text-yellow-400" />}
            </button>

            <div className="relative">
              <button 
                onClick={() => {setNotificationOpen(!notificationOpen); setProfileOpen(false);}}
                className="p-2.5 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl relative transition-colors"
              >
                <FiBell size={20} />
                {unreadNotifications > 0 && (
                  <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white dark:border-gray-900">
                    {unreadNotifications}
                  </span>
                )}
              </button>
            </div>

            <div className="h-8 w-[1px] bg-gray-200 dark:bg-gray-700 mx-2 hidden md:block"></div>

            {/* PROFILE */}
            <div className="relative">
              <button 
                onClick={() => {setProfileOpen(!profileOpen); setNotificationOpen(false);}}
                className="flex items-center space-x-3 p-1.5 pl-1.5 pr-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all"
              >
                <div className="relative">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Moula"
                    className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-purple-100 border border-purple-200"
                    alt="avatar"
                  />
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></div>
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-bold text-gray-800 dark:text-white leading-none">Moula Ahmed</p>
                  <p className="text-[10px] text-gray-500 mt-1">Verified Seller</p>
                </div>
                <FiChevronDown className={`text-gray-400 size-4 transition-transform duration-300 ${profileOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-64 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 p-2 overflow-hidden"
                  >
                    <div className="p-4 mb-2 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="font-bold text-gray-800 dark:text-white">Moula Ahmed</p>
                      <p className="text-xs text-gray-500 truncate">moula@example.com</p>
                    </div>

                    <div className="space-y-1">
                      <button className="w-full flex items-center space-x-3 p-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:text-purple-600 rounded-lg transition-colors">
                        <FiUser className="size-4" /> <span>My Profile</span>
                      </button>
                      <button className="w-full flex items-center space-x-3 p-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/10 hover:text-purple-600 rounded-lg transition-colors">
                        <FiSettings className="size-4" /> <span>Settings</span>
                      </button>
                    </div>

                    <div className="border-t border-gray-100 dark:border-gray-800 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 p-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
                    >
                      <FiLogOut className="size-4" /> <span className="font-semibold">Logout</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </nav>

      {/* IMPORTANT: Because the Navbar is 'fixed', it floats above the page.
        This spacer div prevents the Dashboard content from hiding behind the navbar.
      */}
      <div className="h-16 md:h-20"></div>

      {/* MOBILE SEARCH OVERLAY */}
      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-white dark:bg-[#0f172a] p-4 flex flex-col"
          >
            <div className="flex items-center space-x-4">
               <div className="flex-1 relative">
                 <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input
                   autoFocus
                   type="text"
                   placeholder="Search..."
                   className="w-full pl-11 pr-4 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl outline-none"
                 />
               </div>
               <button onClick={() => setIsMobileSearchOpen(false)} className="p-2 text-gray-500">
                 <FiX size={24} />
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}