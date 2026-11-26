import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShoppingBag, Eye, X, Truck } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../data/products';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { apiService } from '../services/api';

const CATEGORY_LABELS: { id: Product['category']; label: string }[] = [
  { id: 'stands', label: 'Phone Stands' },
  { id: 'accessories', label: 'Cases & Clips' },
  { id: 'bundles', label: 'Voyager Bundles' },
];

export const ShopPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [products, setProducts] = useState<Product[]>(() =>
    INITIAL_PRODUCTS.filter((p) => p.active)
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    apiService
      .getProducts()
      .then((liveProducts) => {
        const activeOnly = liveProducts.filter((p) => p.active);
        if (activeOnly.length > 0) {
          setProducts(activeOnly);
        }
      })
      .catch(() => {
        // Keep active initial products fallback
      });
  }, []);

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const activeProducts = products.filter((p) => p.active);

  const nonEmptyCategories = CATEGORY_LABELS.filter((tab) =>
    activeProducts.some((p) => p.category === tab.id)
  );

  const categoryTabs =
    nonEmptyCategories.length > 1
      ? [{ id: 'all', label: 'All Products' }, ...nonEmptyCategories]
      : [{ id: 'all', label: 'All Products' }];

  const filteredProducts = activeProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="py-12 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted mb-2">
            RISECORE HARDWARE
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-dark font-sans tracking-tight">
            RiseCore Travel Phone Stand
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3">
            Designed for commuters, weekend travelers, and long-distance sleeper bus journeys.
          </p>
        </div>

        {/* Filters and Product Count Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-border mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categoryTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === tab.id
                    ? 'bg-dark text-white shadow-sm'
                    : 'bg-surface text-muted hover:text-dark border border-border'
                }`}
              >
                {tab.label}
              </button>
            ))}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-3 py-2 rounded-xl text-xs font-mono text-muted hover:text-dark border border-border bg-surface"
              >
                Clear search: "{searchQuery}" ×
              </button>
            )}
          </div>

          <div className="text-xs font-mono text-muted">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-surface rounded-3xl p-10 border border-border text-center max-w-lg mx-auto">
            <p className="text-sm font-semibold text-dark">No available products matched "{searchQuery}".</p>
            <p className="text-xs text-muted mt-1 mb-5">
              Our flagship RiseCore Travel Phone Stand is in stock with Free Delivery.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="bg-dark text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:bg-black transition-colors"
            >
              Show Available Product
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-surface rounded-3xl p-6 border border-border shadow-subtle hover:border-dark/30 hover:shadow-premium transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Media Container */}
                <div className="relative bg-dark rounded-2xl aspect-[4/3] flex items-center justify-center p-6 overflow-hidden mb-6">
                  <img
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />

                  {product.featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-accent text-dark text-[10px] font-mono font-bold tracking-wide">
                      FLAGSHIP
                    </span>
                  )}

                  <button
                    onClick={() => setQuickViewProduct(product)}
                    className="absolute bottom-3 right-3 p-2 rounded-xl glass-panel-dark text-zinc-300 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Quick View"
                    aria-label="Quick View"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-muted uppercase tracking-wider block">
                    {product.category}
                  </span>
                  <Link
                    to={`/product/${product.slug}`}
                    className="text-lg font-bold text-dark font-sans hover:underline block leading-snug"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                <div>
                  <span className="text-xl font-extrabold text-dark font-mono">
                    ₹{product.price}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 ml-2 align-middle">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/product/${product.slug}`}
                    className="p-2.5 rounded-xl border border-border text-dark hover:bg-black/5 transition-colors text-xs font-semibold"
                    title="View details"
                  >
                    Specs
                  </Link>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="inline-flex items-center gap-1.5 bg-dark text-white px-4 py-2.5 rounded-xl text-xs font-semibold hover:bg-black transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-accent" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-border shadow-2xl relative">
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 p-2 text-muted hover:text-dark rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="bg-dark rounded-2xl p-6 aspect-square flex items-center justify-center">
                <img
                  src={quickViewProduct.images[0]?.url}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-4">
                <span className="text-xs font-mono text-muted uppercase">
                  {quickViewProduct.category}
                </span>
                <h3 className="text-xl font-bold text-dark font-sans">
                  {quickViewProduct.name}
                </h3>
                <div className="flex items-center gap-2.5">
                  <p className="text-2xl font-bold font-mono text-dark">
                    ₹{quickViewProduct.price}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <Truck className="w-3 h-3" />
                    Free Delivery
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  {quickViewProduct.description}
                </p>

                <div className="pt-4 border-t border-border flex items-center gap-3">
                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, 1);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 bg-dark text-white py-3 rounded-xl text-xs font-semibold hover:bg-black shadow-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-accent" />
                    <span>Add to Cart</span>
                  </button>
                  <Link
                    to={`/product/${quickViewProduct.slug}`}
                    className="p-3 border border-border text-dark rounded-xl text-xs font-semibold hover:bg-black/5"
                  >
                    Full Page &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

