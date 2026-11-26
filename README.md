# RiseCore — Premium Sleeper Bus Travel Phone Stand E-Commerce Platform

A production-quality, conversion-focused DTC e-commerce website for **RiseCore**, an adjustable travel phone stand engineered specifically for sleeper buses in India.

Inspired by the design philosophies of **Apple, Nothing, Peak Design, and Linear**: minimalist, spacious, high-contrast, clean typography, interactive 3D anatomy visualization, and an uncompromised checkout experience.

---

## 🚀 Key Features

### 1. Brand & Design System
- **Minimalist Aesthetic:** Styled with `#F7F7F5` primary background, `#FFFFFF` surface cards, `#111111` dark hero sections, `#666666` secondary muted text, and vibrant `#C8FF00` lime accent.
- **Typography:** Modern clean sans-serif (Inter) combined with JetBrains Mono for technical specifications.
- **Micro-Interactions & Motion:** Interactive 3D component anatomy explorer, tilt angle slider (~15° recline bias), 360° omni-pivot visualization, and image zoom inspector.
- **Responsive & Mobile-First:** Designed for iPhone, Android, tablets, and desktops with sticky navigation, touch-friendly controls, and sticky purchase bar on scroll.

### 2. Complete Storefront Pages
- **Homepage (`/`):**
  - Announcement bar (dismissable, free shipping notice, no fake timers)
  - Sticky glassmorphic navbar with live cart counter and search modal
  - Cinematic dark hero section with interactive 3D render and 15° recline angle indicator
  - "Long journeys deserve better" Problem vs. Solution contrast cards
  - Precision Product Showcase with 6-angle interactive gallery and zoom modal
  - 6 Key Features grid (Snap-On Mounting, 15° Tilt, 360° Swivel, ~175g Portability, Hands-Free, Vibration Damped)
  - 3-Step How It Works visual guide with honest compatibility advisory
  - Traditional phone holding vs. RiseCore side-by-side comparison matrix
  - Product Purchase Card with official ₹349 price, Free Delivery badge, finish selector, and quantity controls
  - Sleeper bus lifestyle showcase (Bangalore-Mumbai, Mumbai-Goa, Delhi-Manali routes)
  - Verified commuter feedback section (strictly authentic; no fake testimonials)
  - Searchable FAQ accordion with bus vent compatibility guide
  - Newsletter subscription connected to backend API
  - Comprehensive footer with India-specific currency (₹), policies, and social links
- **Product Details (`/product/:slug`):**
  - High-resolution gallery with thumbnail switcher and full-screen zoom
  - In stock badge, quantity selector, Add to Cart, Buy Now
  - Sticky bottom purchase bar on scroll
  - Tabbed technical specifications, compatibility notes, box contents, and installation steps
  - Interactive 3D angle and exploded anatomy inspection widget
  - Related travel accessories and gear recommendations
- **Shop (`/shop`):**
  - Filter by category (Stands, Cases, Voyager Bundles)
  - Search filter by title and keywords
  - Quick View modal
  - Add to Cart directly from catalog
- **About (`/about`):**
  - The origin story: Born on an overnight 14-hour sleeper bus journey from Mumbai to Bengaluru
  - Engineering philosophy, materials breakdown, and Bengaluru design studio details
- **Contact (`/contact`):**
  - Direct inquiry form with subject selector (fitment, order tracking, returns, bulk orders)
  - Commuter helpline, support email, and office address
- **Shopping Cart (`/cart` & Drawer):**
  - Slide-in Cart Drawer accessible from any page
  - Dedicated `/cart` page with line-item management
  - Free shipping across India (included with every RiseCore stand order)
  - Persistent cart state in `localStorage`
- **Checkout (`/checkout`):**
  - Indian customer address fields (State dropdown, 6-digit PIN code validation, +91 phone)
  - Payment options: Cash on Delivery (COD) & Online Payment via Razorpay
  - Server-side cryptographic HMAC SHA-256 signature verification
  - Development / Test mode fallback for safe testing without exposing live keys
- **Order Confirmation (`/order-confirmation/:orderId`):**
  - Order number and 4-step delivery progress tracker (Placed &rarr; Confirmed &rarr; Shipped &rarr; Delivered)
  - Printable receipt / tax invoice
  - Celebratory confetti on order placement
- **Legal & Policy Pages:**
  - FAQ (`/faq`): Detailed compatibility questions, phone size accommodation, and materials
  - Shipping & Returns (`/shipping-returns`): 3–5 day delivery via Bluedart/Delhivery/IndiaPost, 7-day fitment return guarantee
  - Privacy Policy (`/privacy-policy`): Compliant with India’s Digital Personal Data Protection Act (DPDPA)
  - Terms & Conditions (`/terms`): Clear warranty terms and mounting fitment disclaimer

### 3. Protected Admin Dashboard (`/admin`)
- Secure login (`/admin/login`) with HMAC token authentication
- **KPI Metrics:** Total Revenue (₹), Total Orders, Active Warehouse Stock, Newsletter Subscribers
- **Orders Management:** Filter by status (Pending, Confirmed, Processing, Shipped, Delivered, Cancelled), view customer details modal, update status in real time
- **Product Inventory Management:** Update price (official ₹349 price, admin configurable), adjust stock levels, add new accessories to catalog
- **Subscribers & Inquiries:** Real-time view of customer inquiries and newsletter subscriptions

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Framer Motion, Canvas Confetti
- **Backend:** Node.js, Express.js, TypeScript (via `tsx`)
- **Payment Gateway:** Razorpay (UPI, Google Pay, PhonePe, Cards, Net Banking) with server-side signature verification
- **Database:** Local JSON persistent data store (`server/data/store.json`) with Firestore compatibility hooks

---

## 📁 Project Structure

```
risecore/
├── index.html                     # Entry HTML with Inter fonts & Razorpay checkout script
├── package.json                   # Dependencies and build scripts
├── tailwind.config.js             # RiseCore custom palette (#F7F7F5, #C8FF00, #111111)
├── tsconfig.json                  # TypeScript compiler options
├── vite.config.ts                 # Vite setup with @ alias and /api proxy
├── public/
│   ├── favicon.svg                # RiseCore geometric brand icon
│   ├── robots.txt                 # Search engine crawler permissions
│   ├── sitemap.xml                # SEO Sitemap for Indian market
│   └── images/products/           # High-resolution vector renders of RiseCore
│       ├── risecore-main.svg      # Mounted view on sleeper berth AC vent with phone
│       ├── risecore-front.svg     # Front isometric view showing open cradle
│       ├── risecore-side.svg      # Side view showing ~15° tilt angle
│       ├── risecore-clip.svg      # Snap-on dual jaw clip macro close-up
│       ├── risecore-joint.svg     # 360° omni-pivot ball joint & collar
│       ├── risecore-cradle.svg    # Open-bracket cradle with cable clearance
│       ├── risecore-case.svg      # Molded EVA hard travel case
│       └── risecore-bundle.svg    # Voyager kit bundle showcase
├── server/
│   ├── index.ts                   # Express API server with admin auth & Razorpay routes
│   └── store.ts                   # Data persistence layer (orders, products, subscribers)
└── src/
    ├── main.tsx                   # React root entry
    ├── App.tsx                    # Route definitions and layout wrapper
    ├── index.css                  # Custom utility styles, tech-grid, and scrollbar
    ├── types/
    │   └── index.ts               # Core TypeScript interfaces (Product, Order, Customer)
    ├── data/
    │   ├── products.ts            # RiseCore flagship stand & accessory definitions
    │   └── faqs.ts                # Transparent FAQ data and compatibility notes
    ├── context/
    │   ├── CartContext.tsx        # Cart state, item count, and localStorage persistence
    │   └── AuthContext.tsx        # Admin authentication state and role protection
    ├── services/
    │   └── api.ts                 # Client-side API service connecting to backend
    ├── components/
    │   ├── layout/
    │   │   ├── AnnouncementBar.tsx # Top bar with launch offer and free shipping
    │   │   ├── Navbar.tsx          # Sticky glassmorphic header with search and cart
    │   │   └── Footer.tsx          # Full footer with India compliance and links
    │   ├── cart/
    │   │   └── CartDrawer.tsx      # Slide-in cart with free shipping meter
    │   ├── product/
    │   │   └── Product3DViewer.tsx # Interactive 3D anatomy, tilt slider & swivel demo
    │   └── home/
    │       ├── Hero.tsx            # Apple-style headline and product visual
    │       ├── ProblemSolution.tsx # "Long journeys deserve better" contrast cards
    │       ├── ProductShowcase.tsx # 6-angle gallery with zoom modal
    │       ├── Features.tsx        # 6 core engineering innovations
    │       ├── HowItWorks.tsx      # 3-step visual guide with compatibility warning
    │       ├── BenefitsComparison.tsx # Side-by-side comparison table
    │       ├── ProductPurchaseCard.tsx# Direct purchase card with ₹349 price & Free Delivery
    │       ├── LifestyleShowcase.tsx # Sleeper bus route scenarios
    │       ├── Testimonials.tsx    # Authentic commuter review component
    │       ├── FaqSection.tsx      # Interactive accordion with search filter
    │       └── Newsletter.tsx      # Email capture connected to backend
    └── pages/
        ├── HomePage.tsx           # Complete landing page
        ├── ProductPage.tsx        # Detailed product page with tabs & sticky buy bar
        ├── ShopPage.tsx           # Full product catalog with filter & quick view
        ├── AboutPage.tsx          # Brand story and engineering philosophy
        ├── ContactPage.tsx        # Inquiry form and support details
        ├── CartPage.tsx           # Dedicated shopping cart view
        ├── CheckoutPage.tsx       # Checkout with COD & Razorpay payment
        ├── OrderConfirmationPage.tsx # Receipt, tracker, and confetti
        ├── FaqPage.tsx            # Full FAQ page
        ├── ShippingReturnsPage.tsx# 7-day fitment return & shipping policies
        ├── PrivacyPolicyPage.tsx  # DPDPA compliant privacy policy
        ├── TermsPage.tsx          # Terms of service and warranty disclaimer
        └── admin/
            ├── AdminLogin.tsx     # Admin authentication portal
            └── AdminDashboard.tsx # Protected dashboard for orders, stock & revenue
```

---

## ⚡ Quick Start & Setup

### 1. Installation
```bash
npm install
```

### 2. Run Locally (Full Stack)
To run both the Express backend (`http://localhost:5000`) and the Vite React frontend (`http://localhost:3000`) concurrently:
```bash
npm run dev
```

Alternatively, run them in separate terminals:
- **Backend:** `npm run server`
- **Frontend:** `npm run client`

Open your browser at `http://localhost:3000`.

---

## 🔑 Environment Variables

The project includes an `.env.example` and `.env` pre-configured for instant local development:

```env
# Server
PORT=5000
NODE_ENV=development

# Razorpay Test / Production Keys (India)
# Get your keys at https://dashboard.razorpay.com/app/keys
RAZORPAY_KEY_ID=rzp_test_risecore_demo2026
RAZORPAY_KEY_SECRET=risecore_secret_demo2026_key

# Admin Authentication
ADMIN_EMAIL=admin@risecore.in
ADMIN_PASSWORD=RiseCore@2026
ADMIN_JWT_SECRET=risecore_super_secure_admin_secret_key_2026

# Optional: Firebase Config (if deploying with Firestore)
# FIREBASE_PROJECT_ID=risecore-store
# FIREBASE_CLIENT_EMAIL=firebase-adminsdk@risecore-store.iam.gserviceaccount.com
# FIREBASE_PRIVATE_KEY="..."
```

---

## 💳 Razorpay Payment Gateway & Test Mode

RiseCore includes a dual-mode payment gateway architecture:
1. **Production Mode:** When live `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` credentials are provided in `.env`, the backend creates an official Razorpay order and verifies signatures using HMAC SHA-256 cryptographically.
2. **Safe Test/Development Mode:** When operating in local test mode, the server securely simulates the signature verification so you can test placing orders, clearing carts, and verifying receipts end-to-end without real bank charges.

---

## 🛡️ Admin Dashboard Access

- **URL:** `http://localhost:3000/admin`
- **Default Email:** `admin@risecore.in`
- **Default Password:** `RiseCore@2026`
- **Capabilities:**
  - View live revenue and order metrics
  - Update order statuses (`Pending` &rarr; `Confirmed` &rarr; `Processing` &rarr; `Shipped` &rarr; `Delivered`)
  - Update product prices and inventory stock
  - View subscriber and customer inquiries

---

## 📦 Production Deployment

### Option A: Vercel (Frontend) + Render / Railway (Backend)
1. **Frontend:**
   - Connect repository to Vercel.
   - Framework preset: Vite.
   - Build Command: `npm run build`.
   - Output Directory: `dist`.
   - Set environment variable: `VITE_API_BASE_URL` pointing to your hosted backend.
2. **Backend:**
   - Deploy the `server/` directory to Render or Railway using Node.js runtime.
   - Set environment variables (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `ADMIN_PASSWORD`).

### Option B: Unified Node Server Deployment
Run `npm run build`, then serve static assets from Express:
```bash
node -r tsx/register server/index.ts
```

