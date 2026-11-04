import React, { useEffect } from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-14 sm:py-20 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            LEGAL & COMPLIANCE
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark font-sans tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-muted mt-2">
            Effective Date: November 2026 • Compliant with India’s Digital Personal Data Protection Act (DPDPA)
          </p>
        </div>

        <div className="bg-surface rounded-3xl p-6 sm:p-10 border border-border shadow-subtle space-y-6 text-xs sm:text-sm text-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">1. Overview</h2>
            <p>
              RiseCore Hardware Pvt. Ltd. ("RiseCore", "we", "us", or "our") respects your privacy. This Privacy Policy describes how we collect, store, process, and protect your personal data when you visit our website (risecore.in) or purchase our physical products.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">2. Data We Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Contact & Shipping Data:</strong> Full name, delivery street address, city, state, PIN code, email address, and phone number required for order fulfillment and courier tracking.</li>
              <li><strong>Transaction Data:</strong> Razorpay transaction IDs, payment mode (COD or Online), and order amounts. <em>Note: RiseCore never stores credit/debit card numbers or CVVs on our servers. All online payments are handled directly by PCI-DSS certified gateway Razorpay.</em></li>
              <li><strong>Inquiry & Communications Data:</strong> Questions submitted through our contact and fitment consultation forms.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">3. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To pack, ship, and deliver your purchased hardware across India.</li>
              <li>To send SMS and email shipping tracking links and order invoices.</li>
              <li>To provide customer support and process 7-day fitment replacements.</li>
              <li>To send opt-in newsletter updates (which you can unsubscribe from at any time).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">4. Third-Party Sharing</h2>
            <p>
              We only share necessary customer data with trusted fulfillment partners (such as Bluedart, Delhivery, or IndiaPost for delivery) and payment gateways (Razorpay). We never sell, rent, or trade your personal information to third-party advertising brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">5. Your Rights & Data Protection Grievances</h2>
            <p>
              Under Indian data protection regulations, you have the right to review, update, or request the deletion of your personal data stored in our databases. To exercise these rights, please email <strong>privacy@risecore.in</strong>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

