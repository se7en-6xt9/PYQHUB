'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeatureCards from '@/components/FeatureCards';
import PaperArchive from '@/components/PaperArchive';
import AIResearchTools from '@/components/AIResearchTools';
import CustomCursor from '@/components/CustomCursor';
import CursorToggle from '@/components/CursorToggle';
import InteractiveBackground from '@/components/InteractiveBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-emerald-500 selection:text-black">
      {/* Global Elements */}
      <CustomCursor />
      <CursorToggle />
      <InteractiveBackground />
      
      {/* Layout Components */}
      <Navbar />
      
      <div className="relative z-10">
        <Hero />
        
        {/* Anti-Grid Scrollytelling Section */}
        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#050505] to-transparent z-0" />
          <FeatureCards />
        </div>

        {/* Paper Archive Section */}
        <PaperArchive />

        {/* AI Research Portal Section */}
        <AIResearchTools />

        {/* Footer Placeholder */}
        <footer className="py-20 px-6 border-t border-white/5 text-center">
          <div className="flex items-center justify-center gap-2 mb-8 opacity-50">
            <div className="w-6 h-6 bg-emerald-500 rounded-md" />
            <span className="text-white font-bold tracking-tighter">EduArchive</span>
          </div>
          <p className="text-white/20 text-[10px] font-bold tracking-[0.3em] uppercase">
            © 2026 EduArchive Repository. All Rights Reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
