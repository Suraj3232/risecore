import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, StoreSettings } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { apiService } from '../services/api';

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  itemCount: number;
  subtotal: number;
  shipping: number;
  standardShippingFee: number;
  freeShippingThreshold: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'risecore_cart_v1';
const DEFAULT_FREE_SHIPPING_THRESHOLD = 0; // Free shipping included across all orders
const DEFAULT_STANDARD_SHIPPING_FEE = 0; // No shipping fee charged

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shippingSettings, setShippingSettings] = useState<StoreSettings>({
    standardShippingFee: DEFAULT_STANDARD_SHIPPING_FEE,
    freeShippingThreshold: DEFAULT_FREE_SHIPPING_THRESHOLD,
    isShippingConfigured: true,
  });

  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed: CartItem[] = JSON.parse(saved);
      // Synchronize with authoritative active product prices & strip inactive products
      return parsed
        .filter((item) => {
          const latestProd = INITIAL_PRODUCTS.find((p) => p.id === item.product.id);
          return latestProd ? latestProd.active : false;
        })
        .map((item) => {
          const latestProd = INITIAL_PRODUCTS.find((p) => p.id === item.product.id)!;
          return {
            ...item,
            product: {
              ...item.product,
              price: latestProd.price,
              originalPrice: latestProd.originalPrice,
            },
          };
        });
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Fetch live store settings on mount
  useEffect(() => {
    apiService.getSettings().then((settings) => {
      if (settings) {
        setShippingSettings(settings);
      }
    }).catch(() => {
      // Use fallback defaults
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to persist cart to localStorage', e);
    }
  }, [items]);

  const addToCart = (product: Product, quantity = 1, selectedColor?: string) => {
    // Only allow active catalog products to be added to cart
    const latestProd = INITIAL_PRODUCTS.find((p) => p.id === product.id);
    if (latestProd && !latestProd.active) return;
    if (!product.active) return;
    const resolvedProd = latestProd || product;
    const resolvedProduct = { ...product, price: resolvedProd.price };

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === resolvedProduct.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
          product: resolvedProduct,
        };
        return next;
      }
      return [...prev, { product: resolvedProduct, quantity, selectedColor }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Safe Integer Calculations in Paise
  const subtotalPaise = items.reduce((sum, item) => {
    const unitPaise = Math.round(item.product.price * 100);
    return sum + unitPaise * item.quantity;
  }, 0);

  const freeThresholdPaise = Math.round(shippingSettings.freeShippingThreshold * 100);
  const standardFeePaise = Math.round(shippingSettings.standardShippingFee * 100);
  const isStandFreeShipping =
    items.length > 0 && items.every((item) => item.product.id === 'risecore-phone-stand');

  const shippingPaise =
    isStandFreeShipping ||
    items.length === 0 ||
    standardFeePaise <= 0 ||
    subtotalPaise >= freeThresholdPaise
      ? 0
      : standardFeePaise;

  const totalPaise = subtotalPaise + shippingPaise;

  const subtotal = subtotalPaise / 100;
  const shipping = shippingPaise / 100;
  const total = totalPaise / 100;

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
        itemCount,
        subtotal,
        shipping,
        standardShippingFee: shippingSettings.standardShippingFee,
        freeShippingThreshold: shippingSettings.freeShippingThreshold,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
