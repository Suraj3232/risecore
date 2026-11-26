import React from 'react';
import { ArrowRight, Compass, Shield, RotateCw, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { INITIAL_PRODUCTS } from '../../data/products';

export const Hero: React.FC = () => {
  const { addToCart } = useCart();
  const primaryProduct = INITIAL_PRODUCTS.find((p) => p.active) || INITIAL_PRODUCTS[0];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 border-b border-border">
      {/* Background Subtle Tech Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-60 pointer-events-none" />

      {/* Ambient Radial Gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Category Pill Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark text-white text-xs font-mono font-medium shadow-sm border border-dark-muted">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span>BUILT FOR INDIAN SLEEPER BUSES</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-300">₹349</span>
            <span className="text-zinc-500">•</span>
            <span className="text-accent">Free Delivery</span>
          </div>
        </div>

        {/* Hero Headline */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter text-dark font-sans leading-[1.08] mb-6">
            Your Journey.
            <br />
            Your Comfort.
            <br />
            <span className="text-muted font-normal">Your View.</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted font-normal max-w-2xl mx-auto leading-relaxed">
            Meet <strong className="text-dark font-semibold">RiseCore</strong> — the precision phone stand designed specifically to make sleeper-bus journeys more comfortable. Hands-free cinema while you recline.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => addToCart(primaryProduct, 1)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-dark text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-black transition-all shadow-premium hover:shadow-elevated group"
            >
              <span>Shop RiseCore — ₹349</span>
              <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#product-features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface text-dark px-7 py-4 rounded-full text-base font-medium border border-border hover:bg-surface-elevated transition-colors shadow-subtle"
            >
              <span>Explore Features</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-muted font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Free Express Delivery across India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Cash on Delivery & Razorpay
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              7-Day Fitment Verification
            </span>
          </div>
        </div>

        {/* Large Product Showcase Visual (Cinematic Dark Stage) */}
        <div className="mt-8 relative max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-dark-muted shadow-2xl bg-dark group">
            {/* The Cinematic Render */}
            <img
              src="/images/products/risecore-main.svg"
              alt="RiseCore Travel Stand mounted in sleeper bus"
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.01]"
            />

            {/* Overlay Glass Badges on Image */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-col gap-2">
              <div className="glass-panel-dark px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-300 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Snap-on AC Vent Installation</span>
              </div>
            </div>

            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
              <div className="glass-panel-dark px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-300 flex items-center gap-2">
                <RotateCw className="w-3.5 h-3.5 text-accent" />
                <span>360° Swivel • ~15° Recline Tilt</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

