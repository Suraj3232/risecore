import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartPage: React.FC = () => {
  const {
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
  } = useCart();

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (items.length === 0) {
    return (
      <main className="py-20 bg-background min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md w-full mx-auto px-4 text-center">
          <div className="w-20 h-20 rounded-3xl bg-surface border border-border flex items-center justify-center mx-auto mb-6 shadow-subtle">
            <ShoppingBag className="w-10 h-10 text-muted opacity-50" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-dark font-sans">
            Your Cart is Empty
          </h1>
          <p className="text-sm text-muted mt-2 mb-8 leading-relaxed">
            You haven't added the RiseCore Travel Phone Stand to your cart yet. Ready to experience hands-free sleeper bus comfort?
          </p>
          <Link
            to="/product/risecore-travel-stand"
            className="inline-flex items-center gap-2 bg-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-black transition-all shadow-premium"
          >
            <span>Shop RiseCore — ₹349</span>
            <ArrowRight className="w-4 h-4 text-accent" />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark font-sans tracking-tight">
            Shopping Cart
          </h1>
          <p className="text-xs sm:text-sm text-muted font-mono mt-1">
            Review your order before proceeding to checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Items List (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="bg-surface rounded-2xl p-4 sm:p-6 border border-border shadow-subtle flex flex-col sm:flex-row items-center gap-6"
              >
                <div className="w-24 h-24 bg-dark rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                  <img
                    src={item.product.images[0]?.url}
                    alt={item.product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 space-y-1 text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase text-muted">
                    {item.product.category}
                  </span>
                  <h3 className="text-base font-bold text-dark font-sans">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-muted font-mono">
                    ₹{item.product.price} each
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center border border-border rounded-xl bg-surface-elevated">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-2 text-muted hover:text-dark font-mono text-xs"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-mono font-bold text-dark">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-2 text-muted hover:text-dark font-mono text-xs"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal for line item */}
                <div className="text-right">
                  <span className="text-base font-bold font-mono text-dark block">
                    ₹{item.product.price * item.quantity}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-xs text-rose-500 hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-4">
              <Link
                to="/shop"
                className="text-xs font-medium text-dark hover:underline flex items-center gap-1"
              >
                &larr; Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary (4 cols) */}
          <div className="lg:col-span-4 bg-surface rounded-3xl p-6 sm:p-8 border border-border shadow-premium space-y-6">
            <h2 className="text-lg font-bold text-dark font-sans border-b border-border pb-4">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="font-mono text-dark font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Shipping (India)</span>
                <span className="font-mono text-dark font-medium">
                  {shipping === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE</span>
                  ) : (
                    `₹${shipping}`
                  )}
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
                <span>Estimated Tax (GST 18%)</span>
                <span className="font-mono text-dark font-medium">Included</span>
              </div>
              <div className="flex justify-between text-lg font-extrabold text-dark pt-3 border-t border-border">
                <span>Total</span>
                <span className="font-mono">₹{total}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-2 bg-dark text-white py-4 rounded-2xl font-semibold text-sm hover:bg-black transition-all shadow-md group"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="space-y-2 pt-2 border-t border-border text-xs text-muted">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-emerald-600" />
                <span>Free Express Delivery across India</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Razorpay UPI & Cash on Delivery Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

