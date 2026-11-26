import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    freeShippingThreshold,
  } = useCart();

  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeShippingProgress =
    freeShippingThreshold <= 0
      ? 100
      : Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const amountNeededForFreeShipping =
    freeShippingThreshold <= 0 ? 0 : Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dimmed backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-surface border-l border-border shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-dark" />
              <h2 className="text-lg font-bold text-dark font-sans tracking-tight">Your Cart</h2>
              <span className="text-xs font-mono font-medium bg-dark/5 text-dark px-2 py-0.5 rounded-full">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-muted hover:text-dark hover:bg-black/5 rounded-full transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-surface-elevated px-6 py-3 border-b border-border text-xs">
            {amountNeededForFreeShipping > 0 ? (
              <p className="text-muted">
                Add <span className="font-semibold text-dark">₹{amountNeededForFreeShipping}</span> more to unlock <span className="text-dark font-medium">Free Delivery</span> across India
              </p>
            ) : (
              <p className="text-emerald-700 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                Free Express Delivery across India — Included
              </p>
            )}
            <div className="w-full bg-zinc-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-accent h-full transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Items Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-surface-elevated border border-border flex items-center justify-center mb-4 text-muted">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h3 className="text-base font-semibold text-dark mb-1">Your cart is empty</h3>
                <p className="text-xs text-muted max-w-xs mb-6">
                  Ready to upgrade your sleeper bus journeys? Add the RiseCore phone stand to your cart.
                </p>
                <Link
                  to="/product/risecore-travel-stand"
                  onClick={closeCart}
                  className="inline-flex items-center gap-2 bg-dark text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-all"
                >
                  Shop RiseCore — ₹349
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3.5 bg-surface-elevated rounded-xl border border-border group"
                >
                  <div className="w-20 h-20 bg-dark rounded-lg flex items-center justify-center p-1.5 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.product.images[0]?.url || '/images/products/risecore-main.svg'}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-semibold text-dark line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-zinc-400 hover:text-rose-500 p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs font-mono font-medium text-dark mt-0.5">
                        ₹{item.product.price}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border rounded-lg bg-surface">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-black/5 text-muted hover:text-dark transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-medium text-dark">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-black/5 text-muted hover:text-dark transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-xs font-mono font-semibold text-dark">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="border-t border-border p-6 bg-surface-elevated space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-mono text-dark font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Shipping across India</span>
                  <span className="font-mono text-dark font-medium">
                    {shipping === 0 ? <span className="text-emerald-600 font-semibold">FREE</span> : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Packaging & Handling</span>
                  <span className="font-mono text-dark font-medium">INCLUDED</span>
                </div>
                <div className="flex justify-between text-base font-bold text-dark pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="font-mono">₹{total}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 bg-dark text-white py-3.5 px-4 rounded-xl font-medium text-sm hover:bg-black transition-all shadow-md group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-accent group-hover:translate-x-0.5 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cash on Delivery & Razorpay UPI Available</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

