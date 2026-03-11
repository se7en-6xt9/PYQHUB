'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { FileText, Download, ExternalLink, Calendar, Tag, Eye, X } from 'lucide-react';
import HoverInsight from './HoverInsight';

const samplePapers = [
  {
    id: 1,
    title: "Class 12 Physics - Previous Year Questions",
    institution: "CBSE Board",
    date: "2024-25",
    category: "High School",
    downloads: 1240,
    insight: "Focus on Electrostatics and Magnetism for this year.",
    preview: "Section A: Multiple Choice Questions. 1. A charge q is placed at the center of a cube... 2. The electric flux through any face of the cube is... Section B: Short Answer Questions. 3. Define electric dipole moment. 4. State Gauss's Law in electrostatics."
  },
  {
    id: 2,
    title: "Introduction to Calculus - Lecture Notes",
    institution: "University of Delhi",
    date: "Sem 1",
    category: "Undergraduate",
    downloads: 3500,
    insight: "Includes solved examples for Taylor Series.",
    preview: "Chapter 1: Limits and Continuity. Definition of a limit. The epsilon-delta definition. Properties of limits. Squeeze theorem. Continuity at a point. Intermediate Value Theorem."
  },
  {
    id: 3,
    title: "JEE Mains - Mathematics Practice Set",
    institution: "NTA",
    date: "2026 Edition",
    category: "Competitive Exams",
    downloads: 890,
    insight: "Updated with the latest 2025 exam pattern.",
    preview: "Q1. If the roots of the equation x^2 - px + q = 0 are tan 30 and tan 15, then the value of 2 + q - p is... Q2. The number of real solutions of the equation sin(e^x) = 5^x + 5^-x is..."
  },
  {
    id: 4,
    title: "English Literature: Shakespearean Plays",
    institution: "ICSE Board",
    date: "2023-24",
    category: "High School",
    downloads: 2100,
    insight: "Detailed character analysis of Shylock included.",
    preview: "The Merchant of Venice: Act 1, Scene 1. Antonio: In sooth, I know not why I am so sad. It wearies me; you say it wearies you; But how I caught it, found it, or came by it... I am yet to learn."
  },
];

export default function PaperArchive() {
  const [previewPaper, setPreviewPaper] = useState<any>(null);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section className="relative py-32 px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Parallax Background Elements */}
      <motion.div style={{ y: y1 }} className="absolute top-20 -left-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6 relative z-10">
        <div className="max-w-xl">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-emerald-500 text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block"
          >
            <HoverInsight insight="A curated collection of academic resources.">Study Material Archive</HoverInsight>
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            Recently <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Uploaded</span> Materials
          </h2>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05, x: 5, color: '#fff' }}
          className="text-white/40 hover:text-white text-xs font-bold tracking-widest transition-colors flex items-center gap-2 group"
        >
          <HoverInsight insight="Browse our full catalog of 50,000+ files.">VIEW ALL MATERIALS</HoverInsight> <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        {samplePapers.map((paper, index) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="group bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row gap-6 hover:bg-white/10 transition-all duration-500 relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-emerald-500/10 blur-3xl group-hover:bg-emerald-500/20 transition-all" />

            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <FileText size={32} className="text-emerald-500" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  {paper.category}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-white/20 font-bold uppercase tracking-widest">
                  <Calendar size={10} /> {paper.date}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                <HoverInsight insight={paper.insight}>{paper.title}</HoverInsight>
              </h3>
              
              <p className="text-white/40 text-sm font-light mb-4">
                Published by <span className="text-white/60 font-medium">{paper.institution}</span>
              </p>

              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 tracking-widest uppercase">
                  <Tag size={12} /> {paper.downloads} Downloads
                </div>
                <div className="flex items-center gap-4">
                  <motion.button 
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setPreviewPaper(paper)}
                    className="flex items-center gap-2 text-[10px] font-bold text-white/60 tracking-widest uppercase hover:text-white transition-colors"
                  >
                    <Eye size={12} /> Preview
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 tracking-widest uppercase hover:text-emerald-400 transition-colors"
                  >
                    <Download size={12} /> Download
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewPaper && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewPaper(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">{previewPaper.title}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest font-bold">{previewPaper.institution} • {previewPaper.date}</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setPreviewPaper(null)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                >
                  <X size={20} />
                </motion.button>
              </div>
              
              <div className="p-8 bg-black/30 min-h-[300px]">
                <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-bold tracking-widest uppercase mb-4">
                  <FileText size={12} /> Document Snippet
                </div>
                <p className="text-white/70 leading-relaxed font-serif italic text-lg">
                  &ldquo;{previewPaper.preview}&rdquo;
                </p>
                <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
                  <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest italic">
                    * This is a preview snippet. Download the full PDF for complete content.
                  </p>
                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-emerald-500 text-black px-6 py-3 rounded-xl font-bold tracking-widest text-[10px] uppercase hover:bg-white transition-all"
                  >
                    <Download size={14} /> Download Full PDF
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
