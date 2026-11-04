import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Search, ShieldCheck } from 'lucide-react';
import { FAQS, FAQItem } from '../../data/faqs';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-3'); // open compatibility question by default
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState('');

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCat = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchFilter.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'compatibility', label: 'Bus Compatibility' },
    { id: 'usage', label: 'Installation & Usage' },
    { id: 'product', label: 'Specs & Materials' },
    { id: 'shipping', label: 'Ordering & Returns' },
  ];

  return (
    <section id="faq-section" className="py-20 sm:py-28 bg-surface border-b border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            QUESTIONS & ANSWERS
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-muted mt-3">
            Clear, transparent answers about RiseCore, bus vent compatibility, and our 7-day guarantee.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="mb-10 space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Filter questions by keyword (e.g. vent, return, phone size)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-xs sm:text-sm text-dark placeholder:text-muted focus:outline-none focus:border-dark"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-dark text-white shadow-sm'
                    : 'bg-surface-elevated text-muted hover:text-dark border border-border'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const isCompatibilityFaq = faq.id === 'faq-3';

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? 'bg-surface-elevated border-dark/40 shadow-sm'
                    : 'bg-surface border-border hover:border-dark/20'
                } ${isCompatibilityFaq ? 'border-accent/80' : ''}`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                >
                  <span className="font-semibold text-base sm:text-lg text-dark font-sans flex items-center gap-2.5">
                    {isCompatibilityFaq && (
                      <span className="w-2 h-2 rounded-full bg-accent inline-block flex-shrink-0" />
                    )}
                    {faq.question}
                  </span>
                  <div className="p-1 rounded-lg bg-surface border border-border text-muted flex-shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-dark" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-muted text-xs sm:text-sm leading-relaxed border-t border-border/50 pt-4">
                    <p>{faq.answer}</p>
                    {isCompatibilityFaq && (
                      <div className="mt-3 p-3 rounded-xl bg-accent/10 border border-accent/30 text-dark text-xs flex items-center gap-2 font-mono">
                        <ShieldCheck className="w-4 h-4 text-dark flex-shrink-0" />
                        <span>Honest Guarantee: 7 days to test fitment on your bus route. Full refund if incompatible.</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

