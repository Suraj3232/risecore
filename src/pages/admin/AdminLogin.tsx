import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('admin@risecore.in');
  const [password, setPassword] = useState('RiseCore@2026');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error || 'Invalid credentials');
    }
  };

  return (
    <main className="py-20 bg-background min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-surface rounded-3xl p-8 border border-border shadow-premium">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-dark text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-accent" />
          </div>
          <h1 className="text-2xl font-extrabold text-dark font-sans tracking-tight">
            RiseCore Admin Console
          </h1>
          <p className="text-xs text-muted font-mono mt-1">
            Authorized personnel and fulfillment management
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-muted block mb-1">ADMIN EMAIL</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-mono text-muted block mb-1">PASSWORD</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
              />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-surface-elevated border border-border text-[11px] text-muted font-mono">
            Demo Credentials Pre-filled:
            <br />
            <strong className="text-dark">admin@risecore.in</strong> / <strong className="text-dark">RiseCore@2026</strong>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-dark text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-black transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Console'}</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </button>
        </form>
      </div>
    </main>
  );
};

