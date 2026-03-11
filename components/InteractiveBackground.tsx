'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function InteractiveBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const x1 = useTransform(springX, (val) => val * 0.05);
  const y1 = useTransform(springY, (val) => val * 0.05);
  
  const x2 = useTransform(springX, (val) => val * -0.03);
  const y2 = useTransform(springY, (val) => val * -0.03);
  
  const x3 = useTransform(springX, (val) => val * 0.02);
  const y3 = useTransform(springY, (val) => val * -0.04);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
      {/* Animated Blobs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] opacity-20 bg-emerald-600"
        style={{
          left: '10%',
          top: '20%',
          x: x1,
          y: y1,
        }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-15 bg-blue-600"
        style={{
          right: '15%',
          bottom: '10%',
          x: x2,
          y: y2,
        }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[150px] opacity-10 bg-purple-600"
        style={{
          left: '40%',
          top: '50%',
          x: x3,
          y: y3,
        }}
      />

      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} 
      />
    </div>
  );
}
