import React from 'react';
import {
  Anchor,
  Compass,
  RotateCw,
  Pocket,
  Tv,
  Bus,
  Check,
} from 'lucide-react';

interface FeatureItem {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

const FEATURES: FeatureItem[] = [
  {
    icon: Anchor,
    title: 'Snap-On Mounting',
    subtitle: 'Tool-free installation in seconds',
    description: 'Spring-loaded dual clamp with ribbed silicone pads attaches securely onto horizontal AC vent slats and berth frame lips without tools or permanent marks.',
    metric: '12–28mm slat range',
  },
  {
    icon: Compass,
    title: 'Adjustable Viewing Angle',
    subtitle: '15° calibrated recline bias',
    description: 'Precision angled pivot calibrated for the natural recline posture of a traveler lying down on a sleeper mattress, eliminating downward neck tension.',
    metric: '±25° micro-tilt',
  },
  {
    icon: RotateCw,
    title: 'Rotating Design',
    subtitle: '360° omni-pivot ball joint',
    description: 'Switch effortlessly between horizontal landscape mode for widescreen movies and vertical portrait mode for reading or social scrolling.',
    metric: '360° fluid swivel',
  },
  {
    icon: Pocket,
    title: 'Compact & Portable',
    subtitle: 'Pocket-sized travel profile',
    description: 'Folds flat down into an ultra-slim 112mm profile. Easily slips into your jeans pocket, jacket pouch, or backpack side sleeve.',
    metric: '78 grams total weight',
  },
  {
    icon: Tv,
    title: 'Hands-Free Entertainment',
    subtitle: 'Personal cinema in your berth',
    description: 'Enjoy entire movie trilogies or binge-watch shows hands-free while keeping your hands warm under your travel blanket or enjoying meals.',
    metric: 'Zero arm fatigue',
  },
  {
    icon: Bus,
    title: 'Travel-Focused Design',
    subtitle: 'Vibration damping for Indian highways',
    description: 'Glass-fiber reinforced ABS chassis absorbs sudden road bumps and engine vibrations, keeping your screen remarkably steady at highway cruising speeds.',
    metric: 'Highway stabilized',
  },
];

export const Features: React.FC = () => {
  return (
    <section id="product-features" className="py-20 sm:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            ENGINEERING EXCELLENCE
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Designed for the reality of travel.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            Six focused innovations that transform an uncomfortable 12-hour overnight commute into a private, first-class entertainment cabin.
          </p>
        </div>

        {/* 6 Feature Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-surface-elevated rounded-2xl p-7 border border-border hover:border-dark/30 transition-all duration-300 flex flex-col justify-between group hover:shadow-subtle"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-dark text-white flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-sm">
                    <Icon className="w-5 h-5 text-zinc-300 group-hover:text-accent transition-colors" />
                  </div>

                  <span className="text-[11px] font-mono text-muted tracking-wide block mb-1">
                    {feature.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-dark font-sans mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs font-mono">
                  <span className="text-dark font-semibold">{feature.metric}</span>
                  <span className="text-muted text-[10px]">0{idx + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

