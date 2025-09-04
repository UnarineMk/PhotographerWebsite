"use client";

import { useState, useEffect } from 'react';
import { Award, MapPin, Calendar, Camera } from 'lucide-react';

const achievements = [
  { icon: Award, label: "Wedding Wire Award", year: "2023" },
  { icon: Camera, label: "Featured in Vogue", year: "2022" },
  { icon: Award, label: "Best Portrait Photographer", year: "2021" },
  { icon: Camera, label: "International Recognition", year: "2020" }
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('about');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="bg-gray-50 py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Profile Section */}
          <div className={`relative transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
          }`}>
            <div className="relative">
              {/* Main Image */}
              <img
                src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                alt="Elena Ross - Fine Art Photographer"
                className="aspect-[3/4] w-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 h-full w-full border-2 border-gray-300 -z-10"></div>
              <div className="absolute -top-6 -left-6 h-24 w-24 border-l-2 border-t-2 border-gray-900"></div>
              
              {/* Floating Quote */}
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 bg-white p-6 shadow-xl max-w-xs hidden xl:block">
                <p className="text-gray-900 font-light italic text-sm leading-relaxed">
                  "Photography is the art of capturing light, emotion, and the fleeting beauty of life's most precious moments."
                </p>
                <div className="mt-3 h-px w-12 bg-gray-900"></div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className={`flex flex-col justify-center transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
          }`}>
            <div className="mb-8">
              <h2 className="mb-4 text-5xl md:text-6xl font-extralight tracking-[0.2em] text-gray-900">
                ELENA ROSS
              </h2>
              <div className="h-px w-32 bg-gray-900/30 mb-4"></div>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Fine Art Photographer & Visual Storyteller
              </p>
            </div>

            <div className="space-y-6 text-gray-600 leading-relaxed mb-8">
              <p>
                With over 8 years of experience in fine art photography, I specialize in capturing 
                life's most meaningful moments through an artistic lens. My approach combines 
                technical mastery with creative vision to create timeless images that transcend 
                ordinary documentation.
              </p>
              
              <p>
                Based in the heart of Cape Town, I've had the privilege of documenting hundreds 
                of weddings, intimate portraits, and prestigious events. My work has been featured 
                in Vogue, Harper's Bazaar, and Martha Stewart Weddings, earning recognition for 
                excellence in contemporary photography.
              </p>
              
              <p>
                I believe that every photograph should evoke emotion and preserve memories for 
                generations to come. My signature style is characterized by natural light mastery, 
                authentic emotional moments, and a timeless aesthetic that celebrates the beauty 
                in both grand gestures and quiet intimacies.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-light text-gray-900 mb-1">500+</div>
                <div className="text-xs tracking-widest text-gray-500">WEDDINGS CAPTURED</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-light text-gray-900 mb-1">8+</div>
                <div className="text-xs tracking-widest text-gray-500">YEARS EXPERIENCE</div>
              </div>
            </div>

            {/* Achievements */}
            <div className="space-y-3">
              <h4 className="text-lg font-light tracking-wide text-gray-900 mb-4">Recognition & Awards</h4>
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 text-sm">
                  <achievement.icon size={16} className="text-gray-400" />
                  <span className="text-gray-600">{achievement.label}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500">{achievement.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}