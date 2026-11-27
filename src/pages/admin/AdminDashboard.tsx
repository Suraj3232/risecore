import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Package,
  Users,
  LogOut,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Edit2,
  Plus,
  Trash2,
  RefreshCw,
  Search,
  UserPlus,
  UserMinus,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  Order,
  Product,
  NewsletterSubscriber,
  ContactSubmission,
  StoreSettings,
  UserProfile,
  UserRole,
} from '../../types';
import { INITIAL_PRODUCTS } from '../../data/products';
import { apiService, apiUrl } from '../../services/api';

export const AdminDashboard: React.FC = () => {
  const { user, isAuthenticated, isAdmin, authLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'users' | 'subscribers' | 'contacts' | 'settings'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [promoteEmailInput, setPromoteEmailInput] = useState('');
  const [roleFeedback, setRoleFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [roleUpdating, setRoleUpdating] = useState(false);
  const [settings, setSettings] = useState<StoreSettings>({
    standardShippingFee: 0,
    freeShippingThreshold: 0,
    isShippingConfigured: true,
  });
  const [loading, setLoading] = useState(true);

  // Status Filter for Orders
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [orderSearch, setOrderSearch] = useState('');

  // Selected order for detailed modal
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Edit product modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    tagline: '',
    price: 349,
    stock: 50,
    category: 'accessories' as Product['category'],
    description: '',
  });

  useEffect(() => {
    if (authLoading) return;
    if (!isAuthenticated) {
      navigate('/admin/login');
      return;
    }
    if (isAdmin && user?.token) {
      fetchData();
    } else {
      setLoading(false);
    }
  }, [authLoading, isAuthenticated, isAdmin, user?.token]);

  const fetchData = async () => {
    if (!user?.token) return;
    setLoading(true);
    try {
      const authHeader = { Authorization: `Bearer ${user.token}` };

      // Fetch Orders
      const ordRes = await fetch(apiUrl('/admin/orders'), { headers: authHeader }).catch(() => null);
      if (ordRes && ordRes.ok) {
        setOrders(await ordRes.json());
      }

      // Fetch Products
      const prodRes = await fetch(apiUrl('/admin/products'), { headers: authHeader }).catch(() => null);
      if (prodRes && prodRes.ok) {
        setProducts(await prodRes.json());
      }

      // Fetch Registered Users (Profiles)
      const usrRes = await fetch(apiUrl('/admin/users'), { headers: authHeader }).catch(() => null);
      if (usrRes && usrRes.ok) {
        setUsersList(await usrRes.json());
      }

      // Fetch Subscribers
      const subRes = await fetch(apiUrl('/admin/subscribers'), { headers: authHeader }).catch(() => null);
      if (subRes && subRes.ok) {
        setSubscribers(await subRes.json());
      }

      // Fetch Contacts
      const contRes = await fetch(apiUrl('/admin/contacts'), { headers: authHeader }).catch(() => null);
      if (contRes && contRes.ok) {
        setContacts(await contRes.json());
      }

      // Fetch Store & Shipping Settings
      const setRes = await fetch(apiUrl('/settings')).catch(() => null);
      if (setRes && setRes.ok) {
        setSettings(await setRes.json());
      }
    } catch (err) {
      console.error('Error fetching admin data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUserRole = async (targetEmail: string, nextRole: UserRole) => {
    if (!user?.token) return;
    setRoleFeedback(null);
    setRoleUpdating(true);
    try {
      const res = await apiService.updateUserRole(targetEmail, nextRole, user.token);
      setRoleFeedback({
        type: 'success',
        text: `${res.message} The user will receive updated permissions on their next session refresh or login.`,
      });
      setUsersList((prev) => {
        const exists = prev.some((u) => u.id === res.user.id);
        return exists
          ? prev.map((u) => (u.id === res.user.id ? res.user : u))
          : [res.user, ...prev];
      });
      if (nextRole === 'admin') {
        setPromoteEmailInput('');
      }
    } catch (err: any) {
      setRoleFeedback({
        type: 'error',
        text: err.message || 'Unable to update user role.',
      });
    } finally {
      setRoleUpdating(false);
    }
  };

  const handleSaveSettings = async () => {
    if (!user?.token) return;
    try {
      const res = await fetch(apiUrl('/admin/settings'), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        const updated = await res.json();
        setSettings(updated);
        alert('Shipping and store settings saved successfully!');
      }
    } catch (err) {
      alert('Failed to save settings');
    }
  };

  // Update Order Status Handler
  const handleUpdateOrderStatus = async (orderId: string, newStatus: Order['orderStatus'], trackingNo?: string) => {
    if (!user?.token) return;
    try {
      const res = await fetch(apiUrl(`/orders/${orderId}/status`), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ status: newStatus, trackingNumber: trackingNo }),
      });

      if (res.ok) {
        const updated = await res.json();
        setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
        if (selectedOrder?.id === orderId) {
          setSelectedOrder(updated);
        }
      }
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  // Update Product Price/Stock
  const handleSaveProductEdit = async () => {
    if (!editingProduct || !user?.token) return;
    try {
      const res = await fetch(apiUrl(`/products/${editingProduct.id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(editingProduct),
      });
      if (res.ok) {
        const updated = await res.json();
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        setEditingProduct(null);
      }
    } catch (err) {
      alert('Failed to update product');
    }
  };

  // Toggle Product Active / Hidden visibility for storefront
  const handleToggleProductActive = async (product: Product) => {
    if (!user?.token) return;
    try {
      const nextActive = !product.active;
      const res = await fetch(apiUrl(`/products/${product.id}`), {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ active: nextActive }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      }
    } catch (err) {
      alert('Failed to update product visibility');
    }
  };

  // Add Product
  const handleCreateProduct = async () => {
    if (!user?.token) return;
    try {
      const res = await fetch(apiUrl('/products'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          ...newProductForm,
          active: true,
          featured: false,
          images: [{ id: 'img-1', url: '/images/products/risecore-main.svg', alt: newProductForm.name, label: 'Front' }],
          specifications: [],
          components: [],
          inTheBox: ['1x Product'],
          compatibilityNotes: [],
        }),
      });
      if (res.ok) {
        const created = await res.json();
        setProducts((prev) => [...prev, created]);
        setIsAddProductOpen(false);
      }
    } catch (err) {
      alert('Failed to create product');
    }
  };

  // Calculations
  const totalRevenue = orders.reduce((sum, o) => (o.paymentStatus === 'completed' || o.orderStatus !== 'cancelled' ? sum + o.total : sum), 0);
  const totalUnitsInStock = products.reduce((sum, p) => sum + p.stock, 0);

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = orderStatusFilter === 'all' || o.orderStatus === orderStatusFilter;
    const matchesSearch =
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer.phone.includes(orderSearch);
    return matchesStatus && matchesSearch;
  });

  const filteredUsers = usersList.filter((u) =>
    u.email.toLowerCase().includes(userSearch.trim().toLowerCase())
  );

  if (authLoading) {
    return (
      <main className="py-24 bg-background min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-dark border-t-accent rounded-full animate-spin" />
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main className="py-24 bg-background min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-surface rounded-3xl p-8 border border-border shadow-premium text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-dark font-sans">Administrator Access Required</h1>
          <p className="text-xs text-muted leading-relaxed">
            Your account does not have administrator permissions to view the RiseCore Admin Console.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl bg-dark text-white text-xs font-semibold hover:bg-black"
            >
              Return Home
            </Link>
            <Link
              to="/account"
              className="px-5 py-2.5 rounded-xl border border-border text-dark text-xs font-semibold hover:bg-black/5"
            >
              Your Account
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="py-10 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Admin Bar Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-border mb-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-dark text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-dark font-sans tracking-tight">
                RiseCore Admin Console
              </h1>
              <span className="text-xs font-mono text-muted">
                Logged in as: <strong className="text-dark">{user?.email}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchData}
              className="p-2 rounded-xl border border-border bg-surface hover:bg-black/5 text-muted hover:text-dark transition-colors"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={async () => {
                await signOut();
                navigate('/admin/login');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface border border-border text-xs font-mono text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* 4 KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface rounded-2xl p-5 border border-border shadow-subtle">
            <span className="text-[11px] font-mono text-muted uppercase">TOTAL REVENUE (₹)</span>
            <div className="text-2xl font-extrabold font-mono text-dark mt-1">
              ₹{totalRevenue.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-emerald-600 font-mono mt-1 block">
              Direct DTC Sales
            </span>
          </div>

          <div className="bg-surface rounded-2xl p-5 border border-border shadow-subtle">
            <span className="text-[11px] font-mono text-muted uppercase">TOTAL ORDERS</span>
            <div className="text-2xl font-extrabold font-mono text-dark mt-1">
              {orders.length}
            </div>
            <span className="text-[10px] text-muted font-mono mt-1 block">
              Pan-India Shipments
            </span>
          </div>

          <div className="bg-surface rounded-2xl p-5 border border-border shadow-subtle">
            <span className="text-[11px] font-mono text-muted uppercase">WAREHOUSE INVENTORY</span>
            <div className="text-2xl font-extrabold font-mono text-dark mt-1">
              {totalUnitsInStock} <span className="text-xs font-normal text-muted">units</span>
            </div>
            <span className="text-[10px] text-emerald-600 font-mono mt-1 block">
              Active Stock Levels
            </span>
          </div>

          <div className="bg-surface rounded-2xl p-5 border border-border shadow-subtle">
            <span className="text-[11px] font-mono text-muted uppercase">COMMUTER SUBSCRIBERS</span>
            <div className="text-2xl font-extrabold font-mono text-dark mt-1">
              {subscribers.length}
            </div>
            <span className="text-[10px] text-muted font-mono mt-1 block">
              Newsletter Signups
            </span>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4 mb-6">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'orders' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'products' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'users' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            User Management ({usersList.length})
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'subscribers' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            Subscribers ({subscribers.length})
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'contacts' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            Inquiries ({contacts.length})
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'settings' ? 'bg-dark text-white' : 'bg-surface text-muted hover:text-dark'
            }`}
          >
            Store & Shipping Settings
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {/* Filter and Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setOrderStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition-all ${
                      orderStatusFilter === st
                        ? 'bg-dark text-white'
                        : 'bg-surface border border-border text-muted hover:text-dark'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search order #, customer, phone..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="pl-8 pr-4 py-1.5 bg-surface rounded-xl border border-border text-xs text-dark focus:outline-none focus:border-dark"
                />
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-surface rounded-3xl border border-border shadow-subtle overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface-elevated border-b border-border font-mono text-muted uppercase">
                    <tr>
                      <th className="p-4">Order #</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Items</th>
                      <th className="p-4">Total</th>
                      <th className="p-4">Payment</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border font-sans">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-muted">
                          No orders match the filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((ord) => (
                        <tr key={ord.id} className="hover:bg-black/[0.01] transition-colors">
                          <td className="p-4 font-mono font-bold text-dark">
                            {ord.orderNumber}
                          </td>
                          <td className="p-4">
                            <strong className="block text-dark font-medium">{ord.customer.fullName}</strong>
                            <span className="text-[11px] text-muted font-mono">{ord.customer.city}, {ord.customer.state}</span>
                          </td>
                          <td className="p-4">
                            {ord.items.map((i, idx) => (
                              <span key={idx} className="block text-dark line-clamp-1">
                                {i.quantity}x {i.productName}
                              </span>
                            ))}
                          </td>
                          <td className="p-4 font-mono font-bold text-dark">
                            ₹{ord.total}
                          </td>
                          <td className="p-4">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                              ord.paymentStatus === 'completed'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {ord.paymentMethod.toUpperCase()} ({ord.paymentStatus})
                            </span>
                          </td>
                          <td className="p-4">
                            <select
                              value={ord.orderStatus}
                              onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value as Order['orderStatus'])}
                              className="bg-surface-elevated border border-border rounded-lg px-2 py-1 text-xs font-mono font-semibold text-dark focus:outline-none"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => setSelectedOrder(ord)}
                              className="text-xs font-mono text-dark hover:underline font-semibold"
                            >
                              Details &rarr;
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-dark font-sans">
                  Catalog Inventory
                </h2>
                <p className="text-xs font-mono text-muted mt-0.5">
                  {products.filter((p) => p.active).length} active on storefront • {products.filter((p) => !p.active).length} hidden
                </p>
              </div>
              <button
                onClick={() => setIsAddProductOpen(true)}
                className="inline-flex items-center gap-1.5 bg-dark text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-black transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-accent" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className={`bg-surface rounded-2xl p-6 border shadow-subtle space-y-4 ${
                    p.active ? 'border-border' : 'border-border/60 opacity-85'
                  }`}
                >
                  <div className="relative bg-dark rounded-xl p-4 aspect-[4/3] flex items-center justify-center">
                    <img src={p.images[0]?.url} alt={p.name} className="w-full h-full object-contain" />
                    <span
                      className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                        p.active
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-zinc-700/80 text-zinc-300 border border-zinc-600'
                      }`}
                    >
                      {p.active ? 'Active' : 'Hidden'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase text-muted block mb-1">
                      {p.category}
                    </span>
                    <h3 className="font-bold text-dark text-base">{p.name}</h3>
                    <p className="text-xs text-muted line-clamp-2 mt-1">{p.tagline}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-border font-mono text-xs">
                    <div>
                      <span className="text-muted block text-[10px]">PRICE</span>
                      <strong className="text-dark font-bold text-sm">₹{p.price}</strong>
                    </div>
                    <div>
                      <span className="text-muted block text-[10px]">STOCK</span>
                      <strong className="text-dark font-bold text-sm">{p.stock} units</strong>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setEditingProduct(p)}
                      className="py-2 bg-surface-elevated border border-border rounded-xl text-xs font-semibold text-dark hover:bg-black/5 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleToggleProductActive(p)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        p.active
                          ? 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                      }`}
                    >
                      {p.active ? 'Hide' : 'Activate'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: USER MANAGEMENT */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="bg-surface rounded-3xl border border-border p-6 shadow-subtle space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-dark font-sans">User & Role Management</h2>
                  <p className="text-xs font-mono text-muted mt-0.5">
                    Promote registered customers to Admin or demote existing administrators.
                  </p>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Search registered email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="pl-8 pr-4 py-2 bg-surface-elevated rounded-xl border border-border text-xs text-dark focus:outline-none focus:border-dark w-full sm:w-64"
                  />
                </div>
              </div>

              {/* Direct Promote by Email Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (promoteEmailInput.trim()) {
                    void handleUpdateUserRole(promoteEmailInput.trim(), 'admin');
                  }
                }}
                className="p-4 rounded-2xl bg-surface-elevated border border-border flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <div className="flex-1">
                  <label className="text-[10px] font-mono uppercase text-muted block mb-1">
                    PROMOTE REGISTERED USER BY EMAIL
                  </label>
                  <input
                    type="email"
                    value={promoteEmailInput}
                    onChange={(e) => setPromoteEmailInput(e.target.value)}
                    placeholder="customer@example.com"
                    required
                    className="w-full px-3.5 py-2 bg-surface rounded-xl border border-border text-xs text-dark focus:outline-none focus:border-dark"
                  />
                </div>
                <button
                  type="submit"
                  disabled={roleUpdating}
                  className="inline-flex items-center justify-center gap-1.5 bg-dark text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:bg-black transition-colors disabled:opacity-50 sm:mt-4"
                >
                  <UserPlus className="w-3.5 h-3.5 text-accent" />
                  <span>Promote to Admin</span>
                </button>
              </form>

              {roleFeedback && (
                <div
                  className={`p-3.5 rounded-xl text-xs flex items-start gap-2 border ${
                    roleFeedback.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-rose-50 border-rose-200 text-rose-700'
                  }`}
                >
                  {roleFeedback.type === 'success' ? (
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  )}
                  <span>{roleFeedback.text}</span>
                </div>
              )}

              {/* Registered Users Table */}
              <div className="overflow-x-auto border border-border rounded-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-surface-elevated border-b border-border font-mono text-muted uppercase">
                    <tr>
                      <th className="p-4">Email</th>
                      <th className="p-4">Current Role</th>
                      <th className="p-4">Registered</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border font-sans">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-8 text-center text-muted">
                          {usersList.length === 0
                            ? 'No registered Supabase user profiles found yet (or Supabase service key not configured).'
                            : 'No registered users match that email search.'}
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => {
                        const isSelf = !user?.isLegacy && u.id === user?.id;
                        const isUserAdmin = u.role === 'admin';
                        return (
                          <tr key={u.id} className="hover:bg-black/[0.01]">
                            <td className="p-4 font-mono font-medium text-dark">
                              {u.email}
                              {isSelf && (
                                <span className="ml-2 text-[10px] text-muted font-normal">(You)</span>
                              )}
                            </td>
                            <td className="p-4">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                                  isUserAdmin
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                    : 'bg-surface-elevated text-dark border border-border'
                                }`}
                              >
                                {u.role}
                              </span>
                            </td>
                            <td className="p-4 font-mono text-muted">
                              {new Date(u.createdAt).toLocaleDateString('en-IN')}
                            </td>
                            <td className="p-4 text-right">
                              {isUserAdmin ? (
                                <button
                                  type="button"
                                  disabled={roleUpdating || isSelf}
                                  onClick={() => void handleUpdateUserRole(u.email, 'customer')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-800 text-[11px] font-semibold hover:bg-amber-100 disabled:opacity-40"
                                  title={isSelf ? 'Cannot demote your own account' : 'Demote to customer'}
                                >
                                  <UserMinus className="w-3 h-3" />
                                  <span>Demote to Customer</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  disabled={roleUpdating}
                                  onClick={() => void handleUpdateUserRole(u.email, 'admin')}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-dark text-white text-[11px] font-semibold hover:bg-black disabled:opacity-40"
                                >
                                  <UserPlus className="w-3 h-3 text-accent" />
                                  <span>Promote to Admin</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SUBSCRIBERS */}
        {activeTab === 'subscribers' && (
          <div className="bg-surface rounded-3xl border border-border p-6 shadow-subtle">
            <h2 className="text-lg font-bold text-dark font-sans mb-4">
              Newsletter Subscribers
            </h2>
            <div className="divide-y divide-border text-xs">
              {subscribers.map((s) => (
                <div key={s.id} className="py-3 flex items-center justify-between font-mono">
                  <span className="text-dark font-medium">{s.email}</span>
                  <span className="text-muted text-[11px]">
                    {new Date(s.subscribedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CONTACTS */}
        {activeTab === 'contacts' && (
          <div className="bg-surface rounded-3xl border border-border p-6 shadow-subtle space-y-4">
            <h2 className="text-lg font-bold text-dark font-sans">
              Customer Inquiries
            </h2>
            <div className="space-y-4">
              {contacts.map((c) => (
                <div key={c.id} className="p-4 rounded-xl bg-surface-elevated border border-border space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <strong className="text-dark font-semibold text-sm">{c.name} ({c.email})</strong>
                    <span className="text-[11px] font-mono text-muted">{new Date(c.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="font-semibold text-dark">{c.subject}</p>
                  <p className="text-muted leading-relaxed">{c.message}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: STORE & SHIPPING SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-surface rounded-3xl border border-border p-6 sm:p-8 shadow-subtle space-y-6 max-w-2xl">
            <div>
              <h2 className="text-lg font-bold text-dark font-sans">
                Store & Shipping Configuration
              </h2>
              <p className="text-xs text-muted mt-1 font-mono">
                Configure delivery rates, free shipping thresholds, and verify live product pricing.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-surface-elevated border border-border space-y-2">
                <span className="text-xs font-mono font-semibold text-dark uppercase block">
                  Authoritative RiseCore Selling Price
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold font-mono text-dark">
                    ₹{products.find((p) => p.id === 'risecore-phone-stand')?.price || 349}
                  </span>
                  <span className="text-xs text-emerald-600 font-mono font-medium">
                    (Official ₹349 per unit • Free Delivery Included)
                  </span>
                </div>
                <p className="text-[11px] text-muted">
                  To adjust this price, visit the Products tab and click "Edit Price & Stock".
                </p>
              </div>

              <div>
                <label className="text-xs font-mono text-muted block mb-1">
                  STANDARD SHIPPING CHARGE (₹)
                </label>
                <input
                  type="number"
                  value={settings.standardShippingFee}
                  onChange={(e) => setSettings({ ...settings, standardShippingFee: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm font-mono text-dark focus:outline-none focus:border-dark"
                />
                <span className="text-[10px] text-muted font-mono mt-0.5 block">
                  Applied to orders below the free-shipping threshold.
                </span>
              </div>

              <div>
                <label className="text-xs font-mono text-muted block mb-1">
                  FREE SHIPPING THRESHOLD (₹)
                </label>
                <input
                  type="number"
                  value={settings.freeShippingThreshold}
                  onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 bg-surface-elevated rounded-xl border border-border text-sm font-mono text-dark focus:outline-none focus:border-dark"
                />
                <span className="text-[10px] text-muted font-mono mt-0.5 block">
                  Cart subtotals equal to or greater than this unlock complimentary delivery.
                </span>
              </div>

              <button
                type="button"
                onClick={handleSaveSettings}
                className="w-full py-3 bg-dark text-white rounded-xl text-xs font-semibold hover:bg-black transition-colors shadow-sm"
              >
                Save Shipping Settings
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-border shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="font-bold text-dark text-lg font-sans">
                Order {selectedOrder.orderNumber}
              </h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-muted hover:text-dark p-1 text-sm font-mono"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p>
                <strong>Customer:</strong> {selectedOrder.customer.fullName} ({selectedOrder.customer.phone})
              </p>
              <p>
                <strong>Address:</strong> {selectedOrder.customer.address}, {selectedOrder.customer.city}, {selectedOrder.customer.state} - {selectedOrder.customer.pinCode}
              </p>
              <p>
                <strong>Payment:</strong> {selectedOrder.paymentMethod.toUpperCase()} — {selectedOrder.paymentStatus}
              </p>
            </div>

            <div className="border-t border-border pt-3">
              <strong className="text-xs font-mono block mb-2">ORDER ITEMS:</strong>
              {selectedOrder.items.map((i, idx) => (
                <div key={idx} className="flex justify-between text-xs py-1">
                  <span>{i.quantity}x {i.productName}</span>
                  <span className="font-mono">₹{i.price * i.quantity}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-dark text-sm pt-2 border-t border-border mt-2">
                <span>Total</span>
                <span>₹{selectedOrder.total}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <label className="text-xs font-mono text-muted block mb-1">UPDATE STATUS</label>
              <div className="flex gap-2">
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleUpdateOrderStatus(selectedOrder.id, e.target.value as Order['orderStatus'])}
                  className="flex-1 px-3 py-2 bg-surface-elevated border border-border rounded-xl text-xs font-mono"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-md w-full p-6 border border-border shadow-2xl relative space-y-4">
            <h3 className="font-bold text-dark text-lg font-sans">
              Edit Product: {editingProduct.name}
            </h3>

            <div>
              <label className="text-xs font-mono text-muted block mb-1">PRICE (₹)</label>
              <input
                type="number"
                value={editingProduct.price}
                onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-muted block mb-1">STOCK UNITS</label>
              <input
                type="number"
                value={editingProduct.stock}
                onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm font-mono"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-mono text-muted">STOREFRONT VISIBILITY</span>
              <button
                type="button"
                onClick={() => setEditingProduct({ ...editingProduct, active: !editingProduct.active })}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-colors ${
                  editingProduct.active
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-zinc-100 border-border text-muted'
                }`}
              >
                {editingProduct.active ? 'Active (Visible)' : 'Hidden (Admin Only)'}
              </button>
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={() => setEditingProduct(null)}
                className="flex-1 py-2 rounded-xl border border-border text-xs text-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProductEdit}
                className="flex-1 py-2 rounded-xl bg-dark text-white text-xs font-semibold"
              >
                Save Updates
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface rounded-3xl max-w-md w-full p-6 border border-border shadow-2xl relative space-y-4">
            <h3 className="font-bold text-dark text-lg font-sans">
              Add New Product to Catalog
            </h3>

            <div>
              <label className="text-xs font-mono text-muted block mb-1">PRODUCT NAME</label>
              <input
                type="text"
                placeholder="e.g. RiseCore Cable Clip"
                value={newProductForm.name}
                onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-mono text-muted block mb-1">TAGLINE</label>
              <input
                type="text"
                placeholder="Short benefit..."
                value={newProductForm.tagline}
                onChange={(e) => setNewProductForm({ ...newProductForm, tagline: e.target.value })}
                className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-muted block mb-1">PRICE (₹)</label>
                <input
                  type="number"
                  value={newProductForm.price}
                  onChange={(e) => setNewProductForm({ ...newProductForm, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-muted block mb-1">STOCK</label>
                <input
                  type="number"
                  value={newProductForm.stock}
                  onChange={(e) => setNewProductForm({ ...newProductForm, stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-surface-elevated rounded-xl border border-border text-sm font-mono"
                />
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={() => setIsAddProductOpen(false)}
                className="flex-1 py-2 rounded-xl border border-border text-xs text-muted"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProduct}
                className="flex-1 py-2 rounded-xl bg-dark text-white text-xs font-semibold"
              >
                Create Product
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

