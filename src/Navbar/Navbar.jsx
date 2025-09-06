import React, { useState } from "react";
import navLinks from "../json/navLinks.json";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/90 border-b border-blue-500/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex justify-between items-center">
        {/* Logo + Title */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 drop-shadow-[0_0_8px_#3b82f6]"
          />
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide whitespace-nowrap">
            <span className="text-blue-500">Subh</span>
            <span className="text-white">Verse</span>
          </h1>
        </div>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="group relative"
            >
              <a
                href={link.path}
                className="relative px-3 py-1 rounded-md font-medium text-gray-200 hover:text-blue-400 transition-all duration-300"
              >
                {link.title}
                {/* Moving underline */}
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-200 hover:text-blue-400 transition focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 border-t border-blue-500/20 shadow-lg"
          >
            <div className="flex flex-col px-6 py-5 space-y-4">
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="relative text-gray-200 text-base sm:text-lg font-medium hover:text-blue-400 transition px-3 py-2 group"
                >
                  {link.title}
                  {/* Moving underline for mobile */}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
