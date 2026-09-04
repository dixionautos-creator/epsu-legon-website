import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({ images, activeIndex, onClose, onIndexChange }) {
  // ── Keyboard navigation ────────────────────────────────────────────────────
  // useEffect MUST come before any conditional return (Rules of Hooks).
  // All referenced values are in the dependency array to prevent stale closures.
  useEffect(() => {
    if (activeIndex === null || !images) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onIndexChange((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onIndexChange((activeIndex + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, images, onClose, onIndexChange]);

  // ── Focus the close button when the lightbox opens ─────────────────────────
  useEffect(() => {
    if (activeIndex === null) return;
    const btn = document.getElementById('lightbox-close-btn');
    btn?.focus();
  }, [activeIndex]);

  // ── Guard (after all hooks) ────────────────────────────────────────────────
  if (activeIndex === null || !images || !images[activeIndex]) return null;

  const current = images[activeIndex];

  const handlePrev = (e) => {
    e.stopPropagation();
    onIndexChange((activeIndex - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    onIndexChange((activeIndex + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo lightbox: ${current.title}`}
    >
      {/* Close button */}
      <button
        id="lightbox-close-btn"
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/20"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Prev button */}
      <button
        onClick={handlePrev}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all border border-white/20"
        aria-label="Previous photograph"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Next button */}
      <button
        onClick={handleNext}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all border border-white/20"
        aria-label="Next photograph"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Content */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[75vh] w-full flex items-center justify-center overflow-hidden rounded-2xl bg-black">
          <img
            src={current.image}
            alt={current.title}
            className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl transition-all"
          />
        </div>

        {/* Caption */}
        <div className="w-full mt-4 text-center px-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#7A1F3D] text-white">
              {current.category}
            </span>
            <span className="text-xs text-white/50">
              {activeIndex + 1} of {images.length}
            </span>
          </div>
          <h4 className="text-lg font-bold text-white mb-1">{current.title}</h4>
          {current.caption && (
            <p className="text-xs sm:text-sm text-white/70 max-w-2xl mx-auto">
              {current.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
