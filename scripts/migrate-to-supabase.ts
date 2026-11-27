import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { supabaseAdmin, isSupabaseAdminConfigured } from '../server/supabase.js';

dotenv.config();

const STORE_FILE = path.resolve(process.cwd(), 'server', 'data', 'store.json');

async function migrate() {
  if (!isSupabaseAdminConfigured || !supabaseAdmin) {
    console.error(
      'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env. Please add your secret key to .env before running migration.'
    );
    process.exit(1);
  }

  if (!fs.existsSync(STORE_FILE)) {
    console.error(`Local store file not found at ${STORE_FILE}`);
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(STORE_FILE, 'utf-8'));

  // 1. Products (non-destructive insert if missing)
  if (Array.isArray(raw.products) && raw.products.length > 0) {
    const productRows = raw.products.map((p: any) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      tagline: p.tagline || '',
      description: p.description || '',
      price: p.price,
      original_price: p.originalPrice ?? p.price,
      stock: p.stock ?? 0,
      category: p.category,
      active: Boolean(p.active),
      featured: Boolean(p.featured),
      images: p.images || [],
      components: p.components || [],
      specifications: p.specifications || [],
      in_the_box: p.inTheBox || [],
      compatibility_notes: p.compatibilityNotes || [],
    }));

    const { error } = await supabaseAdmin
      .from('products')
      .upsert(productRows, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error(`Products migration failed: ${error.message}`);
    console.log(`Migrated/verified ${productRows.length} products.`);
  }

  // 2. Store Settings
  if (raw.settings) {
    const { error } = await supabaseAdmin
      .from('store_settings')
      .upsert(
        {
          id: 1,
          standard_shipping_fee: raw.settings.standardShippingFee ?? 0,
          free_shipping_threshold: raw.settings.freeShippingThreshold ?? 0,
          is_shipping_configured: raw.settings.isShippingConfigured ?? true,
        },
        { onConflict: 'id', ignoreDuplicates: true }
      );
    if (error) throw new Error(`Settings migration failed: ${error.message}`);
    console.log('Migrated/verified store_settings.');
  }

  // 3. Historical Orders
  if (Array.isArray(raw.orders) && raw.orders.length > 0) {
    const orderRows = raw.orders.map((o: any) => ({
      id: o.id,
      order_number: o.orderNumber,
      user_id: null,
      customer: o.customer,
      items: o.items,
      subtotal: o.subtotal,
      shipping: o.shipping ?? 0,
      discount: o.discount ?? 0,
      total: o.total,
      total_paise: o.totalPaise ?? Math.round((o.total || 0) * 100),
      payment_method: o.paymentMethod,
      payment_status: o.paymentStatus,
      order_status: o.orderStatus,
      razorpay_order_id: o.razorpayOrderId || null,
      razorpay_payment_id: o.razorpayPaymentId || null,
      tracking_number: o.trackingNumber || null,
      created_at: o.createdAt || new Date().toISOString(),
    }));

    const { error } = await supabaseAdmin
      .from('orders')
      .upsert(orderRows, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error(`Orders migration failed: ${error.message}`);
    console.log(`Migrated/verified ${orderRows.length} historical orders.`);
  }

  // 4. Newsletter Subscribers
  if (Array.isArray(raw.subscribers) && raw.subscribers.length > 0) {
    const subRows = raw.subscribers.map((s: any) => ({
      id: s.id,
      email: String(s.email).toLowerCase(),
      source: s.source || 'website',
      subscribed_at: s.subscribedAt || new Date().toISOString(),
    }));

    const { error } = await supabaseAdmin
      .from('newsletter_subscribers')
      .upsert(subRows, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error(`Subscribers migration failed: ${error.message}`);
    console.log(`Migrated/verified ${subRows.length} subscribers.`);
  }

  // 5. Contact Submissions
  if (Array.isArray(raw.contactSubmissions) && raw.contactSubmissions.length > 0) {
    const contactRows = raw.contactSubmissions.map((c: any) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone || null,
      order_number: c.orderNumber || null,
      subject: c.subject || 'General Inquiry',
      message: c.message,
      status: c.status || 'new',
      created_at: c.createdAt || new Date().toISOString(),
    }));

    const { error } = await supabaseAdmin
      .from('contact_submissions')
      .upsert(contactRows, { onConflict: 'id', ignoreDuplicates: true });
    if (error) throw new Error(`Contacts migration failed: ${error.message}`);
    console.log(`Migrated/verified ${contactRows.length} contact submissions.`);
  }

  console.log('Supabase migration completed successfully without overwriting existing data.');
}

migrate().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
