'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { BookOpen, FileText, Upload, Zap } from 'lucide-react';
import HoverInsight from './HoverInsight';

const features = [
  {
    title: "Previous Year Papers",
    description: "Access a massive collection of board exam and university papers from the last 10 years.",
    insight: "Over 10,000+ papers verified by educators.",
    icon: BookOpen,
    color: "from-emerald-500 to-teal-600",
    offset: "mt-0",
  },
  {
    title: "Study Materials",
    description: "Handwritten notes, lecture slides, and comprehensive study guides for all subjects.",
    insight: "Curated by top-performing students and professors.",
    icon: FileText,
    color: "from-blue-500 to-indigo-600",
    offset: "mt-24",
  },
  {
    title: "Community Uploads",
    description: "Contribute your own notes and papers to help fellow students succeed.",
    insight: "Earn reputation points for every quality upload.",
    icon: Upload,
    color: "from-purple-500 to-pink-600",
    offset: "mt-0",
  },
  {
    title: "AI Summaries",
    description: "Get quick summaries of complex topics and key concepts using our AI tools.",
    insight: "Powered by Gemini 3.1 for high-accuracy synthesis.",
    icon: Zap,
    color: "from-orange-500 to-red-600",
    offset: "mt-24",
  },
];

function FeatureCard({ feature, index }: { feature: any, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale, opacity }}
      className={`relative group p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden ${feature.offset}`}
    >
      {/* Background Glow */}
      <div className={`absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-20 blur-[80px] transition-opacity duration-700`} />
      
      <div className="relative z-10">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-8 shadow-lg shadow-black/20`}>
          <feature.icon size={28} className="text-white" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-emerald-400 transition-colors">
          <HoverInsight insight={feature.insight}>{feature.title}</HoverInsight>
        </h3>
        
        <p className="text-white/40 leading-relaxed font-light">
          <HoverInsight insight="Detailed descriptions help you find the right material faster.">{feature.description}</HoverInsight>
        </p>

        <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-widest text-white/20 uppercase">Feature 0{index + 1}</span>
          <motion.div
            whileHover={{ x: 5 }}
            data-cursor-text="OPEN"
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white group-hover:border-white/30 transition-all cursor-pointer"
          >
            →
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeatureCards() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
}
