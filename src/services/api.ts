import { Product, Order, CustomerDetails, StoreSettings } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

const API_BASE = '/api';

export const apiService = {
  // Store Settings (Shipping, etc.)
  async getSettings(): Promise<StoreSettings> {
    try {
      const res = await fetch(`${API_BASE}/settings`);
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
    const res = await fetch(`${API_BASE}/admin/settings`, {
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
      const res = await fetch(`${API_BASE}/products`);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data: Product[] = await res.json();
      return data.filter((p) => p.active);
    } catch {
      // Fallback to active initial products if backend is cold/mock
      return INITIAL_PRODUCTS.filter((p) => p.active);
    }
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    try {
      const res = await fetch(`${API_BASE}/products/${slug}`);
      if (!res.ok) throw new Error('Product not found');
      const prod: Product = await res.json();
      return prod.active ? prod : undefined;
    } catch {
      return INITIAL_PRODUCTS.find((p) => p.active && p.slug === slug);
    }
  },

  // Orders
  async createOrder(orderData: {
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
  }): Promise<Order> {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Failed to create order' }));
      throw new Error(err.message || 'Failed to place order');
    }

    return await res.json();
  },

  // Razorpay
  async createRazorpayOrder(amount: number, receiptId: string, orderId?: string): Promise<{
    id: string;
    currency: string;
    amount: number;
    keyId: string;
    isTestMode: boolean;
  }> {
    const res = await fetch(`${API_BASE}/payment/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, receipt: receiptId, orderId }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ message: 'Payment gateway error' }));
      throw new Error(err.message || 'Unable to initialize Razorpay payment');
    }

    return await res.json();
  },

  async verifyRazorpayPayment(payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    orderId: string;
  }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/payment/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
    const res = await fetch(`${API_BASE}/newsletter`, {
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
    const res = await fetch(`${API_BASE}/contact`, {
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

