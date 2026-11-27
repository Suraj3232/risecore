import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, Banknote, AlertCircle, ArrowLeft, User, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CustomerDetails, PaymentMethod } from '../types';
import { apiService } from '../services/api';
import { supabase } from '../lib/supabase';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
  'West Bengal', 'Delhi', 'Chandigarh', 'Jammu & Kashmir', 'Ladakh'
];

declare global {
  interface Window {
    Razorpay: any;
  }
}

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const { user, isAuthenticated, authLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: 'Karnataka',
    pinCode: '',
    notes: '',
  });

  useEffect(() => {
    if (user?.email) {
      setCustomer((prev) => (prev.email ? prev : { ...prev, email: user.email }));
    }
  }, [user?.email]);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // If cart is empty, redirect
  if (items.length === 0) {
    return (
      <main className="py-20 bg-background min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted text-sm mb-4">Your cart is empty. Add products to checkout.</p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-dark text-white px-6 py-2.5 rounded-full text-xs font-semibold"
          >
            Go to Shop
          </button>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="py-24 bg-background min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-dark border-t-accent rounded-full animate-spin" />
      </main>
    );
  }

  // Prompt unauthenticated visitors to sign in or register before checkout
  if (!isAuthenticated) {
    return (
      <main className="py-16 bg-background min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-surface rounded-3xl p-8 border border-border shadow-premium space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-dark text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
              <User className="w-6 h-6 text-accent" />
            </div>
            <h1 className="text-2xl font-extrabold text-dark font-sans tracking-tight">
              Sign In to Complete Checkout
            </h1>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Log in or create a free RiseCore customer account so your order and tracking updates are securely linked to your profile. Your cart items are saved.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-surface-elevated border border-border space-y-2 text-xs">
            <div className="flex justify-between text-muted">
              <span>Cart Total ({items.reduce((s, i) => s + i.quantity, 0)} unit{items.reduce((s, i) => s + i.quantity, 0) === 1 ? '' : 's'})</span>
              <strong className="font-mono text-dark">₹{subtotal}</strong>
            </div>
            <div className="flex justify-between text-muted">
              <span>Shipping</span>
              <span className="font-mono text-emerald-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Packaging & Handling</span>
              <span className="font-mono text-dark">INCLUDED</span>
            </div>
            <div className="flex justify-between font-bold text-dark pt-2 border-t border-border text-sm">
              <span>Total Payable</span>
              <span className="font-mono">₹{total}</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              to="/login?redirect=/checkout"
              className="w-full flex items-center justify-center gap-2 bg-dark text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-black transition-colors shadow-sm"
            >
              <span>Login to Checkout</span>
              <ArrowRight className="w-4 h-4 text-accent" />
            </Link>

            <Link
              to="/register?redirect=/checkout"
              className="w-full flex items-center justify-center gap-2 bg-surface border-2 border-dark text-dark py-3 rounded-xl font-semibold text-sm hover:bg-black/5 transition-colors"
            >
              <span>Create Customer Account</span>
            </Link>
          </div>

          <div className="text-center pt-1">
            <Link to="/cart" className="text-xs font-mono text-muted hover:text-dark underline">
              &larr; Return to Cart
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    if (!customer.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return false;
    }
    if (!customer.email.trim() || !customer.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return false;
    }
    if (!customer.phone.trim() || customer.phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit Indian phone number.');
      return false;
    }
    if (!customer.address.trim()) {
      setErrorMsg('Please enter your delivery street address.');
      return false;
    }
    if (!customer.city.trim()) {
      setErrorMsg('Please enter your city.');
      return false;
    }
    if (!customer.pinCode.trim() || customer.pinCode.replace(/\D/g, '').length !== 6) {
      setErrorMsg('Please enter a valid 6-digit Indian PIN code.');
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      // Ensure we send a fresh valid Supabase access token
      let accessToken = user?.token;
      if (supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.access_token) {
          accessToken = data.session.access_token;
        }
      }

      // 1. Create Order Record in Backend
      const orderPayload = {
        customer,
        items: items.map((i) => ({
          productId: i.product.id,
          productName: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          imageUrl: i.product.images[0]?.url || '',
        })),
        subtotal,
        shipping,
        discount: 0,
        total,
        paymentMethod,
      };

      const createdOrder = await apiService.createOrder(orderPayload, accessToken);

      // 2. Handle Payment Flow
      if (paymentMethod === 'cod') {
        // Cash on delivery: order confirmed immediately
        clearCart();
        navigate(`/order-confirmation/${createdOrder.id}`);
        return;
      }

      // Online Payment via Razorpay (amount verified by backend order record)
      const rzpOrder = await apiService.createRazorpayOrder(
        createdOrder.total,
        createdOrder.id,
        createdOrder.id,
        accessToken
      );

      // Check if Razorpay JS SDK is loaded and we are in test mode or live mode
      if (window.Razorpay && !rzpOrder.isTestMode) {
        // Real Razorpay popup
        const options = {
          key: rzpOrder.keyId,
          amount: rzpOrder.amount,
          currency: rzpOrder.currency,
          name: 'RiseCore Hardware',
          description: `Order ${createdOrder.orderNumber}`,
          image: '/favicon.svg',
          order_id: rzpOrder.id,
          prefill: {
            name: customer.fullName,
            email: customer.email,
            contact: customer.phone,
          },
          theme: {
            color: '#111111',
          },
          handler: async (response: any) => {
            try {
              // Cryptographic server-side verification
              await apiService.verifyRazorpayPayment(
                {
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  orderId: createdOrder.id,
                },
                accessToken
              );

              clearCart();
              navigate(`/order-confirmation/${createdOrder.id}`);
            } catch (err: any) {
              setErrorMsg(err.message || 'Payment signature verification failed.');
              setIsSubmitting(false);
            }
          },
          modal: {
            ondismiss: () => {
              setIsSubmitting(false);
              setErrorMsg('Payment was cancelled. You can retry or choose Cash on Delivery.');
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // SAFE TEST MODE CHECKOUT:
        // When running in local development or without production Razorpay keys,
        // simulate a secure test signature verification so the flow is 100% testable.
        setTimeout(async () => {
          try {
            await apiService.verifyRazorpayPayment(
              {
                razorpay_order_id: rzpOrder.id,
                razorpay_payment_id: `pay_test_${Date.now()}`,
                razorpay_signature: 'test_mode_simulated_sha256_signature',
                orderId: createdOrder.id,
              },
              accessToken
            );

            clearCart();
            navigate(`/order-confirmation/${createdOrder.id}`);
          } catch (err: any) {
            setErrorMsg(err.message || 'Payment failed.');
            setIsSubmitting(false);
          }
        }, 1200);
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'An error occurred while creating your order.');
      setIsSubmitting(false);
    }
  };

  return (
    <main className="py-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-border mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-dark"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Cart</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono text-muted">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>256-Bit SSL Encrypted Checkout</span>
          </div>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: Customer & Address Information (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Contact Details */}
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-lg font-bold text-dark font-sans flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark text-white text-xs flex items-center justify-center font-mono">
                    1
                  </span>
                  <span>Contact Information</span>
                </h2>
                <span className="text-xs font-mono text-muted">Required</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-muted block mb-1">FULL NAME *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={customer.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Rahul Sharma"
                    required
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-muted block mb-1">PHONE NUMBER (+91) *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    required
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-muted block mb-1">EMAIL ADDRESS *</label>
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleInputChange}
                  placeholder="For tracking updates & invoice"
                  required
                  className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                />
              </div>
            </div>

            {/* Step 2: Shipping Address */}
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-lg font-bold text-dark font-sans flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark text-white text-xs flex items-center justify-center font-mono">
                    2
                  </span>
                  <span>Shipping Address (India)</span>
                </h2>
                <span className="text-xs font-mono text-emerald-700 font-semibold">
                  {shipping === 0 ? 'Free Express Delivery across India' : 'Standard Express Shipping'}
                </span>
              </div>

              <div>
                <label className="text-xs font-mono text-muted block mb-1">STREET ADDRESS / HOUSE NO. *</label>
                <input
                  type="text"
                  name="address"
                  value={customer.address}
                  onChange={handleInputChange}
                  placeholder="Flat / House No, Apartment or Society, Street"
                  required
                  className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-mono text-muted block mb-1">CITY *</label>
                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleInputChange}
                    placeholder="e.g. Pune"
                    required
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-muted block mb-1">STATE *</label>
                  <select
                    name="state"
                    value={customer.state}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono text-muted block mb-1">PIN CODE *</label>
                  <input
                    type="text"
                    name="pinCode"
                    maxLength={6}
                    value={customer.pinCode}
                    onChange={handleInputChange}
                    placeholder="6 digits"
                    required
                    className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono text-muted block mb-1">LANDMARK / DELIVERY NOTES (OPTIONAL)</label>
                <input
                  type="text"
                  name="notes"
                  value={customer.notes}
                  onChange={handleInputChange}
                  placeholder="e.g. Near Metro Pillar 140"
                  className="w-full px-4 py-3 bg-surface-elevated rounded-xl border border-border text-sm text-dark focus:outline-none focus:border-dark"
                />
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-subtle space-y-5">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <h2 className="text-lg font-bold text-dark font-sans flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark text-white text-xs flex items-center justify-center font-mono">
                    3
                  </span>
                  <span>Payment Method</span>
                </h2>
                <span className="text-xs font-mono text-muted">Secure Gateway</span>
              </div>

              <div className="space-y-3">
                {/* Razorpay Online */}
                <div
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    paymentMethod === 'razorpay'
                      ? 'border-dark bg-surface-elevated shadow-sm'
                      : 'border-border hover:border-dark/30'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <strong className="text-sm font-semibold text-dark">
                          Online Payment (UPI, Cards, Net Banking)
                        </strong>
                        <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          INSTANT
                        </span>
                      </div>
                      <span className="text-xs text-muted block mt-0.5">
                        Google Pay, PhonePe, Paytm, Cards via Razorpay
                      </span>
                    </div>
                  </div>
                  <input
                    type="radio"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="accent-dark w-4 h-4"
                  />
                </div>

                {/* Cash on Delivery */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                    paymentMethod === 'cod'
                      ? 'border-dark bg-surface-elevated shadow-sm'
                      : 'border-border hover:border-dark/30'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center">
                      <Banknote className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <strong className="text-sm font-semibold text-dark">
                        Cash on Delivery (COD)
                      </strong>
                      <span className="text-xs text-muted block mt-0.5">
                        Pay with cash or UPI QR upon courier arrival
                      </span>
                    </div>
                  </div>
                  <input
                    type="radio"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-dark w-4 h-4"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary & Pay Action (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-premium space-y-6 sticky top-24">
              <h3 className="text-lg font-bold text-dark font-sans border-b border-border pb-4">
                Order Review ({items.length} {items.length === 1 ? 'item' : 'items'})
              </h3>

              {/* Items Mini List */}
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-dark rounded-lg p-1 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={item.product.images[0]?.url}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <strong className="text-dark font-medium line-clamp-1 block">
                          {item.product.name}
                        </strong>
                        <span className="text-muted font-mono">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-dark whitespace-nowrap">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculation Breakdown */}
              <div className="border-t border-border pt-4 space-y-2.5 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-mono text-dark">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Shipping across India</span>
                  <span className="font-mono text-emerald-600 font-semibold">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Packaging</span>
                  <span className="font-mono text-dark font-medium">INCLUDED</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Handling</span>
                  <span className="font-mono text-dark font-medium">INCLUDED</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>GST (18% inclusive)</span>
                  <span className="font-mono text-dark">₹{Math.round((subtotal * 18) / 118)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-dark pt-3 border-t border-border">
                  <span>Total Amount</span>
                  <span className="font-mono">₹{total}</span>
                </div>
              </div>

              {/* Error Message Box */}
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-dark text-white py-4 px-6 rounded-2xl font-bold text-sm hover:bg-black transition-all shadow-premium disabled:opacity-50 group"
              >
                {isSubmitting ? (
                  <span>Processing Securely...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-accent" />
                    <span>
                      {paymentMethod === 'cod'
                        ? `Place Order (COD) — ₹${total}`
                        : `Pay Now with Razorpay — ₹${total}`}
                    </span>
                  </>
                )}
              </button>

              <div className="space-y-1.5 pt-2 text-[11px] text-muted text-center font-mono">
                <p>7-Day Fitment Verification Guarantee</p>
                <p>Dispatched via Bluedart / Delhivery / IndiaPost</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};

