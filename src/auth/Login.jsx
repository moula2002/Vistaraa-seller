import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiUserPlus } from "react-icons/fi";
import { useAuth } from "../hooks/useAuth";
import vistaraa from "../assets/icons/Vistaraa-icon.png"

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      login({ email });
      navigate("/");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden px-4">

      {/* Background Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[140px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[140px] animate-pulse delay-700"></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-xs sm:max-w-sm"
      >

        {/* LOGIN CARD */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 sm:p-5 rounded-2xl shadow-xl">

          {/* LOGO + TITLE */}
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center shadow-lg">
              <img 
                src={vistaraa} 
                alt="Vistaraa Logo"
                className="w-8 h-8 object-contain"
              />
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent mt-2">
              Vistaraa
            </h1>

            <h2 className="text-xs sm:text-sm font-semibold text-white">
              Seller Panel Login
            </h2>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-3">

            {/* Email */}
            <div>
              <label className="text-xs text-gray-300 ml-1">Email</label>
              <div className="relative mt-1">
                <FiMail className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                <input
                  required
                  type="email"
                  placeholder="seller@vistaraa.com"
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-8 pr-3 py-2.5 rounded-lg outline-none focus:ring-1 focus:ring-purple-500 text-xs"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between text-xs text-gray-300 ml-1">
                <label>Password</label>
                <a href="#" className="text-purple-400 hover:text-purple-300 text-[10px]">Forgot?</a>
              </div>

              <div className="relative mt-1">
                <FiLock className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm" />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-gray-800/50 border border-gray-700 text-white pl-8 pr-8 py-2.5 rounded-lg outline-none focus:ring-1 focus:ring-purple-500 text-xs"
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm"
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
              <input type="checkbox" className="rounded border-gray-700 bg-gray-800 text-purple-600" />
              Keep me logged in
            </div>

            {/* LOGIN BUTTON */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className={`w-full py-2.5 rounded-lg font-bold text-white transition-all text-xs
                ${isLoading ? "bg-gray-700" : "bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-md hover:shadow-purple-500/40"}
              `}
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-1.5">
                    <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Signing in...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-1.5">
                    Login <FiArrowRight />
                  </div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* SIGNUP BUTTON */}
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="w-full py-2.5 rounded-lg font-bold text-white border border-purple-500/50 hover:bg-purple-600/10 transition-all flex items-center justify-center gap-1.5 text-xs"
              >
                <FiUserPlus />
                Create Seller Account
              </motion.button>
            </Link>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
