import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams, Link } from 'react-router-dom';
import {
  User,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  LogOut,
  RefreshCw,
  Package,
  MapPin,
  Clock,
  Truck,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { Order } from '../types';

const STATUS_BADGE_CLASSES: Record<Order['orderStatus'], string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  confirmed: 'bg-sky-50 text-sky-800 border-sky-200',
  processing: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  shipped: 'bg-violet-50 text-violet-800 border-violet-200',
  delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, profile, isAuthenticated, isAdmin, authLoading, signIn, signUp, signOut, refreshProfile } =
    useAuth();

  const redirectTo = searchParams.get('redirect') || '';
  const initialMode = location.pathname === '/register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Customer Order History
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setMode(location.pathname === '/register' ? 'register' : 'login');
    setError(null);
    setNotice(null);
  }, [location.pathname]);

  const loadMyOrders = async (token: string) => {
    setOrdersLoading(true);
    setOrdersError(null);
    try {
      const myOrders = await apiService.getMyOrders(token);
      setOrders(myOrders);
    } catch (err: any) {
      setOrdersError(err.message || 'Unable to load order history.');
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user?.token) {
      void loadMyOrders(user.token);
    } else {
      setOrders([]);
    }
  }, [isAuthenticated, user?.token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (mode === 'register') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setLoading(true);
    const result = mode === 'login' ? await signIn(email, password) : await signUp(email, password);
    setLoading(false);

    if (!result.success) {
      setError(result.error || 'Authentication failed.');
      return;
    }

    if (result.requiresEmailConfirmation) {
      setNotice('Account created! Please check your email inbox to confirm your address before signing in.');
      setMode('login');
      setPassword('');
      setConfirmPassword('');
      return;
    }

    if (redirectTo && redirectTo.startsWith('/')) {
      navigate(redirectTo);
      return;
    }

    if (result.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/account');
    }
  };

  const handleRefreshRole = async () => {
    setRefreshing(true);
    const updated = await refreshProfile();
    if (user?.token) {
      await loadMyOrders(user.token);
    }
    setRefreshing(false);
    if (updated?.role === 'admin') {
      setNotice('Session refreshed — administrator privileges active.');
    }
  };

  if (authLoading) {
    return (
      <main className="py-24 bg-background min-h-[75vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-dark border-t-accent rounded-full animate-spin" />
      </main>
    );
  }

  // Signed-in My Account View (Profile Details + Order History)
  if (isAuthenticated && user) {
    return (
      <main className="py-12 sm:py-16 bg-background min-h-[80vh] px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Header & Logout */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-dark text-white flex items-center justify-center shadow-sm">
                {isAdmin ? (
                  <ShieldCheck className="w-6 h-6 text-accent" />
                ) : (
                  <User className="w-6 h-6 text-accent" />
                )}
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-dark font-sans tracking-tight">
                  My Account
                </h1>
                <p className="text-xs font-mono text-muted">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 bg-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold hover:bg-black transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Open Admin Console</span>
                </Link>
              )}
              <button
                type="button"
                onClick={handleRefreshRole}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-surface text-dark text-xs font-mono font-semibold hover:bg-black/5 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Refresh Session</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  navigate('/login');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-mono font-semibold hover:bg-rose-100 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {notice && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Profile Details */}
            <div className="lg:col-span-4 bg-surface rounded-3xl p-6 border border-border shadow-subtle space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-base font-bold text-dark font-sans">Profile Details</h2>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                    isAdmin
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-surface-elevated text-dark border border-border'
                  }`}
                >
                  {user.role}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-mono uppercase text-muted block">EMAIL ADDRESS</span>
                  <strong className="text-dark font-mono break-all">{user.email}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase text-muted block">ACCOUNT ROLE</span>
                  <strong className="text-dark capitalize">{user.role}</strong>
                </div>
                {profile?.createdAt && (
                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted block">MEMBER SINCE</span>
                    <strong className="text-dark font-mono">
                      {new Date(profile.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </strong>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-border">
                <Link
                  to="/shop"
                  className="w-full inline-flex items-center justify-center gap-2 bg-dark text-white py-3 rounded-xl text-xs font-semibold hover:bg-black transition-colors"
                >
                  <span>Shop RiseCore — ₹349</span>
                  <ArrowRight className="w-3.5 h-3.5 text-accent" />
                </Link>
              </div>
            </div>

            {/* Right Column: Customer Order History */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-dark font-sans flex items-center gap-2">
                  <Package className="w-5 h-5 text-dark" />
                  <span>Order History ({orders.length})</span>
                </h2>
              </div>

              {ordersLoading ? (
                <div className="bg-surface rounded-3xl p-10 border border-border text-center">
                  <div className="w-7 h-7 border-4 border-dark border-t-accent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-xs font-mono text-muted">Loading your orders...</p>
                </div>
              ) : ordersError ? (
                <div className="bg-surface rounded-3xl p-6 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{ordersError}</span>
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-surface rounded-3xl p-10 border border-border text-center space-y-3 shadow-subtle">
                  <Package className="w-10 h-10 text-muted opacity-40 mx-auto" />
                  <h3 className="text-base font-bold text-dark">No orders placed yet</h3>
                  <p className="text-xs text-muted max-w-sm mx-auto">
                    Ready for hands-free comfort on your next sleeper bus trip? Order the RiseCore Travel Phone Stand for ₹349 with Free Delivery.
                  </p>
                  <div className="pt-2">
                    <Link
                      to="/product/risecore-travel-stand"
                      className="inline-flex items-center gap-2 bg-dark text-white px-6 py-3 rounded-full text-xs font-semibold hover:bg-black"
                    >
                      <span>Order RiseCore — ₹349</span>
                      <ArrowRight className="w-3.5 h-3.5 text-accent" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-surface rounded-3xl p-6 border border-border shadow-subtle space-y-4"
                    >
                      {/* Order Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono font-bold text-dark text-sm">
                              Order #{ord.orderNumber}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                                STATUS_BADGE_CLASSES[ord.orderStatus]
                              }`}
                            >
                              {ord.orderStatus}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted mt-1">
                            <Clock className="w-3 h-3" />
                            <span>
                              Placed on{' '}
                              {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </span>
                            <span>•</span>
                            <span className="uppercase">{ord.paymentMethod}</span>
                            <span>({ord.paymentStatus})</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] font-mono uppercase text-muted block">
                            TOTAL PAID
                          </span>
                          <span className="text-lg font-extrabold font-mono text-dark">
                            ₹{ord.total}
                          </span>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="space-y-2.5">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-dark rounded-lg p-1 flex-shrink-0 flex items-center justify-center">
                                <img
                                  src={item.imageUrl || '/images/products/risecore-main.svg'}
                                  alt={item.productName}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div>
                                <strong className="text-dark font-semibold block">
                                  {item.productName}
                                </strong>
                                <span className="text-muted font-mono">
                                  Qty: {item.quantity} × ₹{item.price}
                                </span>
                              </div>
                            </div>
                            <span className="font-mono font-semibold text-dark">
                              ₹{item.price * item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Shipping Information & Receipt Link */}
                      <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs items-end">
                        <div className="p-3.5 rounded-2xl bg-surface-elevated border border-border space-y-1">
                          <span className="text-[10px] font-mono uppercase text-muted flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            SHIPPING INFORMATION
                          </span>
                          <strong className="text-dark block font-semibold">
                            {ord.customer.fullName}
                          </strong>
                          <p className="text-muted leading-snug">
                            {ord.customer.address}, {ord.customer.city}, {ord.customer.state} —{' '}
                            {ord.customer.pinCode}
                          </p>
                          <p className="text-muted font-mono">Phone: {ord.customer.phone}</p>
                          {ord.trackingNumber && (
                            <p className="text-emerald-700 font-mono font-semibold flex items-center gap-1 pt-1">
                              <Truck className="w-3 h-3" />
                              Tracking: {ord.trackingNumber}
                            </p>
                          )}
                        </div>

                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                          <div className="text-[11px] font-mono text-muted text-right space-y-0.5">
                            <div>
                              Shipping:{' '}
                              <span className="text-emerald-600 font-semibold">
                                {ord.shipping === 0 ? 'FREE' : `₹${ord.shipping}`}
                              </span>
                            </div>
                            <div>Packaging & Handling: INCLUDED</div>
                          </div>
                          <Link
                            to={`/order-confirmation/${ord.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-dark hover:underline font-mono"
                          >
                            <span>View Receipt</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Sign In / Register View
  return (
    <main className="py-16 bg-background min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-surface rounded-3xl p-8 border border-border shadow-premium">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-dark text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
            <User className="w-6 h-6 text-accent" />
          </div>
          <h1 className="text-2xl font-extrabold text-dark font-sans tracking-tight">
            {mode === 'login' ? 'Sign In to RiseCore' : 'Create Customer Account'}
          </h1>
          <p className="text-xs text-muted font-mono mt-1">
            {redirectTo === '/checkout'
              ? 'Sign in or register to complete your RiseCore checkout'
              : mode === 'login'
              ? 'View your order history and checkout faster'
              : 'New accounts are registered as standard customers'}
          </p>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-surface-elevated border border-border mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition-all ${
              mode === 'login' ? 'bg-dark text-white shadow-sm' : 'text-muted hover:text-dark'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2 rounded-lg text-xs font-semibold transition-all ${
              mode === 'register' ? 'bg-dark text-white shadow-sm' : 'text-muted hover:text-dark'
            }`}
          >
            Register
          </button>
        </div>

        {error && (
          <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{notice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-muted block mb-1">EMAIL ADDRESS</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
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
                placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter password'}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="text-xs font-mono text-muted block mb-1">CONFIRM PASSWORD</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-muted absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-dark text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-black transition-colors shadow-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span>
              {loading
                ? mode === 'login'
                  ? 'Signing In...'
                  : 'Creating Account...'
                : mode === 'login'
                ? 'Login'
                : 'Create Account'}
            </span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </button>
        </form>
      </div>
    </main>
  );
};
