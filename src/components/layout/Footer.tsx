import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Mail, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white border-t border-dark-muted pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-surface text-dark flex items-center justify-center font-mono font-bold text-base shadow-sm relative overflow-hidden">
                RC
                <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white font-sans">
                RiseCore
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
              Precision-engineered travel hardware designed in India. Making overnight sleeper bus journeys hands-free, ergonomic, and truly comfortable.
            </p>

            <div className="pt-2 text-xs font-mono text-zinc-400 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>Engineered in Bengaluru & Mumbai, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>support@risecore.in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
              Product
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400 font-sans">
              <li>
                <Link to="/product/risecore-travel-stand" className="hover:text-white transition-colors">
                  RiseCore Phone Stand (₹349)
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Travel Accessories Catalog
                </Link>
              </li>
              <li>
                <a href="#product-features" className="hover:text-white transition-colors">
                  Engineering & Specs
                </a>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Your Cart & Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
              Support & Fitment
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400 font-sans">
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Bus Vent Compatibility Guide
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-white transition-colors">
                  Shipping & 7-Day Returns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Commuter Care
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-accent font-mono text-[11px] transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-300">
              Company & Legal
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400 font-sans">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About RiseCore
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy (DPDPA)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-accent transition-colors"
                aria-label="RiseCore on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-accent transition-colors"
                aria-label="RiseCore on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-zinc-500 font-mono gap-4">
          <p>
            &copy; {new Date().getFullYear()} RiseCore Hardware Pvt. Ltd. All rights reserved. Made for Indian travelers.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-zinc-400">
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              100% Encrypted Payments via Razorpay
            </span>
            <span>Currency: INR (₹)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

