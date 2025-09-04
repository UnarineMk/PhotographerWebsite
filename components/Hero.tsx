"use client";

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const heroImages = [
    "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    "https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop",
    "https://images.pexels.com/photos/1445527/pexels-photo-1445527.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-2000 ${
              index === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Photography Hero ${index + 1}`}
              className="h-full w-full object-cover scale-105"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/60"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-8 hidden lg:block">
        <div className="h-32 w-px bg-white/30"></div>
        <div className="mt-4 text-white/60 text-sm tracking-widest transform -rotate-90 origin-left">
          FINE ART
        </div>
      </div>

      <div className="absolute top-1/4 right-8 hidden lg:block">
        <div className="text-white/60 text-sm tracking-widest transform rotate-90 origin-right mb-4">
          PHOTOGRAPHY
        </div>
        <div className="h-32 w-px bg-white/30 ml-auto"></div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 flex h-full flex-col items-center justify-center text-center text-white transition-all duration-1500 ${
        isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}>
        <div className="max-w-4xl px-4">
          <h1 className="mb-6 text-6xl md:text-8xl lg:text-9xl font-extralight tracking-[0.2em] leading-none">
            ELENA
            <span className="block text-4xl md:text-6xl lg:text-7xl mt-2 font-light tracking-[0.3em]">
              ROSS
            </span>
          </h1>
          
          <div className="relative">
            <div className="h-px w-32 bg-white mx-auto mb-6"></div>
            <p className="text-lg md:text-xl font-light tracking-[0.15em] text-white/90">
              CAPTURING MOMENTS THAT LAST FOREVER
            </p>
            <div className="h-px w-32 bg-white mx-auto mt-6"></div>
          </div>

          <div className="mt-12 flex justify-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-light">8+</div>
              <div className="text-xs tracking-widest text-white/70">YEARS</div>
            </div>
            <div className="h-12 w-px bg-white/30"></div>
            <div className="text-center">
              <div className="text-2xl font-light">500+</div>
              <div className="text-xs tracking-widest text-white/70">WEDDINGS</div>
            </div>
            <div className="h-12 w-px bg-white/30"></div>
            <div className="text-center">
              <div className="text-2xl font-light">CPT</div>
              <div className="text-xs tracking-widest text-white/70">BASED</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="animate-bounce">
            <ChevronDown size={20} />
          </div>
        </div>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-8 right-8 flex space-x-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImage(index)}
            className={`h-2 w-8 transition-all duration-300 ${
              index === currentImage ? 'bg-white' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}