import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Zap,
  Truck,
  ShieldCheck,
  RefreshCw,
  Box,
  Compass,
  CheckCircle,
  AlertTriangle,
  ZoomIn,
  X,
  Share2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { INITIAL_PRODUCTS } from '../data/products';
import { Product3DViewer } from '../components/product/Product3DViewer';
import { apiService } from '../services/api';
import { Product } from '../types';

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [activeProducts, setActiveProducts] = useState<Product[]>(() =>
    INITIAL_PRODUCTS.filter((p) => p.active)
  );

  useEffect(() => {
    apiService
      .getProducts()
      .then((liveProducts) => {
        const activeOnly = liveProducts.filter((p) => p.active);
        if (activeOnly.length > 0) {
          setActiveProducts(activeOnly);
        }
      })
      .catch(() => {
        // Keep active initial products fallback
      });
  }, []);

  // Lookup active product or fallback to main active RiseCore stand
  const product = activeProducts.find((p) => p.slug === slug) || activeProducts[0];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'compatibility' | 'inTheBox' | 'installation'>('specs');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const currentImage = product.images[selectedImageIndex] || product.images[0];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const relatedProducts = activeProducts.filter((p) => p.id !== product.id);

  return (
    <main className="py-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-muted mb-8">
          <Link to="/" className="hover:text-dark">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-dark">Shop</Link>
          <span>/</span>
          <span className="text-dark font-medium truncate">{product.name}</span>
        </nav>

        {/* Top Product Section: Left Gallery, Right Purchase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LEFT: Multi-Angle Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-dark rounded-3xl overflow-hidden aspect-[4/3] flex items-center justify-center p-6 relative border border-dark-muted group shadow-premium">
              <img
                src={currentImage.url}
                alt={currentImage.alt}
                className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              />
              <button
                onClick={() => setIsZoomOpen(true)}
                className="absolute top-4 right-4 p-2.5 rounded-xl glass-panel-dark text-zinc-300 hover:text-white"
                aria-label="Zoom image"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <div className="absolute top-4 left-4 glass-panel-dark px-3 py-1 rounded-full text-xs font-mono text-zinc-300">
                {currentImage.label}
              </div>
            </div>

            {/* Thumbnail selector */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`bg-dark rounded-xl p-1.5 aspect-square border-2 transition-all flex items-center justify-center ${
                    idx === selectedImageIndex
                      ? 'border-accent ring-2 ring-accent/30'
                      : 'border-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Buy Information (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-medium text-muted uppercase tracking-wider">
                  RISECORE HARDWARE
                </span>
                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-dark font-mono"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-dark mt-2 font-sans tracking-tight">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm text-zinc-500 font-mono mt-1">
                {product.tagline}
              </p>

              {/* Price */}
              <div className="mt-5 p-4 rounded-2xl bg-surface border border-border flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold text-dark font-mono">
                      ₹{product.price}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      <Truck className="w-3.5 h-3.5" />
                      Free Delivery
                    </span>
                  </div>
                  <span className="text-xs text-muted block mt-1">
                    Includes GST, packaging & handling • Free Express Delivery across India
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  In Stock ({product.stock} units)
                </span>
              </div>

              {/* Description */}
              <div className="mt-5 text-xs sm:text-sm text-muted leading-relaxed space-y-2">
                <p>{product.description}</p>
              </div>

              {/* Quantity Selector */}
              <div className="mt-6 flex items-center gap-4">
                <span className="text-xs font-mono text-muted">QUANTITY:</span>
                <div className="flex items-center border border-border rounded-xl bg-surface">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-1.5 text-muted hover:text-dark font-mono"
                  >
                    -
                  </button>
                  <span className="px-3 font-mono text-sm font-semibold text-dark">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-1.5 text-muted hover:text-dark font-mono"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs font-mono text-muted">
                  Total: <strong className="text-dark">₹{product.price * quantity}</strong>
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-2 bg-surface text-dark border-2 border-dark py-4 px-6 rounded-2xl font-semibold text-sm hover:bg-black/5 transition-all shadow-subtle"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center gap-2 bg-dark text-white py-4 px-6 rounded-2xl font-semibold text-sm hover:bg-black transition-all shadow-premium group"
                >
                  <Zap className="w-4 h-4 text-accent fill-accent" />
                  <span>Buy Now — ₹{product.price * quantity}</span>
                </button>
              </div>

              {/* Key Trust Badges */}
              <div className="mt-6 pt-5 border-t border-border grid grid-cols-2 gap-3 text-xs text-muted">
                <div className="flex items-start gap-2">
                  <Truck className="w-4 h-4 text-dark flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-dark font-medium block">Free Express Delivery</strong>
                    <span>3–5 business days across all Indian PIN codes</span>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-dark flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-dark font-medium block">7-Day Fitment Guarantee</strong>
                    <span>Test on your travel route. Easy return if incompatible.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 3D Anatomy Stage Section */}
        <div className="mt-20">
          <Product3DViewer />
        </div>

        {/* Detailed Tabs: Specs, Compatibility, What's in the Box, Installation */}
        <div className="mt-20 bg-surface rounded-3xl p-6 sm:p-10 border border-border shadow-subtle">
          <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4 mb-8">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'specs'
                  ? 'bg-dark text-white shadow-sm'
                  : 'text-muted hover:text-dark hover:bg-black/5'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('compatibility')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'compatibility'
                  ? 'bg-dark text-white shadow-sm'
                  : 'text-muted hover:text-dark hover:bg-black/5'
              }`}
            >
              Bus Compatibility Guide
            </button>
            <button
              onClick={() => setActiveTab('inTheBox')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'inTheBox'
                  ? 'bg-dark text-white shadow-sm'
                  : 'text-muted hover:text-dark hover:bg-black/5'
              }`}
            >
              What's in the Box
            </button>
            <button
              onClick={() => setActiveTab('installation')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'installation'
                  ? 'bg-dark text-white shadow-sm'
                  : 'text-muted hover:text-dark hover:bg-black/5'
              }`}
            >
              Installation Steps
            </button>
          </div>

          {/* Tab 1: Specs */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-elevated border border-border flex items-center justify-between text-xs sm:text-sm"
                >
                  <span className="text-muted font-mono">{spec.label}</span>
                  <span className="font-semibold text-dark text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Compatibility */}
          {activeTab === 'compatibility' && (
            <div className="space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 text-xs sm:text-sm text-zinc-900 leading-relaxed flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-dark font-semibold mb-1">
                    Honest Compatibility Disclaimer:
                  </strong>
                  RiseCore does not make unsupported universal compatibility claims. Coachbuilders in India use varied vent apertures.
                </div>
              </div>

              <div className="space-y-3">
                {product.compatibilityNotes.map((note, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-muted">
                    <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: What's in the Box */}
          {activeTab === 'inTheBox' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.inTheBox.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-surface-elevated border border-border flex items-center gap-3 text-xs sm:text-sm font-medium text-dark"
                >
                  <Box className="w-4 h-4 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tab 4: Installation */}
          {activeTab === 'installation' && (
            <div className="space-y-4 text-xs sm:text-sm text-muted leading-relaxed">
              <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                <strong className="text-dark block mb-1">1. Slat Positioning</strong>
                Select a middle horizontal slat on the berth AC vent assembly. Press the lever to open jaws.
              </div>
              <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                <strong className="text-dark block mb-1">2. Cradle Alignment</strong>
                Slide your phone in horizontally or vertically. The soft silicone cushions ensure no scratches on phone or case.
              </div>
              <div className="p-4 rounded-xl bg-surface-elevated border border-border">
                <strong className="text-dark block mb-1">3. Lock Collar</strong>
                Rotate the knurled metal collar clockwise to lock the tension. Your phone stays rock solid through bumps.
              </div>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h3 className="text-xl sm:text-2xl font-bold text-dark font-sans mb-6">
              Travel Gear & Accessories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  className="bg-surface rounded-2xl p-6 border border-border flex items-center gap-6 shadow-subtle hover:border-dark/40 transition-all"
                >
                  <div className="w-24 h-24 bg-dark rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                    <img src={p.images[0]?.url} alt={p.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-dark text-base">{p.name}</h4>
                    <p className="text-xs text-muted line-clamp-1 mt-1">{p.tagline}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-mono font-bold text-dark">₹{p.price}</span>
                      <Link
                        to={`/product/${p.slug}`}
                        className="text-xs font-semibold text-dark hover:underline"
                      >
                        View Details &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Purchase Bar for Mobile & Desktop Scroll */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-40 glass-panel border-t border-border py-3 px-4 shadow-2xl transition-all">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-dark rounded-lg p-1 flex-shrink-0 hidden sm:flex items-center justify-center">
                <img src={product.images[0]?.url} alt={product.name} className="w-full h-full object-contain" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-dark truncate max-w-[200px] sm:max-w-xs">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-dark">₹{product.price}</span>
                  <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Free Delivery
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAddToCart}
                className="bg-surface border border-dark text-dark px-4 py-2 rounded-xl text-xs font-semibold hover:bg-black/5"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="bg-dark text-white px-5 py-2 rounded-xl text-xs font-semibold hover:bg-black shadow-sm"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Zoom Modal */}
      {isZoomOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full flex flex-col items-center">
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-accent p-2"
              aria-label="Close zoom"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={currentImage.url}
              alt={currentImage.alt}
              className="max-h-[85vh] w-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </main>
  );
};

