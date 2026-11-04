import React, { useState } from 'react';
import { RotateCw, Sparkles, Layers, Eye, Smartphone, CheckCircle } from 'lucide-react';

interface ComponentDetail {
  id: string;
  name: string;
  badge: string;
  description: string;
  highlightCoordinates: { x: number; y: number };
}

const COMPONENTS: ComponentDetail[] = [
  {
    id: 'clip',
    name: 'Snap-On Mounting Clip',
    badge: '12-28mm Slat Jaw',
    description: 'Reinforced dual-jaw clamp with textured silicone pads that grips onto compatible bus AC vent louvers or berth frame lips without tools.',
    highlightCoordinates: { x: 30, y: 48 },
  },
  {
    id: 'arm',
    name: 'Rigid Tapered Support Arm',
    badge: 'Vibration-Damped',
    description: 'Engineered structural spine that isolates highway bumps and engine vibration, preventing phone oscillation while traveling at 80 km/h.',
    highlightCoordinates: { x: 48, y: 50 },
  },
  {
    id: 'joint',
    name: 'Adjustable Ball Joint',
    badge: '360° Omni-Pivot',
    description: 'Smooth precision pivot enabling fluid landscape-to-portrait switching and multi-angle orientation for upper or lower berth viewing.',
    highlightCoordinates: { x: 58, y: 48 },
  },
  {
    id: 'collar',
    name: 'Rotating Friction Collar',
    badge: 'Lock-Tight Thread',
    description: 'Tactile knurled tension ring that locks the exact tilt firmly so road speed-breakers will not cause the phone to sag.',
    highlightCoordinates: { x: 64, y: 46 },
  },
  {
    id: 'cradle',
    name: 'Open-Bracket Phone Cradle',
    badge: '62-88mm Device Fit',
    description: 'Low-profile cradle lined with micro-textured rubber to hold smartphones securely without covering the charging port or volume controls.',
    highlightCoordinates: { x: 74, y: 44 },
  },
  {
    id: 'tilt',
    name: 'Approx. 15° Recliner Bias',
    badge: 'Ergonomic Calibration',
    description: 'Specifically calculated 15-degree tilt angle optimized for the natural eye-line of passengers resting on a sleeper bus mattress.',
    highlightCoordinates: { x: 78, y: 28 },
  },
];

export const Product3DViewer: React.FC = () => {
  const [activeComponent, setActiveComponent] = useState<ComponentDetail>(COMPONENTS[0]);
  const [rotationAngle, setRotationAngle] = useState(15);
  const [mode, setMode] = useState<'landscape' | 'portrait'>('landscape');
  const [isExploded, setIsExploded] = useState(false);

  return (
    <div className="bg-dark text-white rounded-3xl p-6 sm:p-10 border border-dark-muted shadow-2xl relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Control Bar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/20 text-accent text-xs font-mono font-medium mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            INTERACTIVE ANATOMY & ROTATION VIEWER
          </div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
            Engineered for Sleeper Bus Berths
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Tap any component to examine the precision mechanical architecture.
          </p>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode(mode === 'landscape' ? 'portrait' : 'landscape')}
            className="flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5 text-accent" />
            <span>Mode: {mode === 'landscape' ? 'Landscape (Movies)' : 'Portrait (Feeds)'}</span>
          </button>

          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-xl border transition-colors ${
              isExploded
                ? 'bg-accent text-dark font-semibold border-accent'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-zinc-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isExploded ? 'Anatomy: Exploded' : 'Anatomy: Assembled'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-center relative z-10">
        {/* Visual Render Stage (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-black/40 rounded-2xl p-6 sm:p-8 border border-white/10 relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center overflow-hidden">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 bg-tech-grid-dark opacity-30 pointer-events-none" />

          {/* Interactive SVG Diagram representing the assembled/exploded stand */}
          <div className="relative w-full max-w-lg aspect-[4/3] flex items-center justify-center">
            <svg
              viewBox="0 0 600 450"
              className="w-full h-full drop-shadow-2xl transition-transform duration-500"
              style={{
                transform: `rotate(${mode === 'portrait' ? 10 : -5}deg) scale(${isExploded ? 0.92 : 1})`,
              }}
            >
              {/* AC Vent Wall Section */}
              <g transform="translate(60, 100)" opacity="0.65">
                <rect x="0" y="0" width="70" height="250" rx="10" fill="#18181E" stroke="#373743" stroke-width="1.5" />
                <line x1="10" y1="50" x2="60" y2="50" stroke="#353540" stroke-width="4" stroke-linecap="round" />
                <line x1="10" y1="90" x2="60" y2="90" stroke="#353540" stroke-width="4" stroke-linecap="round" />
                <line x1="10" y1="130" x2="60" y2="130" stroke="#C8FF00" stroke-width="5" stroke-linecap="round" />
                <line x1="10" y1="170" x2="60" y2="170" stroke="#353540" stroke-width="4" stroke-linecap="round" />
                <line x1="10" y1="210" x2="60" y2="210" stroke="#353540" stroke-width="4" stroke-linecap="round" />
                <text x="35" y="240" fill="#71717A" font-size="8" font-family="'JetBrains Mono', monospace" text-anchor="middle">AC VENT</text>
              </g>

              {/* 1. Snap-On Mounting Clip */}
              <g
                transform={`translate(${isExploded ? 120 : 130}, 210)`}
                className="cursor-pointer transition-transform duration-300"
                onClick={() => setActiveComponent(COMPONENTS[0])}
              >
                <path
                  d="M-15 -18 L25 -18 Q38 -18 42 -2 L46 22 Q42 38 25 38 L-15 38"
                  fill={activeComponent.id === 'clip' ? '#2F2F38' : '#22222A'}
                  stroke={activeComponent.id === 'clip' ? '#C8FF00' : '#454555'}
                  strokeWidth="2.5"
                />
                <rect x="-8" y="-12" width="16" height="8" rx="2" fill="#C8FF00" />
                <rect x="-8" y="22" width="16" height="8" rx="2" fill="#C8FF00" />
                {activeComponent.id === 'clip' && (
                  <circle cx="20" cy="10" r="14" fill="#C8FF00" opacity="0.2" className="animate-ping" />
                )}
              </g>

              {/* 2. Rigid Tapered Support Arm */}
              <g
                transform={`translate(${isExploded ? 200 : 180}, 218)`}
                className="cursor-pointer transition-transform duration-300"
                onClick={() => setActiveComponent(COMPONENTS[1])}
              >
                <path
                  d="M 0 0 L 110 24 Q 125 26 135 20 L 145 10 L 140 -10 Q 125 -6 110 -12 L 0 -18 Z"
                  fill={activeComponent.id === 'arm' ? '#32323D' : '#262630'}
                  stroke={activeComponent.id === 'arm' ? '#C8FF00' : '#4B4B5B'}
                  strokeWidth="2"
                />
                <text x="55" y="6" fill="#9CA3AF" font-size="8" font-family="'JetBrains Mono', monospace" font-weight="600" letter-spacing="1">RISECORE</text>
              </g>

              {/* 3 & 4. Ball Joint & Rotating Collar */}
              <g
                transform={`translate(${isExploded ? 340 : 325}, 225)`}
                className="cursor-pointer transition-transform duration-300"
                onClick={() => setActiveComponent(COMPONENTS[2])}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  fill="#18181F"
                  stroke={activeComponent.id === 'joint' ? '#C8FF00' : '#575769'}
                  strokeWidth="2.5"
                />
                <circle cx="-3" cy="-3" r="14" fill="#2E2E39" opacity="0.5" />
                {/* Collar */}
                <g onClick={(e) => { e.stopPropagation(); setActiveComponent(COMPONENTS[3]); }}>
                  <rect
                    x="10"
                    y="-20"
                    width="18"
                    height="40"
                    rx="4"
                    fill={activeComponent.id === 'collar' ? '#353542' : '#22222A'}
                    stroke={activeComponent.id === 'collar' ? '#C8FF00' : '#4E4E5E'}
                    strokeWidth="2"
                  />
                  <line x1="15" y1="-14" x2="15" y2="14" stroke="#C8FF00" strokeWidth="1.5" />
                  <line x1="20" y1="-14" x2="20" y2="14" stroke="#66667A" strokeWidth="1.5" />
                </g>
              </g>

              {/* 5 & 6. Cradle & Smartphone with Tilt Angle */}
              <g
                transform={`translate(${isExploded ? 430 : 390}, 220) rotate(${rotationAngle * (mode === 'landscape' ? -1 : 0)})`}
                className="cursor-pointer transition-transform duration-300"
                onClick={() => setActiveComponent(COMPONENTS[4])}
              >
                {/* Cradle Backplate */}
                <rect
                  x="-20"
                  y="-85"
                  width="26"
                  height="170"
                  rx="10"
                  fill={activeComponent.id === 'cradle' ? '#2F2F3B' : '#202027'}
                  stroke={activeComponent.id === 'cradle' ? '#C8FF00' : '#474758'}
                  strokeWidth="2"
                />
                <circle cx="-7" cy="0" r="4" fill="#C8FF00" />

                {/* Cradle top & bottom retaining claws */}
                <path d="M -20 -85 L 14 -85 L 14 -65 L -4 -65" fill="#292934" stroke="#525264" strokeWidth="1.5" />
                <path d="M -20 85 L 14 85 L 14 65 L -4 65" fill="#292934" stroke="#525264" strokeWidth="1.5" />

                {/* Mounted Smartphone */}
                <g
                  transform={`translate(8, ${mode === 'landscape' ? -120 : -140})`}
                  className="transition-all duration-300"
                >
                  <rect
                    x="0"
                    y="0"
                    width={mode === 'landscape' ? 200 : 130}
                    height={mode === 'landscape' ? 240 : 280}
                    rx="22"
                    fill="#08080A"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeOpacity="0.8"
                  />
                  {/* Phone Screen Display */}
                  <rect
                    x="6"
                    y="6"
                    width={mode === 'landscape' ? 188 : 118}
                    height={mode === 'landscape' ? 228 : 268}
                    rx="16"
                    fill="#040711"
                  />
                  {/* Streaming playback mock */}
                  <circle cx="30" cy="30" r="8" fill="#C8FF00" opacity="0.3" />
                  <rect x="50" y="26" width="60" height="8" rx="4" fill="#334155" />
                  <rect x="20" y={mode === 'landscape' ? 190 : 230} width={mode === 'landscape' ? 160 : 90} height="4" rx="2" fill="#C8FF00" />
                </g>
              </g>
            </svg>

            {/* Tilt Angle Arc Display */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-zinc-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span>Current Recline Angle: ~{rotationAngle}°</span>
            </div>
          </div>

          {/* Interactive Tilt Slider */}
          <div className="absolute bottom-4 inset-x-6 sm:inset-x-8 flex items-center gap-3 bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
            <span className="text-[11px] font-mono text-zinc-400 whitespace-nowrap">Tilt Angle:</span>
            <input
              type="range"
              min="0"
              max="25"
              value={rotationAngle}
              onChange={(e) => setRotationAngle(Number(e.target.value))}
              className="w-full accent-accent h-1.5 bg-zinc-700 rounded-lg cursor-pointer"
            />
            <span className="text-xs font-mono font-semibold text-accent whitespace-nowrap">
              {rotationAngle}°
            </span>
          </div>
        </div>

        {/* Component Selector & Detailed Breakdown (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-semibold text-accent uppercase tracking-wider">
                {activeComponent.badge}
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                Component {COMPONENTS.findIndex((c) => c.id === activeComponent.id) + 1} of 6
              </span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">
              {activeComponent.name}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              {activeComponent.description}
            </p>
          </div>

          {/* 6 Component Select Buttons */}
          <div className="grid grid-cols-2 gap-2">
            {COMPONENTS.map((comp) => {
              const isSelected = comp.id === activeComponent.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => setActiveComponent(comp)}
                  className={`text-left p-3 rounded-xl border transition-all text-xs ${
                    isSelected
                      ? 'bg-accent/15 border-accent text-white shadow-sm'
                      : 'bg-white/5 border-white/5 text-zinc-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-medium">
                    {isSelected && <CheckCircle className="w-3.5 h-3.5 text-accent flex-shrink-0" />}
                    <span className="line-clamp-1">{comp.name}</span>
                  </div>
                  <span className="text-[10px] text-zinc-500 font-mono mt-0.5 block">
                    {comp.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Compatibility Notice Reminder */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-200/90 leading-snug">
            <span className="font-semibold text-amber-200">Note:</span> Vent slot dimensions vary across bus operators. Fits horizontal slat vents (12–28mm depth). Test during your journey with our 7-day fitment guarantee.
          </div>
        </div>
      </div>
    </div>
  );
};

