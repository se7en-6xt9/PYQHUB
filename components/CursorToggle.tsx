'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, MousePointer2 } from 'lucide-react';

export default function CursorToggle() {
  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cursor-enabled');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  const toggleCursor = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    localStorage.setItem('cursor-enabled', newState.toString());
    window.dispatchEvent(new CustomEvent('cursor-toggle', { detail: { enabled: newState } }));
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-center gap-3">
      <span className="text-[8px] font-bold tracking-[0.3em] text-white/40 uppercase">
        {isEnabled ? 'Glitter Active' : 'Glitter Paused'}
      </span>
      
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleCursor}
        className={`relative w-20 h-10 rounded-full p-1 transition-colors duration-500 shadow-2xl ${
          isEnabled ? 'bg-emerald-500' : 'bg-white/10 backdrop-blur-xl border border-white/10'
        }`}
      >
        <motion.div
          animate={{ x: isEnabled ? 40 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors duration-500 ${
            isEnabled ? 'bg-white text-emerald-500' : 'bg-white/20 text-white/40'
          }`}
        >
          {isEnabled ? <Sparkles size={16} /> : <MousePointer2 size={16} />}
        </motion.div>
        
        {/* Glow effect when enabled */}
        {isEnabled && (
          <motion.div
            layoutId="glow"
            className="absolute inset-0 rounded-full bg-emerald-400/30 blur-md -z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />
        )}
      </motion.button>
    </div>
  );
}
