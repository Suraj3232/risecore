import React from 'react';
import { Armchair, AlertCircle, Sparkles, CheckCircle2, XCircle } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            THE COMMUTE DILEMMA
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Long journeys deserve better.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            India’s overnight sleeper buses cover hundreds of kilometers across state highways. But keeping yourself entertained shouldn’t be a physical workout.
          </p>
        </div>

        {/* Split Contrast Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Card 1: The Problem (Holding Manually) */}
          <div className="bg-surface-elevated rounded-3xl p-8 sm:p-10 border border-border flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mb-6">
                <AlertCircle className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono font-medium text-rose-600 uppercase tracking-wider">
                The Common Journey Reality
              </span>
              <h3 className="text-2xl font-bold text-dark mt-1 mb-4 font-sans">
                Tired hands, neck cramp, dropped screens.
              </h3>

              <p className="text-muted text-sm leading-relaxed mb-6">
                Balancing your phone against the bus window curtain, propping it with a water bottle, or clutching it with numb fingers while the bus rolls over highway curves.
              </p>

              <div className="space-y-3.5 border-t border-border pt-6">
                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-dark font-medium block">Wrist & Finger Exhaustion</strong>
                    <span className="text-xs text-muted">Holding a 220g smartphone for a 3-hour movie becomes physically draining.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-dark font-medium block">Compromised Viewing Angle</strong>
                    <span className="text-xs text-muted">Straining your neck downward or awkwardly leaning against berth divider panels.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-dark font-medium block">Sudden Braking & Drops</strong>
                    <span className="text-xs text-muted">Any sudden highway stop knocks improvised makeshift props onto the floor.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-border/60 text-xs font-mono text-muted">
              Average journey duration: 8 – 14 hours
            </div>
          </div>

          {/* Card 2: The Solution (RiseCore) */}
          <div className="bg-dark text-white rounded-3xl p-8 sm:p-10 border border-dark-muted shadow-xl flex flex-col justify-between relative overflow-hidden">
            {/* Subtle Accent Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-accent/20 border border-accent/40 flex items-center justify-center text-accent mb-6">
                <Sparkles className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono font-medium text-accent uppercase tracking-wider">
                The RiseCore Standard
              </span>
              <h3 className="text-2xl font-bold text-white mt-1 mb-4 font-sans">
                Effortless hands-free viewing, calibrated for your berth.
              </h3>

              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                A purpose-built travel stand that clamps near the overhead or side AC vent, elevating your smartphone to a comfortable, steady eye-line so you can lie back and relax.
              </p>

              <div className="space-y-3.5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-white font-medium block">Pure Hands-Free Freedom</strong>
                    <span className="text-xs text-zinc-400">Keep both hands warm under the blanket or enjoy a snack while watching your favorite series.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-white font-medium block">Optimized 15° Recliner Bias</strong>
                    <span className="text-xs text-zinc-400">Naturally aligned with the posture of a traveler lying down on a sleeper mattress.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-sm text-white font-medium block">Anti-Slip Silicone Vent Grip</strong>
                    <span className="text-xs text-zinc-400">Dampens road vibrations and holds tightly without scratching bus cabin surfaces.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-zinc-400 flex items-center justify-between relative z-10">
              <span>Setup time: Under 15 seconds</span>
              <span className="text-accent font-semibold">Weight: ~175g</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

