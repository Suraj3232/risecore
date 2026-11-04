import fs from 'fs';
import path from 'path';
import { Product, Order, NewsletterSubscriber, ContactSubmission, Review, StoreSettings } from '../src/types';
import { INITIAL_PRODUCTS } from '../src/data/products';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

const DEFAULT_SETTINGS: StoreSettings = {
  standardShippingFee: 49,
  freeShippingThreshold: 499,
  isShippingConfigured: true,
};

interface DatabaseSchema {
  products: Product[];
  orders: Order[];
  subscribers: NewsletterSubscriber[];
  contactSubmissions: ContactSubmission[];
  reviews: Review[];
  settings?: StoreSettings;
}

const DEFAULT_DB: DatabaseSchema = {
  products: INITIAL_PRODUCTS,
  settings: DEFAULT_SETTINGS,
  orders: [
    {
      id: 'ord_demo_101',
      orderNumber: 'RC-94821',
      customer: {
        fullName: 'Arjun Mehta',
        email: 'arjun.mehta@example.com',
        phone: '+91 98201 12345',
        address: 'Flat 402, Green Glen Layout, Bellandur',
        city: 'Bengaluru',
        state: 'Karnataka',
        pinCode: '560103',
      },
      items: [
        {
          productId: 'risecore-phone-stand',
          productName: 'RiseCore Travel Phone Stand',
          price: 999,
          quantity: 1,
          imageUrl: '/images/products/risecore-main.svg',
        },
      ],
      subtotal: 999,
      shipping: 0,
      discount: 0,
      total: 999,
      paymentMethod: 'razorpay',
      paymentStatus: 'completed',
      orderStatus: 'shipped',
      razorpayOrderId: 'order_test_9981a',
      razorpayPaymentId: 'pay_test_9981b',
      createdAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
      trackingNumber: 'DEL-IND-8819201',
    },
    {
      id: 'ord_demo_102',
      orderNumber: 'RC-94822',
      customer: {
        fullName: 'Sneha Rao',
        email: 'sneha.rao@example.com',
        phone: '+91 98450 67890',
        address: 'B-12, Koregaon Park Plaza, Lane 7',
        city: 'Pune',
        state: 'Maharashtra',
        pinCode: '411001',
      },
      items: [
        {
          productId: 'risecore-voyager-bundle',
          productName: 'RiseCore Voyager Travel Kit',
          price: 1299,
          quantity: 1,
          imageUrl: '/images/products/risecore-bundle.svg',
        },
      ],
      subtotal: 1299,
      shipping: 0,
      discount: 0,
      total: 1299,
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      orderStatus: 'confirmed',
      createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    },
  ],
  subscribers: [
    {
      id: 'sub-1',
      email: 'traveler.rahul@gmail.com',
      subscribedAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
      source: 'hero_newsletter',
    },
  ],
  contactSubmissions: [
    {
      id: 'cont-1',
      name: 'Karan Sharma',
      email: 'karan.s@gmail.com',
      phone: '+91 99201 55432',
      subject: 'Fitment inquiry for KSRTC Airavat Club Class',
      message: 'Does RiseCore fit the curved AC louvers on KSRTC Airavat multi-axle buses?',
      createdAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
      status: 'replied',
    },
  ],
  reviews: [],
};

class Store {
  private data: DatabaseSchema;

  constructor() {
    this.ensureDirectory();
    this.data = this.load();
  }

  private ensureDirectory() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private load(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(content);
      }
    } catch (err) {
      console.error('Failed to load store.json, using defaults', err);
    }
    this.save(DEFAULT_DB);
    return DEFAULT_DB;
  }

  private save(data: DatabaseSchema) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
      this.data = data;
    } catch (err) {
      console.error('Failed to write store.json', err);
    }
  }

  // Products
  getProducts(): Product[] {
    return this.data.products;
  }

  getProductById(id: string): Product | undefined {
    return this.data.products.find((p) => p.id === id || p.slug === id);
  }

  updateProduct(id: string, updates: Partial<Product>): Product | null {
    const idx = this.data.products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    this.data.products[idx] = { ...this.data.products[idx], ...updates };
    this.save(this.data);
    return this.data.products[idx];
  }

  addProduct(product: Product): Product {
    this.data.products.push(product);
    this.save(this.data);
    return product;
  }

  deleteProduct(id: string): boolean {
    const idx = this.data.products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    this.data.products.splice(idx, 1);
    this.save(this.data);
    return true;
  }

  // Orders
  getOrders(): Order[] {
    return this.data.orders.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getOrderById(id: string): Order | undefined {
    return this.data.orders.find((o) => o.id === id || o.orderNumber === id);
  }

  createOrder(order: Order): Order {
    this.data.orders.unshift(order);
    this.save(this.data);
    return order;
  }

  updateOrderStatus(orderId: string, status: Order['orderStatus'], trackingNumber?: string): Order | null {
    const order = this.data.orders.find((o) => o.id === orderId);
    if (!order) return null;
    order.orderStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    this.save(this.data);
    return order;
  }

  updateOrderPayment(orderId: string, paymentStatus: Order['paymentStatus'], razorpayPaymentId?: string): Order | null {
    const order = this.data.orders.find((o) => o.id === orderId);
    if (!order) return null;
    order.paymentStatus = paymentStatus;
    if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
    if (paymentStatus === 'completed' && order.orderStatus === 'pending') {
      order.orderStatus = 'confirmed';
    }
    this.save(this.data);
    return order;
  }

  // Subscribers
  addSubscriber(email: string, source: string): NewsletterSubscriber {
    const existing = this.data.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (existing) return existing;

    const sub: NewsletterSubscriber = {
      id: `sub_${Date.now()}`,
      email: email.toLowerCase(),
      subscribedAt: new Date().toISOString(),
      source,
    };
    this.data.subscribers.push(sub);
    this.save(this.data);
    return sub;
  }

  getSubscribers(): NewsletterSubscriber[] {
    return this.data.subscribers;
  }

  // Contact
  addContact(data: Omit<ContactSubmission, 'id' | 'createdAt' | 'status'>): ContactSubmission {
    const item: ContactSubmission = {
      ...data,
      id: `cnt_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    this.data.contactSubmissions.unshift(item);
    this.save(this.data);
    return item;
  }

  getContacts(): ContactSubmission[] {
    return this.data.contactSubmissions;
  }

  // Reviews
  getReviews(): Review[] {
    return this.data.reviews;
  }

  // Settings
  getSettings(): StoreSettings {
    return this.data.settings || DEFAULT_SETTINGS;
  }

  updateSettings(updates: Partial<StoreSettings>): StoreSettings {
    this.data.settings = { ...this.getSettings(), ...updates };
    this.save(this.data);
    return this.data.settings;
  }
}

export const store = new Store();

