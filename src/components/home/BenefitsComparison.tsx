import React from 'react';
import { Check, X, Minus } from 'lucide-react';

interface ComparisonRow {
  aspect: string;
  traditional: string;
  risecore: string;
}

const COMPARISONS: ComparisonRow[] = [
  {
    aspect: 'Hands-Free Comfort',
    traditional: 'Requires continuous holding for 6–10 hours, leading to tired hands and cold fingers.',
    risecore: 'Completely hands-free. Rest your hands under your blanket or enjoy food while watching.',
  },
  {
    aspect: 'Viewing Angle & Eye-Line',
    traditional: 'Forced downward tilt resting on lap or bent knees, causing neck strain.',
    risecore: '~15° calibrated recline angle naturally aligned with your eye-line while lying on the mattress.',
  },
  {
    aspect: 'Highway Vibration Stability',
    traditional: 'Makeshift bottle props slide or drop on every highway turn or sudden brake.',
    risecore: 'Rigid tapered spine with high-friction silicone dampens highway bumps.',
  },
  {
    aspect: 'Orientation Adjustment',
    traditional: 'Awkward to prop horizontally for movies without falling over.',
    risecore: 'Instant 360° fluid pivot between widescreen movie mode and portrait scrolling.',
  },
  {
    aspect: 'Cable Clearance',
    traditional: 'Resting phone on bottom edges bends and strains expensive USB-C cables.',
    risecore: 'Open-bracket bottom cutout gives unrestricted charging port access.',
  },
  {
    aspect: 'Portability',
    traditional: 'Heavy bulky desk stands or bendy goose-neck arms take huge bag space.',
    risecore: 'Ultra-light 78g foldable pocket profile designed specifically for frequent travel.',
  },
];

export const BenefitsComparison: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            SIDE-BY-SIDE EVALUATION
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Holding manually vs RiseCore.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            See why thousands of sleeper bus commuters refuse to travel without their RiseCore stand.
          </p>
        </div>

        {/* Clean Comparison Table / Cards */}
        <div className="max-w-4xl mx-auto bg-surface-elevated rounded-3xl border border-border shadow-subtle overflow-hidden">
          <div className="grid grid-cols-12 bg-dark text-white p-5 sm:p-6 text-xs sm:text-sm font-semibold border-b border-dark-muted">
            <div className="col-span-4 sm:col-span-3 font-mono text-zinc-400">FEATURE</div>
            <div className="col-span-4 sm:col-span-4 text-zinc-400">MANUAL HOLDING</div>
            <div className="col-span-4 sm:col-span-5 text-accent font-mono flex items-center gap-1.5">
              <span>WITH RISECORE</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-accent/20 text-accent font-normal">RECOMMENDED</span>
            </div>
          </div>

          <div className="divide-y divide-border">
            {COMPARISONS.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-5 sm:p-6 gap-2 sm:gap-4 items-center hover:bg-black/[0.02] transition-colors text-xs sm:text-sm"
              >
                <div className="col-span-12 sm:col-span-3 font-semibold text-dark">
                  {row.aspect}
                </div>
                <div className="col-span-6 sm:col-span-4 text-muted flex items-start gap-2">
                  <X className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <span>{row.traditional}</span>
                </div>
                <div className="col-span-6 sm:col-span-5 text-dark font-medium flex items-start gap-2 bg-accent/5 p-2.5 rounded-xl border border-accent/20">
                  <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{row.risecore}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-surface text-center text-xs text-muted border-t border-border">
            Comparison represents everyday commuter feedback. Fitment subject to individual coach AC vent specifications.
          </div>
        </div>
      </div>
    </section>
  );
};

