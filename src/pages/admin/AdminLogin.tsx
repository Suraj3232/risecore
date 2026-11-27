import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated, isAdmin, authLoading, signIn, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && isAdmin) {
      navigate('/admin');
    }
  }, [authLoading, isAdmin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signIn(email, password, { allowLegacyFallback: true });
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Invalid credentials');
      return;
    }

    if (result.role === 'admin') {
      navigate('/admin');
    } else {
      setError('Access Denied: Your account does not have administrator privileges.');
    }
  };

  if (authLoading) {
    return (
      <main className="py-24 bg-background min-h-[75vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-dark border-t-accent rounded-full animate-spin" />
      </main>
    );
  }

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
            Authorized administrator access only
          </p>
        </div>

        {isAuthenticated && !isAdmin && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-3">
            <p>
              Currently signed in as <strong className="font-mono">{user?.email}</strong> ({user?.role}). Administrator privileges are required to access this console.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => signOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark text-white font-mono text-[11px]"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
              <Link
                to="/"
                className="px-3 py-1.5 rounded-lg border border-amber-300 text-amber-900 font-mono text-[11px] hover:bg-amber-100"
              >
                Return to Store
              </Link>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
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
                placeholder="admin@risecore.in"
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
                placeholder="Enter administrator password"
                required
                className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
              />
            </div>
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

        <div className="mt-6 pt-5 border-t border-border text-center text-xs text-muted">
          Looking for a customer account?{' '}
          <Link to="/login" className="text-dark font-semibold hover:underline">
            Sign in or Register
          </Link>
        </div>
      </div>
    </main>
  );
};
