import React, { useEffect } from 'react';

export const TermsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-14 sm:py-20 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            TERMS OF SERVICE
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark font-sans tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs font-mono text-muted mt-2">
            Last Updated: November 2026 • Governing Laws of India
          </p>
        </div>

        <div className="bg-surface rounded-3xl p-6 sm:p-10 border border-border shadow-subtle space-y-6 text-xs sm:text-sm text-muted leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">1. Acceptance of Terms</h2>
            <p>
              By accessing the website at risecore.in or purchasing products manufactured by RiseCore Hardware Pvt. Ltd., you agree to be bound by these Terms and Conditions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">2. Product Mounting & Compatibility Notice</h2>
            <p>
              RiseCore is designed as an aftermarket accessory to attach near compatible air conditioning louvers or interior mounting surfaces found in commercial sleeper coaches. <strong>Compatibility is subject to individual bus builder design.</strong> RiseCore does not warrant universal attachment across all bus models. The user is responsible for ensuring the clamp is firmly seated before placing their device.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">3. Pricing & Taxes</h2>
            <p>
              All prices displayed on the website are listed in Indian Rupees (INR ₹) and are inclusive of Goods and Services Tax (GST) unless explicitly noted. We reserve the right to revise catalog pricing without prior notice, though orders placed prior to price adjustments will be honored at the checkout price.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">4. Limited Warranty</h2>
            <p>
              RiseCore hardware products include a 6-month limited warranty against manufacturing defects in materials and structural integrity. This warranty does not cover damage resulting from improper force, drops, unauthorized modification, or general cosmetic wear.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-dark font-sans">5. Jurisdiction</h2>
            <p>
              Any disputes arising from transactions or usage shall be subject to the exclusive jurisdiction of the courts located in Bengaluru, Karnataka, India.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

