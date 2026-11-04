import React, { useEffect } from 'react';
import { FaqSection } from '../components/home/FaqSection';
import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';

export const FaqPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-10 bg-background min-h-screen">
      <FaqSection />
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h3 className="text-xl font-bold text-dark font-sans mb-2">
          Still have questions about your specific bus model?
        </h3>
        <p className="text-xs sm:text-sm text-muted mb-6">
          Send us a photo of your sleeper berth vent via our contact form and our engineering team will advise on fitment.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-dark text-white text-xs font-semibold px-6 py-3 rounded-full hover:bg-black transition-all"
        >
          <span>Ask Fitment Support</span>
          <ArrowRight className="w-3.5 h-3.5 text-accent" />
        </Link>
      </div>
    </main>
  );
};

