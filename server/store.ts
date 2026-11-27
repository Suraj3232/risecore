import fs from 'fs';
import path from 'path';
import type {
  Product,
  Order,
  NewsletterSubscriber,
  ContactSubmission,
  Review,
  StoreSettings,
  UserProfile,
  UserRole,
} from '../src/types/index.js';
import { INITIAL_PRODUCTS } from '../src/data/products.js';
import { supabaseAdmin, isSupabaseAdminConfigured } from './supabase.js';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

const DEFAULT_SETTINGS: StoreSettings = {
  standardShippingFee: 0,
  freeShippingThreshold: 0,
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

function mapProductFromDb(row: any): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline || '',
    description: row.description || '',
    price: row.price,
    originalPrice: row.original_price ?? row.price,
    stock: row.stock ?? 0,
    category: row.category,
    active: Boolean(row.active),
    featured: Boolean(row.featured),
    images: row.images || [],
    components: row.components || [],
    specifications: row.specifications || [],
    inTheBox: row.in_the_box || [],
    compatibilityNotes: row.compatibility_notes || [],
  };
}

function mapOrderFromDb(row: any): Order {
  return {
    id: row.id,
    orderNumber: row.order_number,
    userId: row.user_id || null,
    customer: row.customer,
    items: row.items,
    subtotal: row.subtotal,
    shipping: row.shipping ?? 0,
    discount: row.discount ?? 0,
    total: row.total,
    totalPaise: row.total_paise,
    paymentMethod: row.payment_method,
    paymentStatus: row.payment_status,
    orderStatus: row.order_status,
    razorpayOrderId: row.razorpay_order_id || undefined,
    razorpayPaymentId: row.razorpay_payment_id || undefined,
    trackingNumber: row.tracking_number || undefined,
    createdAt: row.created_at,
  };
}

function mapProfileFromDb(row: any): UserProfile {
  return {
    id: row.id,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

class Store {
  private data: DatabaseSchema;

  constructor() {
    this.data = isSupabaseAdminConfigured ? DEFAULT_DB : this.loadLocal();
  }

  private ensureDirectory() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadLocal(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const content = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(content);
      }
    } catch (err) {
      console.error('Failed to load store.json, using defaults', err);
    }
    return DEFAULT_DB;
  }

  private saveLocal(data: DatabaseSchema) {
    try {
      this.ensureDirectory();
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
      this.data = data;
    } catch (err) {
      console.error('Failed to write store.json', err);
    }
  }

  // --------------------------------------------------------------------------
  // Products
  // --------------------------------------------------------------------------
  async getProducts(): Promise<Product[]> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('products')
        .select('*')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: true });
      if (error) throw new Error(error.message);
      if (data && data.length > 0) return data.map(mapProductFromDb);
    }
    return this.data.products;
  }

  async getProductById(idOrSlug: string): Promise<Product | undefined> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data: byId, error: idErr } = await supabaseAdmin
        .from('products')
        .select('*')
        .eq('id', idOrSlug)
        .maybeSingle();
      if (idErr) throw new Error(idErr.message);
      if (byId) return mapProductFromDb(byId);

      const { data: bySlug, error: slugErr } = await supabaseAdmin
        .from('products')
        .select('*')
        .eq('slug', idOrSlug)
        .maybeSingle();
      if (slugErr) throw new Error(slugErr.message);
      if (bySlug) return mapProductFromDb(bySlug);
      return undefined;
    }
    return this.data.products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const patch: Record<string, any> = {};
      if (updates.name !== undefined) patch.name = updates.name;
      if (updates.slug !== undefined) patch.slug = updates.slug;
      if (updates.tagline !== undefined) patch.tagline = updates.tagline;
      if (updates.description !== undefined) patch.description = updates.description;
      if (updates.price !== undefined) patch.price = updates.price;
      if (updates.originalPrice !== undefined) patch.original_price = updates.originalPrice;
      if (updates.stock !== undefined) patch.stock = updates.stock;
      if (updates.category !== undefined) patch.category = updates.category;
      if (updates.active !== undefined) patch.active = updates.active;
      if (updates.featured !== undefined) patch.featured = updates.featured;
      if (updates.images !== undefined) patch.images = updates.images;
      if (updates.components !== undefined) patch.components = updates.components;
      if (updates.specifications !== undefined) patch.specifications = updates.specifications;
      if (updates.inTheBox !== undefined) patch.in_the_box = updates.inTheBox;
      if (updates.compatibilityNotes !== undefined) patch.compatibility_notes = updates.compatibilityNotes;

      const { data, error } = await supabaseAdmin
        .from('products')
        .update(patch)
        .eq('id', id)
        .select('*')
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data ? mapProductFromDb(data) : null;
    }

    const idx = this.data.products.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    this.data.products[idx] = { ...this.data.products[idx], ...updates };
    this.saveLocal(this.data);
    return this.data.products[idx];
  }

  async addProduct(product: Product): Promise<Product> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('products')
        .insert({
          id: product.id,
          slug: product.slug,
          name: product.name,
          tagline: product.tagline || '',
          description: product.description || '',
          price: product.price,
          original_price: product.originalPrice ?? product.price,
          stock: product.stock ?? 0,
          category: product.category,
          active: product.active ?? true,
          featured: product.featured ?? false,
          images: product.images || [],
          components: product.components || [],
          specifications: product.specifications || [],
          in_the_box: product.inTheBox || [],
          compatibility_notes: product.compatibilityNotes || [],
        })
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return mapProductFromDb(data);
    }

    this.data.products.push(product);
    this.saveLocal(this.data);
    return product;
  }

  async deleteProduct(id: string): Promise<boolean> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { error } = await supabaseAdmin.from('products').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return true;
    }

    const idx = this.data.products.findIndex((p) => p.id === id);
    if (idx === -1) return false;
    this.data.products.splice(idx, 1);
    this.saveLocal(this.data);
    return true;
  }

  // --------------------------------------------------------------------------
  // Orders
  // --------------------------------------------------------------------------
  async getOrders(): Promise<Order[]> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw new Error(error.message);
      return (data || []).map(mapOrderFromDb);
    }

    return [...this.data.orders].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getOrdersByUserId(userId: string): Promise<Order[]> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw new Error(error.message);
      return (data || []).map(mapOrderFromDb);
    }

    return [...this.data.orders]
      .filter((o) => o.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getOrderById(idOrNumber: string): Promise<Order | undefined> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('orders')
        .select('*')
        .or(`id.eq.${idOrNumber},order_number.eq.${idOrNumber}`)
        .limit(1)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data ? mapOrderFromDb(data) : undefined;
    }

    return this.data.orders.find((o) => o.id === idOrNumber || o.orderNumber === idOrNumber);
  }

  async createOrder(order: Order, userId?: string | null): Promise<Order> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('orders')
        .insert({
          id: order.id,
          order_number: order.orderNumber,
          user_id: userId || null,
          customer: order.customer,
          items: order.items,
          subtotal: order.subtotal,
          shipping: order.shipping,
          discount: order.discount,
          total: order.total,
          total_paise: order.totalPaise ?? Math.round(order.total * 100),
          payment_method: order.paymentMethod,
          payment_status: order.paymentStatus,
          order_status: order.orderStatus,
          razorpay_order_id: order.razorpayOrderId || null,
          razorpay_payment_id: order.razorpayPaymentId || null,
          tracking_number: order.trackingNumber || null,
          created_at: order.createdAt,
        })
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return mapOrderFromDb(data);
    }

    this.data.orders.unshift(order);
    this.saveLocal(this.data);
    return order;
  }

  async updateOrderStatus(
    orderId: string,
    status: Order['orderStatus'],
    trackingNumber?: string
  ): Promise<Order | null> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const patch: Record<string, any> = { order_status: status };
      if (trackingNumber) patch.tracking_number = trackingNumber;
      const { data, error } = await supabaseAdmin
        .from('orders')
        .update(patch)
        .eq('id', orderId)
        .select('*')
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data ? mapOrderFromDb(data) : null;
    }

    const order = this.data.orders.find((o) => o.id === orderId);
    if (!order) return null;
    order.orderStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    this.saveLocal(this.data);
    return order;
  }

  async updateOrderPayment(
    orderId: string,
    paymentStatus: Order['paymentStatus'],
    razorpayPaymentId?: string
  ): Promise<Order | null> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const existing = await this.getOrderById(orderId);
      if (!existing) return null;
      const patch: Record<string, any> = { payment_status: paymentStatus };
      if (razorpayPaymentId) patch.razorpay_payment_id = razorpayPaymentId;
      if (paymentStatus === 'completed' && existing.orderStatus === 'pending') {
        patch.order_status = 'confirmed';
      }
      const { data, error } = await supabaseAdmin
        .from('orders')
        .update(patch)
        .eq('id', orderId)
        .select('*')
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data ? mapOrderFromDb(data) : null;
    }

    const order = this.data.orders.find((o) => o.id === orderId);
    if (!order) return null;
    order.paymentStatus = paymentStatus;
    if (razorpayPaymentId) order.razorpayPaymentId = razorpayPaymentId;
    if (paymentStatus === 'completed' && order.orderStatus === 'pending') {
      order.orderStatus = 'confirmed';
    }
    this.saveLocal(this.data);
    return order;
  }

  // --------------------------------------------------------------------------
  // Subscribers & Contacts
  // --------------------------------------------------------------------------
  async addSubscriber(email: string, source: string): Promise<NewsletterSubscriber> {
    const normalized = email.trim().toLowerCase();

    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data: existing } = await supabaseAdmin
        .from('newsletter_subscribers')
        .select('*')
        .eq('email', normalized)
        .maybeSingle();
      if (existing) {
        return {
          id: existing.id,
          email: existing.email,
          subscribedAt: existing.subscribed_at,
          source: existing.source,
        };
      }

      const sub: NewsletterSubscriber = {
        id: `sub_${Date.now()}`,
        email: normalized,
        subscribedAt: new Date().toISOString(),
        source,
      };
      const { error } = await supabaseAdmin.from('newsletter_subscribers').insert({
        id: sub.id,
        email: sub.email,
        source: sub.source,
        subscribed_at: sub.subscribedAt,
      });
      if (error) throw new Error(error.message);
      return sub;
    }

    const existing = this.data.subscribers.find((s) => s.email.toLowerCase() === normalized);
    if (existing) return existing;

    const sub: NewsletterSubscriber = {
      id: `sub_${Date.now()}`,
      email: normalized,
      subscribedAt: new Date().toISOString(),
      source,
    };
    this.data.subscribers.push(sub);
    this.saveLocal(this.data);
    return sub;
  }

  async getSubscribers(): Promise<NewsletterSubscriber[]> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('newsletter_subscribers')
        .select('*')
        .order('subscribed_at', { ascending: false });
      if (error) throw new Error(error.message);
      return (data || []).map((row: any) => ({
        id: row.id,
        email: row.email,
        subscribedAt: row.subscribed_at,
        source: row.source,
      }));
    }
    return this.data.subscribers;
  }

  async addContact(data: Omit<ContactSubmission, 'id' | 'createdAt' | 'status'>): Promise<ContactSubmission> {
    const item: ContactSubmission = {
      ...data,
      id: `cnt_${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };

    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { error } = await supabaseAdmin.from('contact_submissions').insert({
        id: item.id,
        name: item.name,
        email: item.email,
        phone: item.phone || null,
        order_number: item.orderNumber || null,
        subject: item.subject,
        message: item.message,
        status: item.status,
        created_at: item.createdAt,
      });
      if (error) throw new Error(error.message);
      return item;
    }

    this.data.contactSubmissions.unshift(item);
    this.saveLocal(this.data);
    return item;
  }

  async getContacts(): Promise<ContactSubmission[]> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw new Error(error.message);
      return (data || []).map((row: any) => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone || undefined,
        orderNumber: row.order_number || undefined,
        subject: row.subject,
        message: row.message,
        createdAt: row.created_at,
        status: row.status,
      }));
    }
    return this.data.contactSubmissions;
  }

  getReviews(): Review[] {
    return this.data.reviews;
  }

  // --------------------------------------------------------------------------
  // Store Settings
  // --------------------------------------------------------------------------
  async getSettings(): Promise<StoreSettings> {
    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('store_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (data) {
        return {
          standardShippingFee: data.standard_shipping_fee,
          freeShippingThreshold: data.free_shipping_threshold,
          isShippingConfigured: data.is_shipping_configured,
        };
      }
    }
    return this.data.settings || DEFAULT_SETTINGS;
  }

  async updateSettings(updates: Partial<StoreSettings>): Promise<StoreSettings> {
    const current = await this.getSettings();
    const merged: StoreSettings = { ...current, ...updates };

    if (isSupabaseAdminConfigured && supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from('store_settings')
        .upsert(
          {
            id: 1,
            standard_shipping_fee: merged.standardShippingFee,
            free_shipping_threshold: merged.freeShippingThreshold,
            is_shipping_configured: merged.isShippingConfigured,
          },
          { onConflict: 'id' }
        )
        .select('*')
        .single();
      if (error) throw new Error(error.message);
      return {
        standardShippingFee: data.standard_shipping_fee,
        freeShippingThreshold: data.free_shipping_threshold,
        isShippingConfigured: data.is_shipping_configured,
      };
    }

    this.data.settings = merged;
    this.saveLocal(this.data);
    return merged;
  }

  // --------------------------------------------------------------------------
  // User Profiles & Role Management (Supabase Auth + public.profiles)
  // --------------------------------------------------------------------------
  async getProfileById(id: string): Promise<UserProfile | null> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return null;
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapProfileFromDb(data) : null;
  }

  async ensureProfileForAuthUser(id: string, email: string): Promise<UserProfile | null> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return null;
    const existing = await this.getProfileById(id);
    if (existing) return existing;

    const { data, error } = await supabaseAdmin
      .from('profiles')
      .upsert(
        { id, email: email.trim().toLowerCase(), role: 'customer' },
        { onConflict: 'id' }
      )
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return mapProfileFromDb(data);
  }

  async getProfileByEmail(email: string): Promise<UserProfile | null> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return null;
    const normalized = email.trim().toLowerCase();
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('email', normalized)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapProfileFromDb(data) : null;
  }

  async listProfiles(searchQuery?: string): Promise<UserProfile[]> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return [];
    let query = supabaseAdmin
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    const q = searchQuery?.trim().toLowerCase();
    if (q) {
      query = query.ilike('email', `%${q}%`);
    }

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return (data || []).map(mapProfileFromDb);
  }

  async countAdmins(): Promise<number> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return 0;
    const { count, error } = await supabaseAdmin
      .from('profiles')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'admin');
    if (error) throw new Error(error.message);
    return count || 0;
  }

  async updateProfileRole(id: string, role: UserRole): Promise<UserProfile | null> {
    if (!isSupabaseAdminConfigured || !supabaseAdmin) return null;
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .update({ role })
      .eq('id', id)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? mapProfileFromDb(data) : null;
  }
}

export const store = new Store();
