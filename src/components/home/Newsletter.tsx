import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Mail, Sparkles } from 'lucide-react';
import { apiService } from '../../services/api';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    try {
      setStatus('loading');
      await apiService.subscribeNewsletter(email, 'homepage_newsletter');
      setStatus('success');
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Unable to subscribe right now.');
    }
  };

  return (
    <section className="py-20 sm:py-24 bg-dark text-white relative overflow-hidden border-b border-dark-muted">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-accent mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>JOIN THE COMMUTER CLUB</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
          Travel smarter with RiseCore.
        </h2>

        <p className="text-sm sm:text-base text-zinc-400 mt-4 max-w-xl mx-auto leading-relaxed">
          Get exclusive travel tech tips, route guides for Indian sleeper buses, and priority access to upcoming accessory drops.
        </p>

        {status === 'success' ? (
          <div className="mt-8 p-4 max-w-md mx-auto bg-emerald-950/60 border border-emerald-500/40 rounded-2xl flex items-center justify-center gap-2.5 text-emerald-300 text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>You're subscribed! Welcome to RiseCore Travel Club.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 bg-white/5 rounded-xl border border-white/10 text-white placeholder:text-zinc-500 text-sm focus:outline-none focus:border-accent"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 bg-accent text-dark font-semibold px-6 py-3 rounded-xl text-sm hover:bg-accent-hover transition-colors shadow-sm disabled:opacity-50"
              >
                <span>{status === 'loading' ? 'Joining...' : 'Subscribe'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {status === 'error' && (
              <p className="text-xs text-rose-400 mt-2 text-center">{errorMessage}</p>
            )}

            <p className="text-[11px] text-zinc-500 font-mono mt-3">
              Zero spam. Unsubscribe anytime with 1 click.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

