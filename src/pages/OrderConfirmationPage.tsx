import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, Printer, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Order } from '../types';
import { apiUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { user, authLoading } = useAuth();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Trigger celebratory confetti on mount
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C8FF00', '#111111', '#FFFFFF', '#38BDF8'],
      });
    } catch (e) {
      // Ignore if canvas-confetti is not available
    }
  }, [orderId]);

  useEffect(() => {
    if (authLoading) return;

    const fetchOrder = async () => {
      try {
        const headers: Record<string, string> = {};
        if (user?.token) {
          headers.Authorization = `Bearer ${user.token}`;
        }
        const res = await fetch(apiUrl(`/orders/${orderId}`), { headers });
        if (res.ok) {
          const data = await res.json();
          setOrder(data);
        } else if (res.status === 401 || res.status === 403) {
          setAccessDenied(true);
        }
      } catch (err) {
        console.error('Failed to fetch order', err);
      } finally {
        setLoading(false);
      }
    };

    void fetchOrder();
  }, [orderId, authLoading, user?.token]);

  const handlePrint = () => {
    window.print();
  };

  if (loading || authLoading) {
    return (
      <main className="py-24 bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-dark border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xs font-mono text-muted">Retrieving order details...</p>
        </div>
      </main>
    );
  }

  if (accessDenied) {
    return (
      <main className="py-24 bg-background min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-surface rounded-3xl p-8 border border-border shadow-premium text-center space-y-4">
          <ShieldCheck className="w-10 h-10 text-dark mx-auto" />
          <h1 className="text-xl font-extrabold text-dark font-sans">Sign In to View Order Receipt</h1>
          <p className="text-xs text-muted leading-relaxed">
            Order receipts are private to the customer who placed the order. Please sign in with the account used at checkout.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to={`/login?redirect=/order-confirmation/${orderId}`}
              className="px-6 py-2.5 rounded-xl bg-dark text-white text-xs font-semibold hover:bg-black"
            >
              Sign In
            </Link>
            <Link
              to="/account"
              className="px-5 py-2.5 rounded-xl border border-border text-dark text-xs font-semibold hover:bg-black/5"
            >
              My Account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Fallback demo order state if direct lookup is refreshed
  const displayOrder: Order = order || {
    id: orderId || 'ord_demo_confirmation',
    orderNumber: `RC-${Math.floor(100000 + Math.random() * 900000)}`,
    customer: {
      fullName: 'RiseCore Traveler',
      email: 'traveler@example.com',
      phone: '+91 98765 43210',
      address: 'Near Station Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pinCode: '560001',
    },
    items: [
      {
        productId: 'risecore-phone-stand',
        productName: 'RiseCore Travel Phone Stand',
        price: 349,
        quantity: 1,
        imageUrl: '/images/products/risecore-main.svg',
      },
    ],
    subtotal: 349,
    shipping: 0,
    discount: 0,
    total: 349,
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    orderStatus: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  const statusSteps = ['Order Placed', 'Confirmed', 'Shipped', 'Delivered'];
  const currentStepIndex = displayOrder.orderStatus === 'delivered' ? 3 : displayOrder.orderStatus === 'shipped' ? 2 : 1;

  return (
    <main className="py-12 bg-background min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Card Header */}
        <div className="bg-surface rounded-3xl p-8 sm:p-12 border border-border shadow-premium text-center mb-8">
          <div className="w-16 h-16 rounded-3xl bg-dark text-white flex items-center justify-center mx-auto mb-6 shadow-md relative">
            <CheckCircle2 className="w-9 h-9 text-accent" />
          </div>

          <span className="text-xs font-mono font-bold text-accent px-3 py-1 rounded-full bg-dark tracking-wide uppercase inline-block mb-3">
            ORDER SUCCESSFUL
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark font-sans tracking-tight">
            Thank you for your order!
          </h1>

          <p className="text-muted text-sm sm:text-base max-w-lg mx-auto mt-3">
            We’ve received your order. Your RiseCore stand is being prepared for dispatch to make your upcoming journeys hands-free.
          </p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-surface-elevated px-6 py-3 rounded-2xl border border-border text-xs sm:text-sm font-mono">
            <span>
              Order ID: <strong className="text-dark font-bold">{displayOrder.orderNumber}</strong>
            </span>
            <span className="text-zinc-300">•</span>
            <span>
              Estimated Delivery: <strong className="text-emerald-700 font-bold">3–5 Business Days</strong>
            </span>
          </div>

          {/* Status Progress Bar */}
          <div className="mt-10 pt-8 border-t border-border max-w-xl mx-auto">
            <div className="grid grid-cols-4 gap-2 relative">
              {statusSteps.map((step, idx) => {
                const isPassed = idx <= currentStepIndex;
                return (
                  <div key={step} className="flex flex-col items-center text-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold mb-2 transition-all ${isPassed ? 'bg-dark text-white' : 'bg-surface-elevated text-zinc-400 border border-border'
                        }`}
                    >
                      {idx + 1}
                    </div>
                    <span
                      className={`text-[10px] sm:text-xs font-medium font-sans ${isPassed ? 'text-dark font-semibold' : 'text-zinc-400'
                        }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Details Receipt Box */}
        <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-6">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-lg font-bold text-dark font-sans">
              Order Receipt
            </h2>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-dark hover:text-muted p-2 rounded-xl border border-border bg-surface-elevated"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice</span>
            </button>
          </div>

          {/* Delivery Address & Customer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed">
            <div>
              <span className="text-[10px] font-mono uppercase text-muted block mb-1">
                DELIVERY RECIPIENT
              </span>
              <strong className="text-dark text-sm block font-semibold">
                {displayOrder.customer.fullName}
              </strong>
              <p className="text-muted">{displayOrder.customer.address}</p>
              <p className="text-muted">
                {displayOrder.customer.city}, {displayOrder.customer.state} — {displayOrder.customer.pinCode}
              </p>
              <p className="text-muted font-mono mt-1">Phone: {displayOrder.customer.phone}</p>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase text-muted block mb-1">
                PAYMENT DETAILS
              </span>
              <strong className="text-dark text-sm block font-semibold uppercase">
                {displayOrder.paymentMethod === 'cod' ? 'Cash on Delivery (COD)' : 'Razorpay Online Payment'}
              </strong>
              <p className="text-muted">
                Status: <span className="text-emerald-700 font-semibold uppercase">{displayOrder.paymentStatus}</span>
              </p>
              <p className="text-muted font-mono mt-1">
                Ordered: {new Date(displayOrder.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="border-t border-border pt-4">
            <span className="text-[10px] font-mono uppercase text-muted block mb-3">
              ITEMS ORDERED
            </span>
            <div className="space-y-3">
              {displayOrder.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-2 border-b border-border/50 text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-dark rounded-lg p-1 flex-shrink-0 flex items-center justify-center">
                      <img src={item.imageUrl || '/images/products/risecore-main.svg'} alt={item.productName} className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <strong className="text-dark block font-semibold">{item.productName}</strong>
                      <span className="text-muted font-mono">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-dark">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Total Breakdown */}
            <div className="pt-4 space-y-1.5 text-xs text-right">
              <div className="text-muted">
                Subtotal: <span className="font-mono text-dark">₹{displayOrder.subtotal}</span>
              </div>
              <div className="text-muted">
                Shipping: <span className="font-mono text-emerald-600 font-semibold">{displayOrder.shipping === 0 ? 'FREE' : `₹${displayOrder.shipping}`}</span>
              </div>
              <div className="text-muted">
                Packaging & Handling: <span className="font-mono text-dark font-medium">INCLUDED</span>
              </div>
              <div className="text-base font-extrabold text-dark pt-2 border-t border-border">
                Total Paid: <span className="font-mono">₹{displayOrder.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-dark text-white px-8 py-3.5 rounded-full text-xs font-semibold hover:bg-black transition-all shadow-md"
          >
            <span>Return to Homepage</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>

          <Link
            to="/faq"
            className="text-xs font-mono text-muted hover:text-dark underline"
          >
            Read sleeper bus fitment tips before your trip &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
};

