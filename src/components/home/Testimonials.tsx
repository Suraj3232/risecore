import React from 'react';
import { MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { Review } from '../../types';

interface TestimonialsProps {
  reviews?: Review[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ reviews = [] }) => {
  // STRICT RULE: No fake testimonials or fake reviews.
  // Component only displays if real approved customer reviews exist in the database.
  const approvedReviews = reviews.filter((r) => r.approved);

  if (approvedReviews.length === 0) {
    // Hidden or clean transparent early-batch notice
    return (
      <section className="py-14 bg-background border-b border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>AUTHENTIC VERIFIED FEEDBACK ONLY</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-dark font-sans tracking-tight">
            Inaugural Production Batch Now Shipping
          </h3>
          <p className="text-xs sm:text-sm text-muted mt-2 max-w-xl mx-auto">
            We do not publish fabricated reviews. Authentic commuter feedback and route reports from verified sleeper bus travelers will appear here as orders reach destinations across India.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            VERIFIED COMMUTER REVIEWS
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark font-sans">
            Real travelers. Real routes.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {approvedReviews.map((rev) => (
            <div key={rev.id} className="bg-surface-elevated p-6 rounded-2xl border border-border">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-sm text-dark">{rev.author}</span>
                <span className="text-xs font-mono text-muted">{rev.journeyRoute}</span>
              </div>
              <h4 className="font-bold text-dark text-sm mb-2">{rev.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

