'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Upload } from 'lucide-react';
import HoverInsight from './HoverInsight';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Parallax Background Shapes */}
      <motion.div 
        style={{ y: y1, rotate }}
        className="absolute top-1/4 -left-10 w-40 h-40 border border-emerald-500/20 rounded-3xl pointer-events-none"
      />
      <motion.div 
        style={{ y: y2, rotate: -rotate }}
        className="absolute bottom-1/4 -right-10 w-60 h-60 border border-blue-500/20 rounded-full pointer-events-none"
      />
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute top-1/2 right-1/4 w-4 h-4 bg-purple-500/40 rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold tracking-[0.2em] mb-6 uppercase">
            <HoverInsight insight="Our mission is to democratize education for everyone.">Empowering Students Worldwide</HoverInsight>
          </span>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tighter leading-[0.85] mb-8">
            <HoverInsight insight="The most comprehensive digital library for students.">The Ultimate</HoverInsight> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600">
              <HoverInsight insight="A secure, decentralized repository for academic excellence.">EduArchive</HoverInsight>
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-white/50 text-lg md:text-xl font-light leading-relaxed mb-12">
            <HoverInsight insight="Access thousands of verified papers and notes.">Store and display previous year papers, study materials, and educational resources.</HoverInsight> 
            <HoverInsight insight="Join 50,000+ students sharing knowledge daily.">Join our community to help others succeed.</HoverInsight>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              data-cursor-text="EXPLORE"
              className="group relative flex items-center gap-3 bg-emerald-500 text-black px-8 py-4 rounded-2xl font-bold tracking-widest text-sm overflow-hidden transition-all"
            >
              <span className="relative z-10">BROWSE PYP</span>
              <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.button>

            <motion.button
              whileHover={{ 
                scale: 1.1, 
                rotate: [0, -1, 1, 0],
                boxShadow: [
                  "0 0 20px rgba(59,130,246,0.5)",
                  "0 0 40px rgba(139,92,246,0.8)",
                  "0 0 20px rgba(59,130,246,0.5)"
                ]
              }}
              transition={{ 
                boxShadow: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileTap={{ scale: 0.9 }}
              data-cursor-text="UPLOAD"
              className="group relative flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold tracking-[0.2em] text-sm overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <Upload size={20} className="relative z-10 group-hover:bounce transition-transform" />
              <span className="relative z-10">UPLOAD YOUR PAPER</span>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-ping opacity-75" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] text-white font-bold tracking-widest uppercase">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-emerald-500 to-transparent"
        />
      </div>
    </section>
  );
}
