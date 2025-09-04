"use client";

import { useEffect, useState } from 'react';

export default function ParallaxSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img
          src="https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Parallax Background"
          className="h-[120%] w-full object-cover filter grayscale"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 flex h-full items-center justify-center text-center text-white">
        <div className="max-w-3xl px-4">
          <h2 className="mb-6 text-4xl md:text-5xl font-extralight tracking-[0.2em] leading-tight">
            EVERY MOMENT TELLS A STORY
          </h2>
          <div className="mx-auto h-px w-24 bg-white/50 mb-6"></div>
          <p className="text-lg font-light tracking-wide text-white/90 leading-relaxed">
            Through my lens, I capture not just images, but emotions, connections, and the essence of who you are. 
            Let me help you preserve your most precious memories with artistry and passion.
          </p>
        </div>
      </div>
    </section>
  );
}