import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { store } from './store.js';
import type { Order, Product, UserRole } from '../src/types/index.js';
import { supabaseAdmin, isSupabaseAdminConfigured } from './supabase.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security and CORS
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Razorpay Credentials (configured strictly via environment variables when ready)
const RAZORPAY_KEY_ID = (process.env.RAZORPAY_KEY_ID || '').trim();
const RAZORPAY_KEY_SECRET = (process.env.RAZORPAY_KEY_SECRET || '').trim();
const IS_PRODUCTION_RAZORPAY = Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET);

// Legacy Admin Migration Flag (kept only while migrating to Supabase Auth)
const ENABLE_LEGACY_ADMIN = process.env.ENABLE_LEGACY_ADMIN === 'true';

interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  isLegacy?: boolean;
}

interface AuthRequest extends Request {
  authUser?: AuthUser;
}

/**
 * Verifies a Bearer Supabase JWT token on the server and resolves the authoritative
 * user role directly from public.profiles in PostgreSQL.
 */
async function resolveSupabaseUserFromRequest(req: Request): Promise<AuthUser | null> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1]?.trim();
  if (!token) return null;

  if (isSupabaseAdminConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin.auth.getUser(token);
      if (!error && data?.user && data.user.email) {
        const profile = await store.ensureProfileForAuthUser(data.user.id, data.user.email);
        if (profile) {
          return {
            id: profile.id,
            email: profile.email,
            role: profile.role,
          };
        }
      }
    } catch (err) {
      console.warn('[Auth] Failed Supabase token lookup:', err);
    }
  }

  return null;
}

/**
 * Legacy HMAC verification helper (active ONLY when ENABLE_LEGACY_ADMIN=true and env vars exist).
 */
function verifyLegacyAdminToken(token: string): AuthUser | null {
  if (!ENABLE_LEGACY_ADMIN) return null;
  const adminEmail = process.env.ADMIN_EMAIL;
  const jwtSecret = process.env.ADMIN_JWT_SECRET;
  if (!adminEmail || !jwtSecret) return null;

  const expectedToken = crypto
    .createHmac('sha256', jwtSecret)
    .update(`${adminEmail}:admin`)
    .digest('hex');

  if (token === expectedToken) {
    return { id: 'legacy-admin', email: adminEmail, role: 'admin', isLegacy: true };
  }
  return null;
}

// Middleware: Require Authenticated User (Customer or Admin)
const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Please sign in or register to continue.' });
      return;
    }

    const token = authHeader.split(' ')[1]?.trim();
    if (!token) {
      res.status(401).json({ message: 'Unauthorized: Missing access token.' });
      return;
    }

    const supaUser = await resolveSupabaseUserFromRequest(req);
    if (supaUser) {
      req.authUser = supaUser;
      next();
      return;
    }

    const legacyUser = verifyLegacyAdminToken(token);
    if (legacyUser) {
      req.authUser = legacyUser;
      next();
      return;
    }

    if (!isSupabaseAdminConfigured && (process.env.VERCEL || process.env.NODE_ENV === 'production')) {
      res.status(503).json({
        message: 'Server configuration incomplete: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.',
      });
      return;
    }

    res.status(401).json({ message: 'Unauthorized: Invalid or expired session token.' });
  } catch (err: any) {
    console.error('[Auth] requireAuth error:', err);
    res.status(500).json({ message: 'Authentication verification failed.' });
  }
};

// Middleware: Require Authenticated Admin (Supabase JWT + profiles.role === 'admin')
const requireAdmin = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ message: 'Unauthorized: Authentication required.' });
      return;
    }

    const token = authHeader.split(' ')[1]?.trim();
    if (!token) {
      res.status(401).json({ message: 'Unauthorized: Missing access token.' });
      return;
    }

    const supaUser = await resolveSupabaseUserFromRequest(req);
    if (supaUser) {
      if (supaUser.role !== 'admin') {
        res.status(403).json({ message: 'Forbidden: Administrator privileges required.' });
        return;
      }
      req.authUser = supaUser;
      next();
      return;
    }

    const legacyUser = verifyLegacyAdminToken(token);
    if (legacyUser) {
      req.authUser = legacyUser;
      next();
      return;
    }

    res.status(401).json({ message: 'Unauthorized: Invalid or expired session token.' });
  } catch (err: any) {
    console.error('[Auth] requireAdmin error:', err);
    res.status(500).json({ message: 'Authentication verification failed.' });
  }
};

// --------------------------------------------------------------------------
// 0. HEALTH & AUTH IDENTITY ENDPOINTS
// --------------------------------------------------------------------------

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    supabaseConfigured: isSupabaseAdminConfigured,
    storageMode: isSupabaseAdminConfigured ? 'supabase_postgres' : 'local_json',
  });
});

app.get('/api/auth/me', async (req: Request, res: Response) => {
  try {
    const supaUser = await resolveSupabaseUserFromRequest(req);
    if (!supaUser) {
      res.status(401).json({ message: 'Not authenticated.' });
      return;
    }
    const profile = await store.getProfileById(supaUser.id);
    res.json(profile || supaUser);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Unable to fetch user profile.' });
  }
});

// --------------------------------------------------------------------------
// 1. PRODUCTS & SETTINGS API
// --------------------------------------------------------------------------

app.get('/api/settings', async (_req: Request, res: Response) => {
  try {
    res.json(await store.getSettings());
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load settings' });
  }
});

app.patch('/api/admin/settings', requireAdmin, async (req: Request, res: Response) => {
  try {
    const updated = await store.updateSettings(req.body);
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to update settings' });
  }
});

app.get('/api/products', async (_req: Request, res: Response) => {
  try {
    const all = await store.getProducts();
    res.json(all.filter((p) => p.active));
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load products' });
  }
});

app.get('/api/admin/products', requireAdmin, async (_req: Request, res: Response) => {
  try {
    res.json(await store.getProducts());
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load admin products' });
  }
});

function paramStr(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] || '' : value || '';
}

app.get('/api/products/:slug', async (req: Request, res: Response) => {
  try {
    const product = await store.getProductById(paramStr(req.params.slug));
    if (!product || !product.active) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to fetch product' });
  }
});

app.put('/api/products/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const updated = await store.updateProduct(paramStr(req.params.id), req.body);
    if (!updated) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to update product' });
  }
});

app.post('/api/products', requireAdmin, async (req: Request, res: Response) => {
  try {
    const newProduct: Product = {
      ...req.body,
      id: req.body.id || `rc-prod-${Date.now()}`,
      slug: req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };
    const created = await store.addProduct(newProduct);
    res.status(201).json(created);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to create product' });
  }
});

app.delete('/api/products/:id', requireAdmin, async (req: Request, res: Response) => {
  try {
    const ok = await store.deleteProduct(paramStr(req.params.id));
    if (!ok) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to delete product' });
  }
});

// --------------------------------------------------------------------------
// 2. ORDERS API
// --------------------------------------------------------------------------

app.post('/api/orders', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { customer, items, paymentMethod } = req.body;

    if (!customer || !customer.fullName || !customer.phone || !customer.address) {
      res.status(400).json({ message: 'Incomplete customer details.' });
      return;
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ message: 'Cart items cannot be empty.' });
      return;
    }

    // Authoritative Backend Price Calculation in Paise (safe integer arithmetic)
    // Never trust client-sent prices or totals!
    let subtotalPaise = 0;
    const verifiedItems: Order['items'] = [];

    for (const item of items) {
      const product = await store.getProductById(item.productId);
      if (!product || !product.active) {
        res.status(400).json({ message: `Product '${item.productName || item.productId}' is not available.` });
        return;
      }

      const qty = Math.max(1, Math.floor(Number(item.quantity) || 1));
      if (product.stock < qty) {
        res.status(400).json({ message: `Insufficient stock for ${product.name}. Available: ${product.stock}` });
        return;
      }

      const unitPricePaise = Math.round(product.price * 100); // e.g. 34900 paise for ₹349
      const lineTotalPaise = unitPricePaise * qty;
      subtotalPaise += lineTotalPaise;

      verifiedItems.push({
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: qty,
        imageUrl: product.images[0]?.url || item.imageUrl || '',
      });
    }

    // Shipping calculation from authoritative store settings (RiseCore stand always ships FREE)
    const settings = await store.getSettings();
    const freeThresholdPaise = Math.round(settings.freeShippingThreshold * 100);
    const standardShippingPaise = Math.round(settings.standardShippingFee * 100);
    const isStandFreeShipping = verifiedItems.every((i) => i.productId === 'risecore-phone-stand');
    const shippingPaise =
      isStandFreeShipping || standardShippingPaise <= 0 || subtotalPaise >= freeThresholdPaise
        ? 0
        : standardShippingPaise;
    const discountPaise = 0;
    const totalPaise = subtotalPaise + shippingPaise - discountPaise;

    const orderNumber = `RC-${Math.floor(100000 + Math.random() * 900000)}`;
    const orderId = `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    const orderUserId = req.authUser && !req.authUser.isLegacy ? req.authUser.id : null;
    const newOrder: Order = {
      id: orderId,
      orderNumber,
      userId: orderUserId,
      customer,
      items: verifiedItems,
      subtotal: subtotalPaise / 100,
      shipping: shippingPaise / 100,
      discount: discountPaise / 100,
      total: totalPaise / 100,
      totalPaise,
      paymentMethod,
      paymentStatus: 'pending',
      orderStatus: paymentMethod === 'cod' ? 'confirmed' : 'pending',
      createdAt: new Date().toISOString(),
    };

    const saved = await store.createOrder(newOrder, orderUserId);
    res.status(201).json(saved);
  } catch (err: any) {
    console.error('Order creation error:', err);
    res.status(500).json({ message: err.message || 'Failed to create order' });
  }
});

// Customer's own order history (strictly filtered by verified authUser.id)
app.get('/api/orders/my', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    if (!req.authUser || req.authUser.isLegacy) {
      res.json([]);
      return;
    }
    const orders = await store.getOrdersByUserId(req.authUser.id);
    res.json(orders);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load your orders' });
  }
});

// Single order lookup: allowed only for the order owner or an admin
app.get('/api/orders/:id', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const order = await store.getOrderById(paramStr(req.params.id));
    if (!order) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }

    const isOwner = Boolean(order.userId && req.authUser?.id === order.userId);
    const isOrderAdmin = req.authUser?.role === 'admin';
    if (!isOwner && !isOrderAdmin) {
      res.status(403).json({ message: 'Forbidden: You are not authorized to view this order.' });
      return;
    }

    res.json(order);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load order' });
  }
});

app.get('/api/admin/orders', requireAdmin, async (_req: Request, res: Response) => {
  try {
    res.json(await store.getOrders());
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load orders' });
  }
});

app.patch('/api/orders/:id/status', requireAdmin, async (req: Request, res: Response) => {
  try {
    const { status, trackingNumber } = req.body;
    const updated = await store.updateOrderStatus(paramStr(req.params.id), status, trackingNumber);
    if (!updated) {
      res.status(404).json({ message: 'Order not found' });
      return;
    }
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to update order status' });
  }
});

// --------------------------------------------------------------------------
// 3. PAYMENT & RAZORPAY INTEGRATION
// --------------------------------------------------------------------------

app.post('/api/payment/create-order', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { orderId, amount, receipt } = req.body;

    let amountInPaise: number;
    let verifiedReceipt = receipt;

    if (orderId) {
      const order = await store.getOrderById(orderId);
      if (!order) {
        res.status(404).json({ message: 'Referenced order not found' });
        return;
      }
      const isOwner = Boolean(order.userId && req.authUser?.id === order.userId);
      if (!isOwner && req.authUser?.role !== 'admin') {
        res.status(403).json({ message: 'Forbidden: Cannot initialize payment for another user order.' });
        return;
      }
      amountInPaise = order.totalPaise || Math.round(order.total * 100);
      verifiedReceipt = order.orderNumber || receipt || `rc_${order.id}`;
    } else if (amount) {
      amountInPaise = Math.round(Number(amount) * 100);
      verifiedReceipt = receipt || `rc_rcpt_${Date.now()}`;
    } else {
      res.status(400).json({ message: 'orderId or amount required' });
      return;
    }

    if (IS_PRODUCTION_RAZORPAY && !RAZORPAY_KEY_ID.includes('demo')) {
      try {
        const basicAuth = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
        const response = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Basic ${basicAuth}`,
          },
          body: JSON.stringify({
            amount: amountInPaise,
            currency: 'INR',
            receipt: verifiedReceipt,
            payment_capture: 1,
          }),
        });

        if (response.ok) {
          const rzpOrder = await response.json();
          res.json({
            id: rzpOrder.id,
            currency: rzpOrder.currency,
            amount: rzpOrder.amount,
            keyId: RAZORPAY_KEY_ID,
            isTestMode: false,
          });
          return;
        } else {
          console.warn('[Razorpay] Gateway returned non-200, activating safe test mode checkout.');
        }
      } catch (fetchErr) {
        console.warn('[Razorpay] Network connection error, activating safe test mode checkout.');
      }
    }

    const mockRzpOrderId = `order_test_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    res.json({
      id: mockRzpOrderId,
      currency: 'INR',
      amount: amountInPaise,
      keyId: RAZORPAY_KEY_ID,
      isTestMode: true,
    });
  } catch (err: any) {
    console.error('Razorpay create-order error:', err);
    res.status(500).json({ message: err.message || 'Payment initialization error' });
  }
});

app.post('/api/payment/verify', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400).json({ success: false, message: 'Missing payment signature verification fields.' });
      return;
    }

    if (orderId) {
      const order = await store.getOrderById(orderId);
      if (!order) {
        res.status(404).json({ success: false, message: 'Order not found.' });
        return;
      }
      const isOwner = Boolean(order.userId && req.authUser?.id === order.userId);
      if (!isOwner && req.authUser?.role !== 'admin') {
        res.status(403).json({ success: false, message: 'Forbidden: Cannot verify payment for another user order.' });
        return;
      }
    }

    if (razorpay_order_id.startsWith('order_test_')) {
      await store.updateOrderPayment(orderId, 'completed', razorpay_payment_id);
      res.json({ success: true, message: 'Test payment verified successfully.' });
      return;
    }

    const generatedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (generatedSignature !== razorpay_signature) {
      await store.updateOrderPayment(orderId, 'failed');
      res.status(400).json({ success: false, message: 'Invalid payment signature. Payment rejected.' });
      return;
    }

    await store.updateOrderPayment(orderId, 'completed', razorpay_payment_id);
    res.json({ success: true, message: 'Payment verified and order confirmed.' });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || 'Payment verification error' });
  }
});

// --------------------------------------------------------------------------
// 4. NEWSLETTER & CONTACT
// --------------------------------------------------------------------------

app.post('/api/newsletter', async (req: Request, res: Response) => {
  try {
    const { email, source } = req.body;
    if (!email || !email.includes('@')) {
      res.status(400).json({ message: 'Please provide a valid email address.' });
      return;
    }
    const sub = await store.addSubscriber(email, source || 'website');
    res.json({ success: true, subscriber: sub, message: 'Subscribed successfully.' });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Subscription failed.' });
  }
});

app.get('/api/admin/subscribers', requireAdmin, async (_req: Request, res: Response) => {
  try {
    res.json(await store.getSubscribers());
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load subscribers' });
  }
});

app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, orderNumber, subject, message } = req.body;
    if (!name || !email || !message) {
      res.status(400).json({ message: 'Name, email, and message are required.' });
      return;
    }
    const item = await store.addContact({
      name,
      email,
      phone,
      orderNumber,
      subject: subject || 'General Inquiry',
      message,
    });
    res.json({ success: true, message: 'Thank you. We will respond within 24 business hours.', id: item.id });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to submit inquiry' });
  }
});

app.get('/api/admin/contacts', requireAdmin, async (_req: Request, res: Response) => {
  try {
    res.json(await store.getContacts());
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to load inquiries' });
  }
});

// --------------------------------------------------------------------------
// 5. ADMIN USER & ROLE MANAGEMENT (SUPABASE PROFILES)
// --------------------------------------------------------------------------

app.get('/api/admin/users', requireAdmin, async (req: Request, res: Response) => {
  try {
    if (!isSupabaseAdminConfigured) {
      res.status(503).json({
        message: 'Supabase service-role configuration is missing on the backend.',
      });
      return;
    }
    const search = typeof req.query.q === 'string' ? req.query.q : undefined;
    const users = await store.listProfiles(search);
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to list registered users.' });
  }
});

app.patch('/api/admin/users/role', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    if (!isSupabaseAdminConfigured) {
      res.status(503).json({
        message: 'Supabase service-role configuration is missing on the backend.',
      });
      return;
    }

    const { email, role } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      res.status(400).json({ message: 'Please provide a valid email address.' });
      return;
    }

    if (role !== 'admin' && role !== 'customer') {
      res.status(400).json({ message: "Role must be either 'admin' or 'customer'." });
      return;
    }

    const targetProfile = await store.getProfileByEmail(normalizedEmail);
    if (!targetProfile) {
      res.status(404).json({
        message: `No registered account found for '${normalizedEmail}'. The user must register first.`,
      });
      return;
    }

    // Prevent self-demotion by the currently signed-in administrator
    if (req.authUser && !req.authUser.isLegacy && targetProfile.id === req.authUser.id && role === 'customer') {
      res.status(400).json({
        message: 'You cannot demote your own administrator account.',
      });
      return;
    }

    // Prevent demoting the last remaining administrator
    if (targetProfile.role === 'admin' && role === 'customer') {
      const adminCount = await store.countAdmins();
      if (adminCount <= 1) {
        res.status(400).json({
          message: 'Cannot demote the last remaining administrator account.',
        });
        return;
      }
    }

    const updated = await store.updateProfileRole(targetProfile.id, role);
    res.json({
      success: true,
      user: updated,
      message: `${updated?.email} is now assigned the '${role}' role.`,
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message || 'Failed to update user role.' });
  }
});

// --------------------------------------------------------------------------
// 6. LEGACY ADMIN FALLBACK LOGIN (DISABLED UNLESS ENABLE_LEGACY_ADMIN=true)
// --------------------------------------------------------------------------

app.post('/api/admin/login', (req: Request, res: Response) => {
  if (!ENABLE_LEGACY_ADMIN) {
    res.status(410).json({
      success: false,
      message: 'Legacy admin login is disabled. Please sign in with Supabase Auth.',
    });
    return;
  }

  const { email, password } = req.body;
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
  const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET;

  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_JWT_SECRET) {
    res.status(503).json({ success: false, message: 'Legacy admin credentials are not configured.' });
    return;
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = crypto
      .createHmac('sha256', ADMIN_JWT_SECRET)
      .update(`${ADMIN_EMAIL}:admin`)
      .digest('hex');

    res.json({
      success: true,
      email: ADMIN_EMAIL,
      role: 'admin',
      token,
    });
    return;
  }

  res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
});

// Start local HTTP server outside Vercel serverless runtime
if (!process.env.VERCEL && process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[RiseCore API] Server running on http://localhost:${PORT}`);
    console.log(`[RiseCore API] Storage Mode: ${isSupabaseAdminConfigured ? 'SUPABASE POSTGRES' : 'LOCAL JSON FALLBACK'}`);
    console.log(`[RiseCore API] Razorpay Mode: ${IS_PRODUCTION_RAZORPAY ? 'PRODUCTION' : 'TEST/DEV SIMULATION'}`);
  });
}

export default app;
