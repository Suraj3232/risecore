import React, { useState } from 'react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../../data/products';

export const ProductShowcase: React.FC = () => {
  const product = INITIAL_PRODUCTS.find((p) => p.active) || INITIAL_PRODUCTS[0];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const currentImage = product.images[selectedImageIndex] || product.images[0];

  const handlePrev = () => {
    setSelectedImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 sm:py-28 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            PRECISION CRAFTED
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Every angle. Purpose-built.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            Explore RiseCore from every perspective. Designed with structural integrity, premium materials, and compact portability.
          </p>
        </div>

        {/* Gallery Showcase Stage */}
        <div className="bg-surface rounded-3xl p-6 sm:p-10 border border-border shadow-premium max-w-5xl mx-auto">
          {/* Main Large Visual Stage */}
          <div className="relative bg-dark rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center p-4 sm:p-8 group border border-dark-muted">
            <img
              src={currentImage.url}
              alt={currentImage.alt}
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />

            {/* Label Badge */}
            <div className="absolute top-4 left-4 glass-panel-dark px-3 py-1.5 rounded-lg text-xs font-mono text-zinc-300">
              {currentImage.label}
            </div>

            {/* Zoom Action Trigger */}
            <button
              onClick={() => setIsZoomOpen(true)}
              className="absolute top-4 right-4 p-2.5 rounded-xl glass-panel-dark text-zinc-300 hover:text-white transition-colors"
              title="Click to Zoom"
              aria-label="Zoom image"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-panel-dark text-zinc-300 hover:text-white transition-colors"
              aria-label="Previous view"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass-panel-dark text-zinc-300 hover:text-white transition-colors"
              aria-label="Next view"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mt-6">
            {product.images.map((img, idx) => {
              const isSelected = idx === selectedImageIndex;
              return (
                <button
                  key={img.id}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all p-1 bg-dark flex flex-col items-center justify-center ${
                    isSelected ? 'border-accent shadow-sm ring-2 ring-accent/30' : 'border-border/80 hover:border-dark/40 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-contain" />
                  <span className="absolute bottom-1 inset-x-1 text-[9px] font-mono text-zinc-300 bg-black/80 rounded py-0.5 text-center truncate px-1">
                    {img.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Image Description Summary */}
          <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between text-xs text-muted gap-2">
            <span>
              <strong>Showing:</strong> {currentImage.alt}
            </span>
            <span className="font-mono text-dark">
              Angle {selectedImageIndex + 1} of {product.images.length}
            </span>
          </div>
        </div>

        {/* Modal Zoom View */}
        {isZoomOpen && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center">
              <button
                onClick={() => setIsZoomOpen(false)}
                className="absolute -top-12 right-0 text-white hover:text-accent p-2 transition-colors"
                aria-label="Close zoom modal"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={currentImage.url}
                alt={currentImage.alt}
                className="max-h-[80vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
              />
              <p className="text-zinc-300 text-xs font-mono mt-4 text-center">
                {currentImage.label} — {currentImage.alt}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

