'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Image as ImageIcon, Video, Send, Loader2, Play, Pause, Trash2, Sparkles, Wand2, Key } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";

// Types for AI Studio API Key Selection
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export default function AIResearchTools() {
  const [activeTab, setActiveTab] = useState<'audio' | 'image' | 'video'>('audio');
  const [hasApiKey, setHasApiKey] = useState<boolean>(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleConnectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasApiKey(true);
    }
  };
  
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative">
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-6"
        >
          Advanced <span className="text-emerald-500">Research</span> Tools
        </motion.h2>
        <p className="text-white/40 max-w-2xl mx-auto font-light">
          Leverage the power of Gemini 3.1 and Veo to enhance your research workflow with real-time audio, image generation, and cinematic video synthesis.
        </p>
        
        {!hasApiKey && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 inline-flex items-center gap-4 px-6 py-3 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-bold tracking-widest uppercase"
          >
            <Key size={14} />
            <span>Paid API Key Required for Image & Video Tools</span>
            <button 
              onClick={handleConnectKey}
              className="ml-4 px-4 py-1 bg-amber-500 text-black rounded-full hover:bg-amber-400 transition-colors"
            >
              Connect Key
            </button>
          </motion.div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-12 bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-2xl">
        {/* Sidebar Tabs */}
        <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 lg:w-64">
          {[
            { id: 'audio', label: 'Live Audio', icon: Mic, color: 'emerald' },
            { id: 'image', label: 'Image Gen', icon: ImageIcon, color: 'blue' },
            { id: 'video', label: 'Veo Video', icon: Video, color: 'purple' },
          ].map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold tracking-widest text-xs transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? `bg-${tab.color}-500 text-black shadow-lg shadow-${tab.color}-500/20` 
                  : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === 'audio' && <AudioTool key="audio" hasApiKey={hasApiKey} onConnectKey={handleConnectKey} />}
            {activeTab === 'image' && <ImageTool key="image" hasApiKey={hasApiKey} onConnectKey={handleConnectKey} />}
            {activeTab === 'video' && <VideoTool key="video" hasApiKey={hasApiKey} onConnectKey={handleConnectKey} />}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function AudioTool({ hasApiKey, onConnectKey }: { hasApiKey: boolean, onConnectKey: () => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const sessionRef = useRef<any>(null);

  const toggleRecording = async () => {
    if (isRecording) {
      if (sessionRef.current) {
        sessionRef.current.close();
        sessionRef.current = null;
      }
      setIsRecording(false);
    } else {
      if (!hasApiKey) {
        onConnectKey();
        return;
      }
      setIsRecording(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY as string });
        const session = await ai.live.connect({
          model: "gemini-2.5-flash-native-audio-preview-09-2025",
          config: {
            responseModalities: [Modality.AUDIO],
            systemInstruction: "You are a research assistant. Help the user with their academic queries in real-time.",
          },
          callbacks: {
            onmessage: (msg) => {
              const text = msg.serverContent?.modelTurn?.parts?.[0]?.text;
              if (text) {
                setTranscript(prev => [...prev, `AI: ${text}`]);
              }
            }
          }
        });
        sessionRef.current = session;
        setTranscript(prev => [...prev, "System: Connected to Research Live API."]);
      } catch (err) {
        console.error(err);
        setIsRecording(false);
      }
    }
  };
// ... (rest of AudioTool remains same)

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">Live Research Assistant</h3>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${isRecording ? 'bg-emerald-500/20 text-emerald-400 animate-pulse' : 'bg-white/10 text-white/40'}`}>
          {isRecording ? 'Live Session Active' : 'Idle'}
        </div>
      </div>

      <div className="flex-1 bg-black/20 rounded-3xl p-6 overflow-y-auto mb-8 max-h-[300px] border border-white/5">
        {transcript.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white/20 gap-4">
            <Mic size={48} strokeWidth={1} />
            <p className="text-sm font-light italic">Start a conversation to begin research...</p>
          </div>
        ) : (
          <div className="space-y-4">
            {transcript.map((line, i) => (
              <p key={i} className={`text-sm ${line.startsWith('AI:') ? 'text-emerald-400' : 'text-white/60'}`}>
                {line}
              </p>
            ))}
          </div>
        )}
      </div>

      <motion.button
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={toggleRecording}
        className={`w-full py-6 rounded-2xl flex items-center justify-center gap-4 font-bold tracking-widest transition-all ${
          isRecording 
            ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
            : 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
        }`}
      >
        {isRecording ? <Pause size={20} /> : <Mic size={20} />}
        {isRecording ? 'STOP SESSION' : 'START LIVE CONVERSATION'}
      </motion.button>
    </motion.div>
  );
}

function ImageTool({ hasApiKey, onConnectKey }: { hasApiKey: boolean, onConnectKey: () => void }) {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt) return;
    if (!hasApiKey) {
      onConnectKey();
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "1:1", imageSize: "1K" } },
      });
      
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
          break;
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">Visual Research Synthesis</h3>
        <Sparkles className="text-blue-400" size={20} />
      </div>

      <div className="flex-1 bg-black/20 rounded-3xl overflow-hidden mb-8 border border-white/5 relative group">
        {generatedImage ? (
          <img src={generatedImage} alt="Generated" className="w-full h-full object-cover" />
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-white/20 gap-4 p-12 text-center">
            <ImageIcon size={48} strokeWidth={1} />
            <p className="text-sm font-light italic">Describe a concept or diagram to visualize it...</p>
          </div>
        )}
        {isGenerating && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4 text-blue-400">
            <Loader2 className="animate-spin" size={40} />
            <span className="text-xs font-bold tracking-widest uppercase">Synthesizing Pixels...</span>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A futuristic neural network diagram in neon emerald..."
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-blue-500/50"
        />
        <motion.button
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          onClick={generateImage}
          disabled={isGenerating || !prompt}
          className="bg-blue-500 text-black px-8 rounded-2xl font-bold tracking-widest text-xs hover:bg-blue-400 disabled:opacity-50 transition-all"
        >
          {isGenerating ? <Loader2 className="animate-spin" /> : <Wand2 size={18} />}
        </motion.button>
      </div>
    </motion.div>
  );
}

function VideoTool({ hasApiKey, onConnectKey }: { hasApiKey: boolean, onConnectKey: () => void }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const generateVideo = async () => {
    if (!selectedImage) return;
    if (!hasApiKey) {
      onConnectKey();
      return;
    }
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY as string });
      const base64Data = selectedImage.split(',')[1];
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this research concept with cinematic motion',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          headers: { 'x-goog-api-key': process.env.NEXT_PUBLIC_GEMINI_API_KEY as string },
        });
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-white">Veo Cinematic Synthesis</h3>
        <Video className="text-purple-400" size={20} />
      </div>

      <div className="flex-1 bg-black/20 rounded-3xl overflow-hidden mb-8 border border-white/5 relative">
        {videoUrl ? (
          <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
        ) : selectedImage ? (
          <div className="relative w-full h-full">
            <img src={selectedImage} alt="Reference" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/40 transition-all"
              >
                <Trash2 size={20} />
              </motion.button>
              <p className="text-xs font-bold tracking-widest text-white/60">IMAGE LOADED - READY TO ANIMATE</p>
            </div>
          </div>
        ) : (
          <motion.div 
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => fileInputRef.current?.click()}
            className="h-full flex flex-col items-center justify-center text-white/20 gap-4 p-12 text-center cursor-pointer transition-all"
          >
            <Upload size={48} strokeWidth={1} className="text-purple-500" />
            <p className="text-sm font-light italic">Upload a research photo to animate with Veo...</p>
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          </motion.div>
        )}
        
        {isGenerating && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center gap-6 text-purple-400 p-12 text-center">
            <Loader2 className="animate-spin" size={48} />
            <div>
              <h4 className="text-lg font-bold tracking-tight mb-2">Generating Cinematic Video</h4>
              <p className="text-xs text-white/40 font-light">Veo is processing your request. This may take a few minutes...</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the motion (e.g., Slow zoom into the molecular structure...)"
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-purple-500/50"
        />
        <motion.button
          whileHover={{ scale: 1.1, rotate: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={generateVideo}
          disabled={isGenerating || !selectedImage}
          className="bg-purple-500 text-black px-8 rounded-2xl font-bold tracking-widest text-xs hover:bg-purple-400 disabled:opacity-50 transition-all"
        >
          {isGenerating ? <Loader2 className="animate-spin" /> : <Play size={18} />}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Upload({ size, strokeWidth, className }: { size: number, strokeWidth: number, className: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}
