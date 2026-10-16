import { Search, Bell, Moon, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Topbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl px-6 py-4 shadow-xl"
    >
      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Dashboard 👋
        </h1>

        <p className="text-slate-400 mt-1">
          Welcome back to VideoMind AI
        </p>
      </div>

      {/* Search */}
      <div className="hidden lg:flex items-center gap-3 bg-slate-800 px-4 py-3 rounded-xl w-[380px]">
        <Search size={20} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search videos..."
          className="bg-transparent outline-none text-white w-full placeholder:text-slate-500"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">

        <button className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-indigo-600 transition flex items-center justify-center">
          <Sparkles />
        </button>

        <button className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-indigo-600 transition flex items-center justify-center">
          <Moon />
        </button>

        <button className="relative w-12 h-12 rounded-xl bg-slate-800 hover:bg-indigo-600 transition flex items-center justify-center">
          <Bell />

          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 bg-slate-800 px-4 py-2 rounded-xl">

          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <h3 className="font-semibold text-white">
              Vincy
            </h3>

            <p className="text-xs text-slate-400">
              Premium User
            </p>
          </div>

        </div>

      </div>

    </motion.header>
  );
}