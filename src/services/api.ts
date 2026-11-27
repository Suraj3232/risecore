import { Product, Order, CustomerDetails, StoreSettings, UserProfile, UserRole } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

const RAW_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
export const API_BASE = RAW_BASE ? `${RAW_BASE}/api` : '/api';

export function apiUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE}${normalized}`;
}

export const apiService = {
  // Store Settings (Shipping, etc.)
  async getSettings(): Promise<StoreSettings> {
    try {
      const res = await fetch(apiUrl('/settings'));
      if (!res.ok) throw new Error('Failed to fetch settings');
      return await res.json();
    } catch {
      return {
        standardShippingFee: 0,
        freeShippingThreshold: 0,
        isShippingConfigured: true,
      };
    }
  },

  async updateSettings(settings: Partial<StoreSettings>, token: string): Promise<StoreSettings> {
    const res = await fetch(apiUrl('/admin/settings'), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error('Failed to update store settings');
    return await res.json();
  },

  // Products
  async getProducts(): Promise<Product[]> {
    try {
      const res = await fetch(apiUrl('/products'));
      if (!res.ok) throw new Error('Failed to fetch products');
      const data: Product[] = await res.json();
      return data.filter((p) => p.active);
    } catch {
      return INITIAL_PRODUCTS.filter((p) => p.active);
    }
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    try {
      const res = await fetch(apiUrl(`/products/${slug}`));
      if (!res.ok) throw new Error('Product not found');
      const prod: Product = await res.json();
      return prod.active ? prod : undefined;
    } catch {
      return INITIAL_PRODUCTS.find((p) => p.active && p.slug === slug);
    }
  },

  // Admin User Role Management
  async getAdminUsers(token: string, searchQuery?: string): Promise<UserProfile[]> {
    const qs = searchQuery ? `?q=${encodeURIComponent(searchQuery.trim())}` : '';
    const res = await fetch(apiUrl(`/admin/users${qs}`), {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to load users' }));
      throw new Error(err.message || 'Failed to load users');
    }
    return await res.json();
  },

  async updateUserRole(
    email: string,
    role: UserRole,
    token: string
  ): Promise<{ success: boolean; user: UserProfile; message: string }> {
    const res = await fetch(apiUrl('/admin/users/role'), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email, role }),
    });
    const data = await res.json().catch(() => ({ message: 'Failed to update role' }));
    if (!res.ok) {
      throw new Error(data.message || 'Failed to update user role');
    }
    return data;
  },

  // Orders
  async createOrder(
    orderData: {
      customer: CustomerDetails;
      items: {
        productId: string;
        productName: string;
        price: number;
        quantity: number;
        imageUrl: string;
      }[];
      subtotal: number;
      shipping: number;
      discount: number;
      total: number;
      paymentMethod: 'cod' | 'razorpay';
    },
    accessToken?: string
  ): Promise<Order> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    const res = await fetch(apiUrl('/orders'), {
      method: 'POST',
      headers,
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const rawText = await res.text().catch(() => '');
      let parsedMsg = '';
      try {
        const parsed = JSON.parse(rawText);
        parsedMsg = parsed?.message || parsed?.error || '';
      } catch {
        // Non-JSON error (e.g. HTTP 404/500 gateway error)
      }
      throw new Error(
        parsedMsg || `Order request failed (HTTP ${res.status}). Please try again or contact support.`
      );
    }

    return await res.json();
  },

  async getMyOrders(accessToken: string): Promise<Order[]> {
    const res = await fetch(apiUrl('/orders/my'), {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to load orders' }));
      throw new Error(err.message || 'Failed to load your order history');
    }
    return await res.json();
  },

  // Razorpay
  async createRazorpayOrder(
    amount: number,
    receiptId: string,
    orderId?: string,
    accessToken?: string
  ): Promise<{
    id: string;
    currency: string;
    amount: number;
    keyId: string;
    isTestMode: boolean;
  }> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

    const res = await fetch(apiUrl('/payment/create-order'), {
      method: 'POST',
      headers,
      body: JSON.stringify({ amount, receipt: receiptId, orderId }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Payment gateway error' }));
      throw new Error(err.message || 'Unable to initialize Razorpay payment');
    }

    return await res.json();
  },

  async verifyRazorpayPayment(
    payload: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
      orderId: string;
    },
    accessToken?: string
  ): Promise<{ success: boolean; message: string }> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

    const res = await fetch(apiUrl('/payment/verify'), {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Verification failed' }));
      throw new Error(err.message || 'Payment signature verification failed');
    }

    return await res.json();
  },

  // Newsletter
  async subscribeNewsletter(email: string, source = 'homepage'): Promise<{ success: boolean; message: string }> {
    const res = await fetch(apiUrl('/newsletter'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, source }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Subscription failed' }));
      throw new Error(err.message || 'Unable to subscribe');
    }

    return await res.json();
  },

  // Contact
  async submitContact(data: {
    name: string;
    email: string;
    phone?: string;
    orderNumber?: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(apiUrl('/contact'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to send message' }));
      throw new Error(err.message || 'Submission failed');
    }

    return await res.json();
  },
};
