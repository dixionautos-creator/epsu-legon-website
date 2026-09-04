import React, { useState } from 'react';
import { Camera, Sparkles, ZoomIn, Heart } from 'lucide-react';
import { galleryItems } from '../data/churchData';

export default function GalleryPage({ onOpenLightbox }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Worship', 'Fellowship', 'Events', 'Campus Life', 'Prayer'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#5A1630] via-[#7A1F3D] to-[#3D0B1C] text-white py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold tracking-wide text-white mb-4 border border-white/20">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Memories</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Campus Photo Gallery
          </h1>
          <p className="text-base sm:text-xl text-[#F5E1E8] max-w-2xl mx-auto font-medium">
            Capturing sincere worship, vibrant fellowship, and everyday Christian life on Legon campus.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#7A1F3D] text-white shadow-md'
                  : 'bg-white text-[#4A3E43] hover:bg-[#FAF4F6] border border-[#F2DEE4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            // Find global index in galleryItems so lightbox navigation works properly
            const globalIndex = galleryItems.findIndex(g => g.id === item.id);

            return (
              <button
                key={item.id}
                onClick={() => onOpenLightbox(globalIndex)}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-[#F2DEE4] cursor-pointer transition-all duration-300 flex flex-col text-left w-full"
                aria-label={`Open photo: ${item.title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center border border-white/30 transform scale-75 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-6 h-6" />
                    </span>
                  </div>

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#7A1F3D] text-white shadow-sm">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <h4 className="font-bold text-base text-[#5A1630] group-hover:text-[#7A1F3D] transition-colors mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#736369] leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-xs text-[#736369] bg-[#FAF4F6] p-4 rounded-2xl border border-[#F2DEE4] max-w-xl mx-auto">
          <p>
            Are you an EPSU Legon media volunteer or member with photos from recent campus events? Share them with the Media & Publicity team to feature in our gallery.
          </p>
        </div>
      </section>
    </div>
  );
}
