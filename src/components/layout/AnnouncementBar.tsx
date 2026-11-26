import React, { useState } from 'react';
import { ArrowRight, X, Sparkles, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AnnouncementBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside aria-label="Announcement" className="bg-dark text-white text-xs sm:text-sm py-2.5 px-4 border-b border-dark-muted relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 flex items-center justify-center gap-2 sm:gap-3 text-center">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/20 text-accent text-[11px] font-mono font-medium tracking-wide">
            <Sparkles className="w-3 h-3 text-accent" />
            INTRODUCING RISECORE
          </span>
          <span className="text-zinc-300 hidden sm:inline">•</span>
          <p className="text-zinc-200 font-normal">
            Meet RiseCore — Sleeper Bus Phone Stand at ₹349.
            <span className="text-zinc-400 ml-1.5 hidden md:inline">
              Free Express Delivery across India • Packaging & Handling Included.
            </span>
          </p>
          <Link
            to="/product/risecore-travel-stand"
            className="inline-flex items-center gap-1 font-medium text-accent hover:underline ml-1"
          >
            Order Now
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="text-zinc-400 hover:text-white p-1 rounded-md transition-colors ml-2"
          aria-label="Dismiss announcement"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};

