import { motion } from "framer-motion";
import { Brain, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "Features",
    "AI Capabilities",
    "Pricing",
    "FAQ",
    "Contact",
  ];

  return (
    <motion.header
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#030712]/70 backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 p-2 shadow-lg shadow-violet-500/30">
            <Brain className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-wide text-white">
              VideoMind
              <span className="text-cyan-400"> AI</span>
            </h1>

            <p className="text-xs text-slate-400">
              AI Video Intelligence
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-xl border border-white/10 px-5 py-2 text-sm text-slate-300 transition hover:bg-white/10">
            Login
          </button>

          <button className="rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-5 py-2 text-sm font-semibold text-white shadow-xl shadow-violet-600/30 transition hover:scale-105">
            Get Started
          </button>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 bg-[#030712]/95 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-5 p-6">
            {links.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setOpen(false)}
                className="text-slate-300 hover:text-cyan-400"
              >
                {item}
              </a>
            ))}

            <button className="rounded-xl border border-white/10 py-3 text-white">
              Login
            </button>

            <button className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 font-semibold text-white">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}