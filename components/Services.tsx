"use client";

import { useState, useEffect } from 'react';
import { Camera, Heart, Users, Star, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: "WEDDING PHOTOGRAPHY",
    subtitle: "Your Love Story",
    description: "Capturing the magic, emotion, and intimate moments of your special day with an artistic approach that creates timeless memories.",
    features: ["Full day coverage", "Engagement sessions", "Custom albums", "Digital gallery", "Second shooter"],
    price: "Starting at R25,000",
    image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    icon: Users,
    title: "EVENT PHOTOGRAPHY",
    subtitle: "Memorable Occasions",
    description: "Professional event photography that captures the energy, atmosphere, and key moments of your corporate or private events.",
    features: ["Corporate events", "Private parties", "Product launches", "Social gatherings", "Same-day delivery"],
    price: "Starting at R8,500",
    image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    icon: Camera,
    title: "PORTRAIT SESSIONS",
    subtitle: "Personal Stories",
    description: "Artistic portraits that reveal personality and character through expertly crafted lighting and creative composition.",
    features: ["Individual portraits", "Family sessions", "Professional headshots", "Creative concepts", "Wardrobe consultation"],
    price: "Starting at R5,500",
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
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

    const section = document.getElementById('services');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="bg-white py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className={`mb-6 text-5xl md:text-6xl font-extralight tracking-[0.2em] text-gray-900 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            SERVICES
          </h2>
          <div className="mx-auto h-px w-32 bg-gray-900/30"></div>
          <p className="mt-6 text-gray-600 font-light tracking-wide max-w-2xl mx-auto">
            Each service is tailored to capture the unique essence of your story with artistic vision and professional excellence
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden bg-gray-50 transition-all duration-700 hover:bg-white hover:shadow-2xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Floating Icon */}
                <div className={`absolute top-6 right-6 transition-all duration-500 ${
                  hoveredService === index ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
                }`}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <service.icon className="text-white" size={20} />
                  </div>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-xs font-medium text-gray-900 tracking-wide">{service.price}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="mb-4">
                  <h3 className="text-xl font-light tracking-wide text-gray-900 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 tracking-widest">
                    {service.subtitle}
                  </p>
                </div>

                <p className="mb-6 text-gray-600 leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="mb-6 space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                      <Star size={12} className="mr-2 text-gray-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button className="group/btn flex items-center space-x-2 text-gray-900 font-light tracking-wide transition-all duration-300 hover:text-gray-600">
                  <span>Learn More</span>
                  <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>

              {/* Hover Border Effect */}
              <div className={`absolute inset-0 border-2 border-gray-900 transition-all duration-500 ${
                hoveredService === index ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}