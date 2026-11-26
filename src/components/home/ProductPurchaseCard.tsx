import React, { useState } from 'react';
import { ShoppingBag, Zap, ShieldCheck, Truck, RefreshCw, Check, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { INITIAL_PRODUCTS } from '../../data/products';

export const ProductPurchaseCard: React.FC = () => {
  const product = INITIAL_PRODUCTS.find((p) => p.active) || INITIAL_PRODUCTS[0];
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Matte Stealth Black');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    navigate('/checkout');
  };

  return (
    <section id="shop-card" className="py-20 sm:py-28 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-3">
            DIRECT ORDER
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-dark font-sans">
            Ready for your next journey?
          </h2>
          <p className="text-base sm:text-lg text-muted mt-3">
            Order your RiseCore phone stand directly at our official ₹349 price with Free Delivery.
          </p>
        </div>

        {/* Purchase Card Box */}
        <div className="max-w-4xl mx-auto bg-surface rounded-3xl border border-border shadow-premium overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Product Media (5 cols) */}
          <div className="md:col-span-5 bg-dark p-8 sm:p-10 flex flex-col items-center justify-center relative min-h-[340px]">
            <img
              src="/images/products/risecore-main.svg"
              alt={product.name}
              className="w-full max-w-[280px] h-auto object-contain drop-shadow-xl"
            />
            <div className="absolute top-4 left-4 glass-panel-dark px-3 py-1 rounded-full text-[11px] font-mono text-zinc-300">
              In Stock • 45 Units Left
            </div>
          </div>

          {/* Product Purchasing Options (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-medium text-muted uppercase tracking-wider">
                  Model: RC-STAND-V1
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Ready to Dispatch
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-dark mt-2 font-sans tracking-tight">
                {product.name}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold text-dark font-mono">
                  ₹{product.price}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <Truck className="w-3.5 h-3.5" />
                  Free Delivery
                </span>
              </div>
              <span className="text-xs text-muted block mt-1.5">
                Inclusive of all taxes, packaging & handling • Free Express Delivery across India
              </span>

              <p className="text-xs sm:text-sm text-muted mt-4 leading-relaxed">
                Precision-engineered travel mount with ~15° recline bias, 360° swivel, and silicone vibration damping.
              </p>

              {/* Color Finish Selection */}
              <div className="mt-6">
                <span className="text-xs font-mono text-muted block mb-2">
                  FINISH: <strong className="text-dark">{selectedColor}</strong>
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedColor('Matte Stealth Black')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                      selectedColor === 'Matte Stealth Black'
                        ? 'border-dark bg-dark text-white shadow-sm'
                        : 'border-border text-muted hover:border-dark'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-zinc-900 border border-zinc-700" />
                    <span>Stealth Black</span>
                  </button>
                  <button
                    onClick={() => setSelectedColor('Carbon Graphite')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                      selectedColor === 'Carbon Graphite'
                        ? 'border-dark bg-dark text-white shadow-sm'
                        : 'border-border text-muted hover:border-dark'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-full bg-zinc-700 border border-zinc-500" />
                    <span>Graphite Gray</span>
                  </button>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-6 flex items-center gap-4">
                <span className="text-xs font-mono text-muted">QUANTITY:</span>
                <div className="flex items-center border border-border rounded-xl bg-surface-elevated">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-1.5 text-muted hover:text-dark transition-colors font-mono"
                  >
                    -
                  </button>
                  <span className="px-3 font-mono text-sm font-semibold text-dark">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-1.5 text-muted hover:text-dark transition-colors font-mono"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-border space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-2 bg-surface text-dark border-2 border-dark py-3.5 px-4 rounded-xl font-semibold text-sm hover:bg-black/5 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center gap-2 bg-dark text-white py-3.5 px-4 rounded-xl font-semibold text-sm hover:bg-black transition-all shadow-md group"
                >
                  <Zap className="w-4 h-4 text-accent fill-accent" />
                  <span>Buy Now — ₹{product.price * quantity}</span>
                </button>
              </div>

              {/* Reassurances */}
              <div className="flex flex-wrap items-center justify-between text-[11px] text-muted pt-2 gap-2">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-dark" />
                  Free 3-5 Day Delivery (India)
                </span>
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="w-3.5 h-3.5 text-dark" />
                  7-Day Fitment Verification
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-dark" />
                  Cash on Delivery & Razorpay
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

