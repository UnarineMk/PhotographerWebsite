"use client";

import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah & Michael Johnson",
    location: "Camps Bay, Cape Town",
    text: "Elena captured our wedding day with such artistry and emotion. Every photo tells a story, and her ability to find beauty in every moment is truly remarkable. We're forever grateful for these memories.",
    rating: 5,
    image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    service: "Wedding Photography"
  },
  {
    name: "Amanda Chen",
    location: "Stellenbosch, Western Cape",
    text: "The portrait session with Elena was transformative. She has an incredible gift for making you feel comfortable while bringing out your authentic self. The final images exceeded every expectation.",
    rating: 5,
    image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    service: "Portrait Session"
  },
  {
    name: "David Rodriguez",
    location: "Sandton, Johannesburg",
    text: "Elena photographed our corporate gala and the results were phenomenal. Her professionalism, creativity, and attention to detail are unmatched. Every shot was perfectly composed.",
    rating: 5,
    image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    service: "Event Photography"
  },
  {
    name: "Jessica & Tom Williams",
    location: "Hermanus, Western Cape",
    text: "Working with Elena was the best decision we made for our wedding. Her artistic vision and warm personality made our day even more special. The photos are pure magic.",
    rating: 5,
    image: "https://images.pexels.com/photos/1445527/pexels-photo-1445527.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
    service: "Wedding Photography"
  }
];

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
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

    const section = document.getElementById('testimonials');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  return (
    <section id="testimonials" className="relative bg-gray-900 py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className={`mb-6 text-5xl md:text-6xl font-extralight tracking-[0.2em] text-white transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            TESTIMONIALS
          </h2>
          <div className="mx-auto h-px w-32 bg-white/30"></div>
          <p className="mt-6 text-white/70 font-light tracking-wide">
            What my clients say about their experience
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="text-center">
                    {/* Quote Icon */}
                    <div className="mb-8 flex justify-center">
                      <Quote size={40} className="text-white/30" />
                    </div>

                    {/* Testimonial Text */}
                    <blockquote className="mb-8 text-xl md:text-2xl font-light leading-relaxed text-white/90 italic">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Stars */}
                    <div className="mb-6 flex justify-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Client Info */}
                    <div className="flex items-center justify-center space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="h-12 w-12 rounded-full object-cover border-2 border-white/20"
                      />
                      <div className="text-left">
                        <h4 className="font-medium text-white tracking-wide">{testimonial.name}</h4>
                        <p className="text-sm text-white/60">{testimonial.location}</p>
                        <p className="text-xs text-white/40 tracking-widest">{testimonial.service}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 text-white/60 transition-all duration-300 hover:text-white hover:scale-110"
          >
            <ChevronLeft size={32} />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 text-white/60 transition-all duration-300 hover:text-white hover:scale-110"
          >
            <ChevronRight size={32} />
          </button>

          {/* Indicators */}
          <div className="mt-12 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`h-2 transition-all duration-300 ${
                  index === currentTestimonial ? 'w-8 bg-white' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}