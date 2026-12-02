'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { BikeProduct, Accessory, BIKE_PRODUCTS, ACCESSORIES_DATA } from './bikes-data';

export interface CartItem {
  id: string; // unique item id in cart
  productId: string;
  name: string;
  type: 'bike' | 'accessory';
  categoryLabel?: string;
  price: number;
  basePrice?: number;
  quantity: number;
  image: string;
  selectedColor?: {
    name: string;
    hex: string;
  };
  frameSize?: string;
  selectedAccessories?: {
    id: string;
    name: string;
    price: number;
  }[];
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  deliveryMethod: string;
  paymentMethod?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
  date: string;
  estimatedDelivery: string;
}

interface CartContextType {
  cart: CartItem[];
  itemCount: number;
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  discountCode: string;
  discountError: string;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewBike: BikeProduct | null;
  setQuickViewBike: (bike: BikeProduct | null) => void;
  isTestRideOpen: boolean;
  setIsTestRideOpen: (open: boolean) => void;
  isContactOpen: boolean;
  setIsContactOpen: (open: boolean) => void;
  activeLegalModal: 'privacy' | 'terms' | 'shipping' | 'battery' | null;
  setActiveLegalModal: (modal: 'privacy' | 'terms' | 'shipping' | 'battery' | null) => void;
  orderSuccessData: OrderDetails | null;
  setOrderSuccessData: (order: OrderDetails | null) => void;
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  addBikeToCart: (
    bike: BikeProduct,
    color?: { name: string; hex: string },
    frameSize?: string,
    accessories?: Accessory[],
    quantity?: number
  ) => void;
  addAccessoryToCart: (accessory: Accessory, quantity?: number) => void;
  updateQuantity: (cartItemId: string, deltaOrQuantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
}

const CART_STORAGE_KEY = 'volt_cart';

const defaultInitialCart: CartItem[] = [];

let memoryCart: CartItem[] = defaultInitialCart;
let cartListeners: Array<() => void> = [];

function emitCartChange() {
  for (const listener of cartListeners) {
    listener();
  }
}

const cartStore = {
  subscribe(listener: () => void) {
    cartListeners.push(listener);
    return () => {
      cartListeners = cartListeners.filter((l) => l !== listener);
    };
  },
  getSnapshot(): CartItem[] {
    return memoryCart;
  },
  getServerSnapshot(): CartItem[] {
    return defaultInitialCart;
  },
  setCart(updater: CartItem[] | ((prev: CartItem[]) => CartItem[])) {
    if (typeof updater === 'function') {
      memoryCart = updater(memoryCart);
    } else {
      memoryCart = updater;
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(memoryCart));
      } catch {
        // ignore
      }
    }
    emitCartChange();
  },
  initClient() {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(CART_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            memoryCart = parsed;
            emitCartChange();
          }
        }
      } catch {
        // ignore
      }
    }
  }
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = React.useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  );

  useEffect(() => {
    cartStore.initClient();
  }, []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewBike, setQuickViewBike] = useState<BikeProduct | null>(null);
  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | 'shipping' | 'battery' | null>(null);
  const [orderSuccessData, setOrderSuccessData] = useState<OrderDetails | null>(null);
  const [discountCode, setDiscountCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [discountError, setDiscountError] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const toastCounterRef = React.useRef(0);
  const cartCounterRef = React.useRef(0);

  const showToast = (
    title: string,
    message: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'success'
  ) => {
    toastCounterRef.current += 1;
    const toastId = `toast-item-${toastCounterRef.current}`;
    setToasts((prev) => [...prev, { id: toastId, title, message, type }]);
    setTimeout(() => {
      removeToast(toastId);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addBikeToCart = (
    bike: BikeProduct,
    color?: { name: string; hex: string },
    frameSize: string = 'Medium (5’6” - 5’11”)',
    accessories: Accessory[] = [],
    quantity: number = 1
  ) => {
    cartCounterRef.current += 1;
    const chosenColor = color || bike.colors[0];
    const accTotal = accessories.reduce((sum, a) => sum + a.price, 0);
    const itemTotal = bike.price + accTotal;
    const qtyToAdd = Math.max(1, quantity || 1);

    const sortedAccIds = accessories.map((a) => a.id).sort().join(',');
    const cartId = `bike-${bike.id}-${chosenColor.name.replace(/\s+/g, '')}-${frameSize.replace(/\s+/g, '')}-${cartCounterRef.current}`;

    cartStore.setCart((prev) => {
      const existingIndex = prev.findIndex((item) => {
        if (item.productId !== bike.id || item.type !== 'bike') return false;
        if (item.selectedColor?.name !== chosenColor.name) return false;
        if (item.frameSize !== frameSize) return false;
        const itemAccIds = (item.selectedAccessories || []).map((a) => a.id).sort().join(',');
        return itemAccIds === sortedAccIds;
      });

      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + qtyToAdd } : item
        );
      }

      const newItem: CartItem = {
        id: cartId,
        productId: bike.id,
        name: bike.name,
        type: 'bike',
        categoryLabel: bike.categoryLabel,
        basePrice: bike.price,
        price: itemTotal,
        quantity: qtyToAdd,
        image: bike.image,
        selectedColor: chosenColor,
        frameSize,
        selectedAccessories: accessories.map((a) => ({ id: a.id, name: a.name, price: a.price }))
      };

      return [newItem, ...prev];
    });

    showToast('Added to Cart', `${qtyToAdd > 1 ? `${qtyToAdd}x ` : ''}${bike.name} (${chosenColor.name}) was added to your bag.`, 'success');
  };

  const addAccessoryToCart = (accessory: Accessory, quantity: number = 1) => {
    cartCounterRef.current += 1;
    const accCartId = `acc-${accessory.id}-${cartCounterRef.current}`;
    const qtyToAdd = Math.max(1, quantity || 1);

    cartStore.setCart((prev) => {
      const existing = prev.find((item) => item.productId === accessory.id && item.type === 'accessory');
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + qtyToAdd } : item
        );
      }
      const newItem: CartItem = {
        id: accCartId,
        productId: accessory.id,
        name: accessory.name,
        type: 'accessory',
        price: accessory.price,
        quantity: qtyToAdd,
        image: accessory.image
      };
      return [newItem, ...prev];
    });

    showToast('Accessory Added', `${qtyToAdd > 1 ? `${qtyToAdd}x ` : ''}${accessory.name} added to your bag.`, 'success');
  };

  const updateQuantity = (cartItemId: string, deltaOrQuantity: number) => {
    cartStore.setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            let newQty: number;
            if (deltaOrQuantity === 1 || deltaOrQuantity === -1) {
              newQty = item.quantity + deltaOrQuantity;
            } else {
              // Direct target value or relative delta
              newQty = deltaOrQuantity;
            }
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeFromCart = (cartItemId: string) => {
    cartStore.setCart((prev) => {
      const item = prev.find((i) => i.id === cartItemId);
      if (item) {
        showToast('Removed from Cart', `${item.name} was removed.`, 'info');
      }
      return prev.filter((i) => i.id !== cartItemId);
    });
  };

  const clearCart = () => {
    cartStore.setCart([]);
  };

  const applyPromoCode = (code: string): boolean => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'WELCOME100') {
      setDiscountCode(trimmed);
      setDiscountPercent(0.10); // Standard 10% or £100
      setDiscountError('');
      showToast('Welcome Voucher Applied', '£100 Discount applied to your order!', 'success');
      return true;
    } else if (trimmed === 'VOLT10' || trimmed === 'SPEED10') {
      setDiscountCode(trimmed);
      setDiscountPercent(0.10);
      setDiscountError('');
      showToast('Promo Code Applied', '10% Discount applied to your order!', 'success');
      return true;
    } else if (trimmed === 'VOLT20' || trimmed === 'VIP20') {
      setDiscountCode(trimmed);
      setDiscountPercent(0.20);
      setDiscountError('');
      showToast('VIP Code Applied', '20% Special Rider Discount applied!', 'success');
      return true;
    } else if (trimmed === 'FREESHIP') {
      setDiscountCode(trimmed);
      setDiscountPercent(0.05);
      setDiscountError('');
      showToast('Promo Applied', 'Free Insured Freight promotion activated!', 'success');
      return true;
    } else {
      setDiscountError('Invalid code. Try "WELCOME100" or "VOLT10".');
      return false;
    }
  };

  const removePromoCode = () => {
    setDiscountCode('');
    setDiscountPercent(0);
    setDiscountError('');
  };

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = discountCode === 'WELCOME100'
    ? Math.min(subtotal, 100)
    : Math.round(subtotal * discountPercent);
  const shipping = subtotal > 0 ? (subtotal >= 500 || discountCode === 'FREESHIP' ? 0 : 25) : 0;
  const tax = Math.round((subtotal - discount) * (20 / 120)); // Standard UK 20% VAT included in retail price
  const total = Math.max(0, subtotal - discount + shipping);

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        subtotal,
        discount,
        tax,
        shipping,
        total,
        discountCode,
        discountError,
        isCartOpen,
        setIsCartOpen,
        quickViewBike,
        setQuickViewBike,
        isTestRideOpen,
        setIsTestRideOpen,
        isContactOpen,
        setIsContactOpen,
        activeLegalModal,
        setActiveLegalModal,
        orderSuccessData,
        setOrderSuccessData,
        toasts,
        showToast,
        removeToast,
        addBikeToCart,
        addAccessoryToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyPromoCode,
        removePromoCode
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
