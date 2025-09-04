"use client";

import { useState, useEffect } from 'react';
import { Mail, Instagram, Send, MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: ''
  });
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('contact');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '', budget: '' });
    setIsSubmitting(false);
    alert('Thank you for your message! I\'ll get back to you within 24 hours.');
  };

  return (
    <section id="contact" className="relative bg-white py-24">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gray-50"></div>
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-gray-50"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <h2 className={`mb-6 text-5xl md:text-6xl font-extralight tracking-[0.2em] text-gray-900 transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            LET'S CREATE
          </h2>
          <div className="mx-auto h-px w-32 bg-gray-900/30"></div>
          <p className="mt-6 text-gray-600 font-light tracking-wide max-w-2xl mx-auto">
            Ready to capture your story? Let's discuss your vision and create something extraordinary together.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Contact Information */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
          }`}>
            <h3 className="mb-8 text-3xl font-light tracking-wide text-gray-900">
              Get In Touch
            </h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start space-x-4 group">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 group-hover:bg-gray-900">
                  <Mail size={20} className="text-gray-600 transition-colors group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium mb-1">Email</p>
                  <a href="mailto:elena@elenaross.com" className="text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
                    elena@elenaross.com
                  </a>
                  <p className="text-xs text-gray-400 mt-1">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 group-hover:bg-gray-900">
                  <Instagram size={20} className="text-gray-600 transition-colors group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium mb-1">Instagram</p>
                  <a href="https://instagram.com/elenarossphotography" className="text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
                    @elenarossphotography
                  </a>
                  <p className="text-xs text-gray-400 mt-1">Daily inspiration & behind-the-scenes</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 group">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 transition-all duration-300 group-hover:bg-gray-900">
                  <MapPin size={20} className="text-gray-600 transition-colors group-hover:text-white" />
                </div>
                <div>
                  <p className="text-gray-900 font-medium mb-1">Location</p>
                  <p className="text-gray-600 tracking-wide">Cape Town & Western Cape</p>
                  <p className="text-xs text-gray-400 mt-1">Available for destination shoots</p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h4 className="text-lg font-light tracking-wide text-gray-900 mb-4">Why Choose Elena?</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-light text-gray-900">48h</div>
                  <div className="text-xs tracking-widest text-gray-500">PREVIEW DELIVERY</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-light text-gray-900">100%</div>
                  <div className="text-xs tracking-widest text-gray-500">SATISFACTION</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-1000 delay-400 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 tracking-wide">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border-0 border-b-2 border-gray-200 bg-transparent pb-3 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 tracking-wide">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border-0 border-b-2 border-gray-200 bg-transparent pb-3 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 tracking-wide">
                    Service Type *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full border-0 border-b-2 border-gray-200 bg-transparent pb-3 text-gray-900 focus:border-gray-900 focus:outline-none transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="portrait">Portrait Session</option>
                    <option value="event">Event Photography</option>
                    <option value="commercial">Commercial Work</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 tracking-wide">
                    Budget Range
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full border-0 border-b-2 border-gray-200 bg-transparent pb-3 text-gray-900 focus:border-gray-900 focus:outline-none transition-all duration-300"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5k">Under R5,000</option>
                    <option value="5k-15k">R5,000 - R15,000</option>
                    <option value="15k-30k">R15,000 - R30,000</option>
                    <option value="30k-plus">R30,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 tracking-wide">
                  Tell me about your vision *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your event, style preferences, timeline, and any special requests..."
                  rows={5}
                  required
                  className="w-full border-0 border-b-2 border-gray-200 bg-transparent pb-3 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none resize-none transition-all duration-300"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full md:w-auto bg-gray-900 px-12 py-4 text-white font-light tracking-widest transition-all duration-500 hover:bg-gray-700 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                <span className={`flex items-center justify-center space-x-3 transition-all duration-300 ${
                  isSubmitting ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'
                }`}>
                  <span>SEND MESSAGE</span>
                  <Send size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
                
                <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                  isSubmitting ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
                }`}>
                  <div className="flex items-center space-x-2">
                    <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>SENDING...</span>
                  </div>
                </span>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white/10 scale-x-0 transition-transform duration-500 group-hover:scale-x-100 origin-left"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}