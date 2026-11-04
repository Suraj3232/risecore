import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, ShieldCheck } from 'lucide-react';
import { apiService } from '../services/api';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    orderNumber: '',
    subject: 'Fitment & Compatibility Inquiry',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      setErrorMsg('Please complete all required fields.');
      return;
    }

    try {
      setStatus('loading');
      await apiService.submitContact(form);
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        orderNumber: '',
        subject: 'Fitment & Compatibility Inquiry',
        message: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err.message || 'Unable to submit your message. Please write to support@risecore.in directly.');
    }
  };

  return (
    <main className="py-14 sm:py-20 bg-background min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            COMMUTER CARE
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark font-sans tracking-tight">
            We’re here to help.
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3">
            Questions regarding bus compatibility, order tracking, bulk travel gifting, or replacement requests? Contact our team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-6">
              <h3 className="text-lg font-bold text-dark font-sans">
                Direct Channels
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-dark text-white flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-dark font-semibold">Support Email</strong>
                    <span className="text-muted">support@risecore.in</span>
                    <span className="text-[11px] text-zinc-400 block font-mono">Response within 24 business hours</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-dark text-white flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-dark font-semibold">Commuter Helpline</strong>
                    <span className="text-muted">+91 80 4920 1822</span>
                    <span className="text-[11px] text-zinc-400 block font-mono">Mon–Sat, 10:00 AM – 6:30 PM IST</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-dark text-white flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <strong className="block text-dark font-semibold">Registered Office</strong>
                    <span className="text-muted leading-relaxed block">
                      RiseCore Hardware Labs, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-surface-elevated border border-border text-xs text-muted flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>
                  All products ship with our 7-Day Fitment Verification Guarantee. If your bus operator vents don't fit, returns are hassle-free.
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-surface rounded-3xl p-6 sm:p-10 border border-border shadow-premium">
            <h3 className="text-xl font-bold text-dark font-sans mb-6">
              Send a Message
            </h3>

            {status === 'success' ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-dark font-sans">
                  Message Sent Successfully
                </h4>
                <p className="text-xs sm:text-sm text-muted max-w-md mx-auto">
                  Thank you for reaching out. Our support specialist will review your inquiry and email you within 24 business hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="bg-dark text-white text-xs font-semibold px-6 py-2.5 rounded-full"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-muted block mb-1">YOUR NAME *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Vikram Singhania"
                      required
                      className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-muted block mb-1">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. vikram@example.com"
                      required
                      className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-muted block mb-1">PHONE NUMBER (OPTIONAL)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91..."
                      className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-muted block mb-1">ORDER NUMBER (IF APPLICABLE)</label>
                    <input
                      type="text"
                      name="orderNumber"
                      value={form.orderNumber}
                      onChange={handleChange}
                      placeholder="e.g. RC-94821"
                      className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-muted block mb-1">SUBJECT *</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  >
                    <option value="Fitment & Compatibility Inquiry">Fitment & Bus Compatibility Question</option>
                    <option value="Order Tracking & Delivery">Order Tracking & Delivery Status</option>
                    <option value="Exchange or 7-Day Return">Exchange or 7-Day Fitment Return</option>
                    <option value="Corporate / Bulk Travel Gifting">Corporate / Bulk Gifting</option>
                    <option value="Other">Other Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono text-muted block mb-1">MESSAGE *</label>
                  <textarea
                    rows={4}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your bus operator model, journey route, or inquiry..."
                    required
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs text-rose-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-dark text-white py-3.5 px-6 rounded-xl font-semibold text-sm hover:bg-black transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-accent" />
                  <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

