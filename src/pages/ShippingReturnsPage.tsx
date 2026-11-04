import React, { useEffect } from 'react';
import { Truck, RefreshCw, ShieldCheck, MapPin, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ShippingReturnsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="py-14 sm:py-20 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            POLICIES & COMMITMENTS
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark font-sans tracking-tight">
            Shipping & 7-Day Fitment Returns
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3">
            Honest fulfillment timelines and customer-friendly return guidelines across India.
          </p>
        </div>

        <div className="space-y-10">
          {/* Section 1: Shipping */}
          <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center">
                <Truck className="w-5 h-5 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-dark font-sans">
                Shipping Policy Across India
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-muted leading-relaxed space-y-3 pt-2">
              <p>
                <strong>Express Shipping & Free Delivery:</strong> We offer complimentary express delivery across all serviceable Indian PIN codes on orders of ₹499 or more (3 or more RiseCore stands). For individual unit orders below ₹499, a standard delivery fee of ₹49 applies (configurable in store settings).
              </p>
              <p>
                <strong>Dispatch Timeline:</strong> Orders placed before 2:00 PM IST on working days are packed and dispatched within 24 hours from our fulfillment centers in Bhiwandi (Maharashtra) and Hosur (Tamil Nadu).
              </p>
              <p>
                <strong>Estimated Delivery Windows:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-1 font-mono text-xs text-dark">
                <li>Tier-1 Metros (Bengaluru, Mumbai, Delhi-NCR, Pune, Hyderabad, Chennai): 2 to 3 Business Days</li>
                <li>Tier-2 & Tier-3 Cities: 3 to 5 Business Days</li>
                <li>Northeast & Remote Island Regions: 5 to 7 Business Days</li>
              </ul>
              <p>
                <strong>Courier Partners:</strong> Deliveries are handled via reputable express partners including Bluedart, Delhivery, Shadowfax, and IndiaPost Speed Post. Tracking links are sent via SMS and Email as soon as your package leaves our dock.
              </p>
            </div>
          </div>

          {/* Section 2: Returns & Fitment Guarantee */}
          <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-accent" />
              </div>
              <h2 className="text-xl font-bold text-dark font-sans">
                7-Day Fitment Verification Guarantee
              </h2>
            </div>

            <div className="text-xs sm:text-sm text-muted leading-relaxed space-y-3 pt-2">
              <div className="p-4 rounded-2xl bg-accent/10 border border-accent/30 text-dark flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-dark flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Our Transparent Philosophy:</strong> Because sleeper coach vent configurations can vary depending on coachbuilder specifications, we encourage you to test RiseCore on your next overnight trip. If it does not mount cleanly to your route bus's vent style, we provide a 7-day hassle-free return or replacement.
                </span>
              </div>

              <h3 className="font-bold text-dark pt-2">Eligibility for Return:</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Initiated within 7 days of delivery date.</li>
                <li>Item must include all original accessories, packaging, and the drawstring pouch.</li>
                <li>Free from intentional physical damage or crack breakage outside normal fitment testing.</li>
              </ul>

              <h3 className="font-bold text-dark pt-2">How to Request a Return:</h3>
              <p>
                Simply navigate to our <Link to="/contact" className="underline font-semibold text-dark">Contact Page</Link> or email <strong>support@risecore.in</strong> with your Order ID and photos of your bus vent aperture. Our team will arrange a reverse pickup or provide return label details within 24 hours. Refunds are credited to your original payment method (or UPI/Bank for COD) within 3–5 working days upon warehouse receipt.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

