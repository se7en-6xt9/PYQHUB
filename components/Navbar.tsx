'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, LogIn, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-4 bg-black/40 backdrop-blur-xl border-b border-white/10 shadow-lg' 
          : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-12">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm animate-pulse" />
            </div>
            <span className="text-white font-bold tracking-tighter text-xl">Edu<span className="text-emerald-500">Archive</span></span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {['HOME', 'STUDY MATERIALS', 'PREVIOUS PAPERS'].map((item) => (
              <motion.a
                key={item}
                href="#"
                whileHover={{ y: -2 }}
                className="text-white/60 hover:text-white text-xs font-bold tracking-widest transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6">
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search research..."
                  className="bg-white/5 border border-white/10 rounded-full py-1.5 px-4 text-xs text-white focus:outline-none focus:border-emerald-500/50"
                />
              )}
            </AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-white/60 hover:text-white transition-colors"
            >
              <Search size={18} />
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 bg-emerald-500 text-black px-6 py-2.5 rounded-xl text-[10px] font-bold tracking-[0.2em] hover:bg-white transition-all duration-300"
          >
            <LogIn size={14} />
            LOGIN
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-white"
          >
            <Menu size={24} />
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
