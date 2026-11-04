import React, { useState } from 'react';
import { ArrowRight, Check, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Step {
  number: string;
  title: string;
  description: string;
  visualLabel: string;
  tip: string;
}

const STEPS: Step[] = [
  {
    number: '01',
    title: 'Snap Onto Compatible Mount Point',
    description: 'Depress the spring clip lever and slide the silicone jaws over a horizontal AC vent slat or interior berth ledge. Release the lever to clamp firmly.',
    visualLabel: 'Clamp onto louver slat (12–28mm)',
    tip: 'Ensure the clip is pushed flush against the slat for maximum grip.',
  },
  {
    number: '02',
    title: 'Insert Your Smartphone',
    description: 'Slide your phone into the open-bracket cradle. The spring tension grips phones from 62mm to 88mm width, even with protective phone cases on.',
    visualLabel: 'Compatible with iPhone & Android',
    tip: 'The bottom cutaway leaves the charging port and speaker open.',
  },
  {
    number: '03',
    title: 'Adjust Angle & Lock Collar',
    description: 'Swivel the 360-degree ball joint to landscape or portrait mode. Tighten the knurled rotating collar to lock the angle against highway bumps.',
    visualLabel: '360° Swivel with ~15° Recline',
    tip: 'Set and forget — stays steady through sharp curves and highway speeds.',
  },
];

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-20 sm:py-28 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            SEAMLESS SIMPLICITY
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Ready in 3 effortless steps.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            No tools. No permanent adhesives. No suction cups that lose grip in the bus AC chill.
          </p>
        </div>

        {/* 3 Step Interactive Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          {/* Step Selector List (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-surface border-dark shadow-sm ring-1 ring-dark/5'
                      : 'bg-surface-elevated/70 border-border hover:border-dark/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-muted">
                      STEP {step.number}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-accent inline-block" />
                    )}
                  </div>
                  <h3 className="text-base font-bold text-dark font-sans mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Step Interactive Visual Stage (7 Cols) */}
          <div className="lg:col-span-7 bg-dark rounded-3xl p-8 border border-dark-muted text-white relative min-h-[380px] flex flex-col justify-between overflow-hidden shadow-xl">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-mono text-accent">
                VISUAL DEMONSTRATION • STEP {STEPS[activeStep].number}
              </span>
              <span className="text-xs font-mono text-zinc-400">
                {STEPS[activeStep].visualLabel}
              </span>
            </div>

            {/* Dynamic Step Illustration */}
            <div className="relative z-10 py-10 flex items-center justify-center">
              {activeStep === 0 && (
                <div className="w-full max-w-sm flex flex-col items-center">
                  <img
                    src="/images/products/risecore-clip.svg"
                    alt="Attaching clip to AC vent slat"
                    className="w-56 h-auto object-contain rounded-xl"
                  />
                  <span className="text-xs font-mono text-zinc-300 mt-4 text-center">
                    Dual spring jaws clamp securely around the vent louver slat
                  </span>
                </div>
              )}

              {activeStep === 1 && (
                <div className="w-full max-w-sm flex flex-col items-center">
                  <img
                    src="/images/products/risecore-cradle.svg"
                    alt="Placing phone in open cradle"
                    className="w-56 h-auto object-contain rounded-xl"
                  />
                  <span className="text-xs font-mono text-zinc-300 mt-4 text-center">
                    Silicone friction padding cushions and secures your phone
                  </span>
                </div>
              )}

              {activeStep === 2 && (
                <div className="w-full max-w-sm flex flex-col items-center">
                  <img
                    src="/images/products/risecore-joint.svg"
                    alt="Adjusting 360 degree ball joint"
                    className="w-56 h-auto object-contain rounded-xl"
                  />
                  <span className="text-xs font-mono text-zinc-300 mt-4 text-center">
                    360° rotation locked tight with the knurled rotating collar
                  </span>
                </div>
              )}
            </div>

            {/* Step Pro Tip & Next Step Button */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-zinc-400 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <span>Tip: {STEPS[activeStep].tip}</span>
              </div>

              <button
                onClick={() => setActiveStep((prev) => (prev + 1) % STEPS.length)}
                className="text-xs font-mono text-white hover:text-accent flex items-center gap-1 self-end sm:self-auto"
              >
                <span>Next Step</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Transparent Compatibility Advisory Banner */}
        <div className="mt-12 max-w-4xl mx-auto bg-amber-500/10 border border-amber-500/25 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-zinc-800 leading-relaxed">
            <strong className="font-semibold text-dark">Mounting Point Compatibility Notice: </strong>
            RiseCore requires a graspable horizontal slat or berth ledge (12mm to 28mm depth). While compatible with most modern sleeper buses, berth fixtures vary by fleet builder. We stand behind our fitment with an honest 7-day exchange or refund if your regular travel route bus uses incompatible vents.
            <Link to="/faq" className="underline font-medium text-dark ml-1">
              Read Compatibility Details &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

