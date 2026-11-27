export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  category: 'stands' | 'accessories' | 'bundles';
  active: boolean;
  featured: boolean;
  images: {
    id: string;
    url: string;
    alt: string;
    label: string;
  }[];
  components: {
    name: string;
    description: string;
    spec: string;
  }[];
  specifications: ProductSpecification[];
  inTheBox: string[];
  compatibilityNotes: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  pinCode: string;
  notes?: string;
}

export type PaymentMethod = 'cod' | 'razorpay';
export type PaymentStatus = 'pending' | 'completed' | 'failed';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string | null;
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
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: string;
  trackingNumber?: string;
  totalPaise?: number;
}

export interface StoreSettings {
  standardShippingFee: number;
  freeShippingThreshold: number;
  isShippingConfigured: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  location: string;
  journeyRoute: string; // e.g. "Mumbai to Goa Sleeper"
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase: boolean;
  date: string;
  approved: boolean;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;
  source: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  orderNumber?: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'new' | 'replied' | 'archived';
}

export type UserRole = 'customer' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}


