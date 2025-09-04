"use client";

import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Eye } from 'lucide-react';

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Intimate Wedding Moment",
    category: "Wedding",
    likes: 127
  },
  {
    src: "https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Artistic Portrait",
    category: "Portrait",
    likes: 89
  },
  {
    src: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Corporate Event",
    category: "Event",
    likes: 156
  },
  {
    src: "https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Romantic Wedding",
    category: "Wedding",
    likes: 203
  },
  {
    src: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Fashion Portrait",
    category: "Portrait",
    likes: 174
  },
  {
    src: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Celebration Event",
    category: "Event",
    likes: 98
  },
  {
    src: "https://images.pexels.com/photos/1445527/pexels-photo-1445527.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Garden Wedding",
    category: "Wedding",
    likes: 245
  },
  {
    src: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Creative Portrait",
    category: "Portrait",
    likes: 132
  },
  {
    src: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Gala Event",
    category: "Event",
    likes: 187
  }
];

const categories = ['All', 'Wedding', 'Portrait', 'Event'];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredImages, setFilteredImages] = useState(galleryImages);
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

    const section = document.getElementById('gallery');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredImages(galleryImages);
    } else {
      setFilteredImages(galleryImages.filter(img => img.category === selectedCategory));
    }
  }, [selectedCategory]);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="gallery" className="bg-black py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className={`mb-6 text-5xl md:text-6xl font-extralight tracking-[0.2em] text-white transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            PORTFOLIO
          </h2>
          <div className="mx-auto h-px w-32 bg-white/30"></div>
          <p className="mt-6 text-white/70 font-light tracking-wide">
            A curated collection of my finest work
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12 flex justify-center">
          <div className="flex space-x-1 bg-white/10 backdrop-blur-sm rounded-full p-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-light tracking-wide transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-white text-black'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((image, index) => (
            <div
              key={`${image.src}-${selectedCategory}`}
              className={`group relative cursor-pointer overflow-hidden bg-gray-900 transition-all duration-700 hover:scale-105 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[4/5] h-full w-full object-cover transition-all duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100">
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-light tracking-wide mb-1">{image.alt}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70 text-xs tracking-widest">{image.category.toUpperCase()}</span>
                    <div className="flex items-center space-x-1 text-white/70">
                      <Heart size={12} />
                      <span className="text-xs">{image.likes}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover Icon */}
              <div className="absolute top-4 right-4 opacity-0 transition-all duration-300 group-hover:opacity-100">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                  <Eye size={16} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm">
            <div className="relative max-h-screen max-w-screen-xl p-4 w-full">
              <img
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].alt}
                className="max-h-full max-w-full object-contain mx-auto"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <h3 className="text-white text-lg font-light tracking-wide mb-2">
                  {filteredImages[selectedImage].alt}
                </h3>
                <div className="flex items-center justify-center space-x-4 text-white/70">
                  <span className="text-xs tracking-widest">
                    {filteredImages[selectedImage].category.toUpperCase()}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Heart size={12} />
                    <span className="text-xs">{filteredImages[selectedImage].likes}</span>
                  </div>
                </div>
              </div>
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute right-4 top-4 text-white transition-all duration-300 hover:text-gray-300 hover:rotate-90"
              >
                <X size={32} />
              </button>
              
              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white transition-all duration-300 hover:text-gray-300 hover:scale-110"
              >
                <ChevronLeft size={40} />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white transition-all duration-300 hover:text-gray-300 hover:scale-110"
              >
                <ChevronRight size={40} />
              </button>

              {/* Image Counter */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 text-sm tracking-widest">
                {selectedImage + 1} / {filteredImages.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}