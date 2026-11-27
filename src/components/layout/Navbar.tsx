import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User, ShieldCheck, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount, openCart } = useCart();
  const { user, isAuthenticated, isAdmin, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
    { label: 'Product Specs', path: '/product/risecore-travel-stand' },
    { label: 'About', path: '/about' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-panel shadow-subtle border-b border-border/80 py-3.5'
            : 'bg-background/95 backdrop-blur-sm border-b border-border/40 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-dark flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm relative overflow-hidden">
              <span className="text-white font-mono font-bold text-base tracking-tighter">RC</span>
              <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-accent" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg sm:text-xl tracking-tight text-dark font-sans flex items-center">
                RiseCore
                <span className="text-[10px] ml-1 font-mono uppercase px-1.5 py-0.2 rounded bg-dark/5 text-muted font-normal">
                  IN
                </span>
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`transition-colors duration-200 relative py-1 ${
                    isActive ? 'text-dark font-semibold' : 'text-muted hover:text-dark'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-dark rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-dark/70 hover:text-dark hover:bg-black/5 rounded-full transition-colors"
              aria-label="Search RiseCore"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Account, Login / Register, & Logout Navigation */}
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <Link
                  to="/account"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-dark hover:bg-black/5 border border-border transition-colors"
                  title={`Signed in as ${user?.email}`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>My Account</span>
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                    title="Open Admin Console"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Admin</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="p-2 text-muted hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-dark hover:bg-black/5 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-border bg-surface text-dark hover:border-dark transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Account Icon */}
            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="sm:hidden p-2 text-dark/70 hover:text-dark hover:bg-black/5 rounded-full transition-colors"
              aria-label={isAuthenticated ? 'My Account' : 'Login'}
            >
              {isAdmin ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
              ) : (
                <User className="w-5 h-5" />
              )}
            </Link>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-2 bg-dark text-white px-3.5 py-2 rounded-full hover:bg-black transition-all group shadow-sm"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 text-zinc-300 group-hover:text-accent transition-colors" />
              <span className="text-xs font-semibold tracking-wide font-mono">
                {itemCount}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-dark hover:bg-black/5 rounded-lg transition-colors ml-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-30 bg-background/95 backdrop-blur-lg md:hidden border-b border-border flex flex-col px-6 py-8">
          <nav className="flex flex-col gap-6 text-lg font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-dark hover:text-accent transition-colors flex items-center justify-between border-b border-border/50 pb-3"
              >
                <span>{link.label}</span>
                <span className="text-muted text-sm font-mono">&rarr;</span>
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/account"
                  className="text-dark hover:text-accent transition-colors flex items-center justify-between pt-2 text-sm font-mono"
                >
                  <span>My Account ({user?.email})</span>
                  <User className="w-4 h-4" />
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="text-emerald-700 hover:underline transition-colors flex items-center justify-between text-sm font-mono font-semibold"
                  >
                    <span>Admin Console</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    void signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-rose-600 hover:text-rose-700 transition-colors text-xs font-mono flex items-center gap-1.5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/login"
                  className="flex-1 text-center py-2.5 rounded-xl border border-border bg-surface text-dark text-sm font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="flex-1 text-center py-2.5 rounded-xl bg-dark text-white text-sm font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </nav>

          <div className="mt-auto pt-8 border-t border-border">
            <Link
              to="/product/risecore-travel-stand"
              className="w-full flex items-center justify-center gap-2 bg-dark text-white py-3.5 rounded-xl font-medium shadow-sm hover:bg-black transition-all"
            >
              Shop RiseCore — ₹349
            </Link>
          </div>
        </div>
      )}

      {/* Quick Search Overlay Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="bg-surface rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-border relative">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <h3 className="font-semibold text-dark text-base">Search RiseCore</h3>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-muted hover:text-dark p-1 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit} className="mt-4">
              <div className="relative">
                <Search className="w-5 h-5 text-muted absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Search RiseCore stand, specs, compatibility..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full pl-11 pr-4 py-3 bg-surface-elevated rounded-xl border border-border focus:outline-none focus:border-dark text-dark text-sm placeholder:text-muted"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
                <span className="font-medium text-dark">Suggested:</span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('Sleeper Bus')}
                  className="px-2.5 py-1 bg-surface-elevated rounded-full border border-border hover:border-dark text-dark"
                >
                  Sleeper Bus Stand
                </button>
                <button
                  type="button"
                  onClick={() => setSearchQuery('AC Vent')}
                  className="px-2.5 py-1 bg-surface-elevated rounded-full border border-border hover:border-dark text-dark"
                >
                  AC Vent Mount
                </button>
                <button
                  type="button"
                  onClick={() => setSearchQuery('Phone Stand')}
                  className="px-2.5 py-1 bg-surface-elevated rounded-full border border-border hover:border-dark text-dark"
                >
                  RiseCore Phone Stand
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

