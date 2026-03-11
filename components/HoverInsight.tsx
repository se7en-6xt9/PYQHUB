'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface HoverInsightProps {
  children: React.ReactNode;
  insight?: string;
}

export default function HoverInsight({ children, insight }: HoverInsightProps) {
  const [isHovered, setIsHovered] = useState(false);

  // If no insight is provided, we can still add a "pop" effect
  const content = insight || "Click to explore more about this topic.";

  return (
    <span 
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.span
        animate={{ 
          scale: isHovered ? 1.05 : 1,
          color: isHovered ? '#10b981' : 'inherit'
        }}
        className="cursor-help transition-colors duration-300"
      >
        {children}
      </motion.span>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 z-[100] mb-2 w-48 p-3 bg-neutral-900 border border-white/10 rounded-xl shadow-2xl pointer-events-none"
          >
            <div className="relative">
              <p className="text-[10px] text-white/70 font-medium leading-tight">
                {content}
              </p>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 border-r border-b border-white/10 rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
