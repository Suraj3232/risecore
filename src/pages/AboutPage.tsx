import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Shield, Sparkles, Target, Users, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-14 sm:py-20 bg-background min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Intro */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            THE RISECORE ORIGIN
          </p>
          <h1 className="text-3xl sm:text-6xl font-extrabold text-dark font-sans tracking-tight leading-tight">
            Born on a 14-hour overnight sleeper trip.
          </h1>
          <p className="text-base sm:text-xl text-muted mt-6 leading-relaxed">
            In 2024, our founders traveled on an overnight sleeper bus from Mumbai to Bengaluru. Lying down on the berth mattress with tired arms, propping a phone against water bottles, and watching it crash to the floor on every highway curve led to a single question:
            <br />
            <em className="text-dark font-semibold not-italic block mt-3">
              "Why is there no dedicated, rock-solid travel mount designed for sleeper bus berths?"
            </em>
          </p>
        </div>

        {/* Visual Graphic Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-dark p-8 sm:p-14 border border-dark-muted shadow-2xl mb-16 text-white">
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
              OUR MISSION
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-sans tracking-tight mb-4">
              Restoring comfort to India’s long-distance highway transit.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Every night, over 500,000 passengers board intercity sleeper buses across India. We engineer purposeful, zero-clutter hardware that solves real journey frustrations without gimmicks.
            </p>
          </div>
          <div className="absolute -bottom-10 -right-10 w-80 h-80 opacity-20 pointer-events-none">
            <img src="/images/products/risecore-main.svg" alt="RiseCore graphic" />
          </div>
        </div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-surface rounded-2xl p-7 border border-border shadow-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-dark text-accent flex items-center justify-center font-mono font-bold text-sm">
              01
            </div>
            <h3 className="text-lg font-bold text-dark font-sans">
              Precision Engineering
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              We reject cheap plastic goose-necks that shake violently. We use glass-filled polymers, knurled locking collars, and precision silicone dampening.
            </p>
          </div>

          <div className="bg-surface rounded-2xl p-7 border border-border shadow-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-dark text-accent flex items-center justify-center font-mono font-bold text-sm">
              02
            </div>
            <h3 className="text-lg font-bold text-dark font-sans">
              Radical Transparency
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              We never claim universal compatibility when bus builders use varied vent shapes. We provide clear fitment guides and an honest 7-day guarantee.
            </p>
          </div>

          <div className="bg-surface rounded-2xl p-7 border border-border shadow-subtle space-y-3">
            <div className="w-10 h-10 rounded-xl bg-dark text-accent flex items-center justify-center font-mono font-bold text-sm">
              03
            </div>
            <h3 className="text-lg font-bold text-dark font-sans">
              Pocketable Form Factor
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Travel hardware must disappear into your pocket. RiseCore folds down flat to approximately 175 grams so you never hesitate to bring it along.
            </p>
          </div>
        </div>

        {/* Engineering Anatomy Detail Box */}
        <div className="bg-surface-elevated rounded-3xl p-8 sm:p-12 border border-border mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-dark font-sans mb-6">
            Designed and Prototyped in Bengaluru
          </h3>
          <p className="text-xs sm:text-sm text-muted leading-relaxed mb-6">
            From the initial 3D printed CAD models tested on overnight Volvo multi-axle journeys between Bangalore and Goa, to the final injection tooling utilizing industrial-grade materials, RiseCore is designed to withstand thousands of kilometers of rough highway conditions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-border text-xs font-mono text-dark">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              Design Studio: Indiranagar, Bengaluru
            </span>
            <span className="text-zinc-300">•</span>
            <span>Fulfillment Centers: Bhiwandi & Hosur</span>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center pt-8">
          <Link
            to="/product/risecore-travel-stand"
            className="inline-flex items-center gap-2 bg-dark text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-black transition-all shadow-premium"
          >
            <span>Experience RiseCore — ₹349</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </div>
    </main>
  );
};

