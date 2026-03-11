'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ffffff'];

export default function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mouse = useRef({ x: 0, y: 0 });
  const nextId = useRef(0);
  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cursor-enabled');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  useEffect(() => {
    const handleToggle = (e: any) => {
      setIsEnabled(e.detail.enabled);
    };

    window.addEventListener('cursor-toggle', handleToggle);
    return () => window.removeEventListener('cursor-toggle', handleToggle);
  }, []);

  const createParticle = useCallback((x: number, y: number, isBoom = false) => {
    if (!isEnabled) return;
    const id = nextId.current++;
    const size = Math.random() * 3 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const maxLife = isBoom ? 100 + Math.random() * 50 : 50 + Math.random() * 30;
    
    // Velocity
    let vx = (Math.random() - 0.5) * 2;
    let vy = (Math.random() - 0.5) * 2;

    if (isBoom) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 8 + 2;
      vx = Math.cos(angle) * speed;
      vy = Math.sin(angle) * speed;
    }

    particles.current.push({
      id,
      x,
      y,
      vx,
      vy,
      size,
      color,
      life: maxLife,
      maxLife,
    });
  }, [isEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      // Create trail particles
      for (let i = 0; i < 2; i++) {
        createParticle(e.clientX, e.clientY);
      }
    };

    const handleClick = (e: MouseEvent) => {
      // Create boom particles
      for (let i = 0; i < 40; i++) {
        createParticle(e.clientX, e.clientY, true);
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);
    resize();

    let animationFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.current = particles.current.filter((p) => {
        p.life--;
        if (p.life <= 0) return false;

        // Gravity and physics
        p.vy += 0.15; // Gravity
        p.x += p.vx;
        p.y += p.vy;
        
        // Air resistance
        p.vx *= 0.98;
        p.vy *= 0.98;

        const opacity = p.life / p.maxLife;
        ctx.globalAlpha = opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
      cancelAnimationFrame(animationFrame);
    };
  }, [createParticle]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
