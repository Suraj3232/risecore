import React from 'react';
import { Moon, Compass, Coffee, MapPin, Sparkles } from 'lucide-react';

interface LifestyleCard {
  title: string;
  subtitle: string;
  route: string;
  description: string;
  icon: React.ElementType;
  tag: string;
}

const LIFESTYLES: LifestyleCard[] = [
  {
    title: 'The Overnight Bangalore – Mumbai Route',
    subtitle: '15 Hours • NH 48 Corridor',
    route: 'Bangalore &rarr; Pune &rarr; Mumbai',
    description: 'When the coach lights dim at 11 PM, snap RiseCore onto your upper berth AC frame, pull up your movie queue, and experience zero hand fatigue.',
    icon: Moon,
    tag: 'Overnight Transit',
  },
  {
    title: 'Weekend Escapes & Coastal Highways',
    subtitle: 'Mumbai to Goa • Konkan Route',
    route: 'Mumbai &rarr; Chiplun &rarr; Panaji',
    description: 'Curves through the Western Ghats mean sudden turns. RiseCore’s rigid tapered arm and locked collar prevent your phone from tilting or sliding.',
    icon: Compass,
    tag: 'Mountain Highway',
  },
  {
    title: 'Students & Working Nomads',
    subtitle: 'Delhi to Manali • Himachal Foothills',
    route: 'ISBT Delhi &rarr; Chandigarh &rarr; Kullu',
    description: 'Stream offline lectures, review documentation, or catch up on podcast episodes with hands completely free while tucked warmly under your blanket.',
    icon: Coffee,
    tag: 'Nomad Work & Study',
  },
];

export const LifestyleShowcase: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            ON THE ROAD
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Built for India’s sleeper routes.
          </h2>
          <p className="text-base sm:text-lg text-muted mt-4">
            From overnight inter-city journeys to winding coastal highways, RiseCore keeps your entertainment steady.
          </p>
        </div>

        {/* 3 Lifestyle Scenario Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LIFESTYLES.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-surface-elevated rounded-3xl p-7 border border-border flex flex-col justify-between hover:border-dark/30 transition-all hover:shadow-subtle group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-dark text-white font-medium">
                      {card.tag}
                    </span>
                    <Icon className="w-5 h-5 text-muted group-hover:text-dark transition-colors" />
                  </div>

                  <h3 className="text-xl font-bold text-dark font-sans mb-1">
                    {card.title}
                  </h3>
                  <div
                    className="text-xs font-mono text-muted mb-4"
                    dangerouslySetInnerHTML={{ __html: card.route }}
                  />

                  <p className="text-xs sm:text-sm text-muted leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border flex items-center justify-between text-xs font-mono text-muted">
                  <span>{card.subtitle}</span>
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

