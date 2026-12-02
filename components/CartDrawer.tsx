'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCart, CartItem } from '@/lib/cart-context';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Sparkles,
  Zap,
  CreditCard,
  Check,
  Lock,
  Tag,
  Building2,
  Banknote,
  Phone,
  Mail,
  User,
  MapPin,
  CheckCircle2
} from 'lucide-react';

const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    name: 'Standard Insured Freight',
    description: '3–5 Business Days • Crated & 90% pre-assembled',
    fee: 0, // Free when over £500
    baseFee: 25,
  },
  {
    id: 'express',
    name: 'Priority Express Dispatch',
    description: '48hr Express Courier • Priority warehouse queue',
    fee: 39,
    baseFee: 39,
  },
  {
    id: 'white-glove',
    name: 'White-Glove Assembled Delivery',
    description: '100% Assembled & Tuned • Direct doorstep handover',
    fee: 79,
    baseFee: 79,
  },
];

const PAYMENT_OPTIONS = [
  {
    id: 'card',
    name: 'Debit / Credit Card',
    badge: 'Instant',
    description: 'Visa, Mastercard, Maestro, American Express',
    icon: 'card',
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay / Google Pay',
    badge: '1-Touch',
    description: 'Quick biometric authorization on your device',
    icon: 'wallet',
  },
  {
    id: 'bacs',
    name: 'Direct Bank Transfer (BACS)',
    badge: 'UK BACS',
    description: 'Zero transaction fees • Invoice details emailed instantly',
    icon: 'bank',
  },
  {
    id: 'usdt',
    name: 'USDT (Tether / Crypto)',
    badge: 'TRC20 / ERC20',
    description: 'Stablecoin crypto payment • Wallet address provided on checkout',
    icon: 'crypto',
  },
];

function generateCartOrderId() {
  return `VT-${Date.now().toString().slice(-6)}`;
}

function calculateCartEstimatedDelivery(daysToAdd = 3) {
  const d = new Date();
  d.setDate(d.getDate() + daysToAdd);
  return d.toLocaleDateString('en-GB', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getCartFormattedToday() {
  return new Date().toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function CartDrawer() {
  const {
    cart,
    itemCount,
    subtotal,
    discount,
    discountCode,
    discountError,
    shipping,
    total,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    setOrderSuccessData,
    showToast,
  } = useCart();

  // Navigation step in the drawer
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');

  // Checkout Form State
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [streetAddress, setStreetAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [postcode, setPostcode] = useState<string>('');
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string>('standard');
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('card');

  // Mock Card Inputs
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvc, setCardCvc] = useState<string>('');

  // Promo Input in Cart
  const [promoInput, setPromoInput] = useState<string>('');
  const [showPromoField, setShowPromoField] = useState<boolean>(false);

  // Submission State
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  if (!isCartOpen) return null;

  // Free shipping progress calculation (£500 threshold)
  const freeShippingThreshold = 500;
  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  // Selected delivery details
  const chosenDelivery = DELIVERY_OPTIONS.find((d) => d.id === selectedDeliveryId) || DELIVERY_OPTIONS[0];
  const chosenPayment = PAYMENT_OPTIONS.find((p) => p.id === selectedPaymentId) || PAYMENT_OPTIONS[0];

  // Additional delivery fee calculation
  let deliveryFee = 0;
  if (chosenDelivery.id === 'standard') {
    deliveryFee = subtotal >= freeShippingThreshold || discountCode === 'FREESHIP' ? 0 : 25;
  } else {
    deliveryFee = chosenDelivery.fee;
  }

  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);
  const estimatedVat = Math.round((subtotal - discount) * (20 / 120)); // UK 20% VAT included

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromoCode(promoInput);
    if (success) {
      setPromoInput('');
      setShowPromoField(false);
    }
  };

  const validateCheckoutForm = (): boolean => {
    const errors: { [key: string]: string } = {};
    if (!customerName.trim()) {
      errors.name = 'Please enter your full name';
    }
    if (!customerEmail.trim() || !customerEmail.includes('@')) {
      errors.email = 'Please enter a valid email address';
    }
    if (!streetAddress.trim()) {
      errors.address = 'Please enter your delivery street address';
    }
    if (!postcode.trim()) {
      errors.postcode = 'Please enter your UK postcode';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleProceedToCheckout = () => {
    if (cart.length === 0) return;
    setStep('checkout');
  };

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCheckoutForm()) {
      showToast('Missing Details', 'Please complete the required delivery fields.', 'warning');
      return;
    }

    setIsProcessing(true);
    const orderId = generateCartOrderId();
    const today = getCartFormattedToday();
    const daysToAdd = chosenDelivery.id === 'express' ? 2 : chosenDelivery.id === 'white-glove' ? 2 : 4;
    const estDelivery = calculateCartEstimatedDelivery(daysToAdd);

    const fullShippingAddress = `${streetAddress.trim()}, ${city.trim() ? `${city.trim()}, ` : ''}${postcode.trim()}, United Kingdom`;

    const orderData = {
      orderId,
      customerName: customerName.trim() || 'Valued Rider',
      customerEmail: customerEmail.trim() || 'sales@electricvoltbikes.com',
      customerPhone: customerPhone.trim() || '+44 7473 929335',
      shippingAddress: fullShippingAddress,
      city: city.trim() || 'London',
      postalCode: postcode.trim() || 'W8 4QN',
      deliveryMethod: `${chosenDelivery.name} (${chosenDelivery.description.split('•')[0].trim()})`,
      paymentMethod: chosenPayment.name,
      items: [...cart],
      subtotal,
      discount,
      shippingFee: deliveryFee,
      tax: estimatedVat,
      total: grandTotal,
      date: today,
      estimatedDelivery: estDelivery,
    };

    try {
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });
    } catch (err) {
      console.warn('Order dispatch note:', err);
    } finally {
      setIsProcessing(false);
      setOrderSuccessData(orderData);
      clearCart();
      setIsCartOpen(false);
      setStep('cart');
    }
  };

  return (
    <div
      id="cart-slideover-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end animate-in fade-in"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        id="cart-slideover-panel"
        className="w-full max-w-lg bg-white h-full border-l border-slate-200 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="p-1.5 -ml-1 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold font-mono cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Bag</span>
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-lime-100 text-lime-900 flex items-center justify-center border border-lime-200">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-950 leading-tight">Your Shopping Bag</h3>
                  <p className="text-xs text-slate-500 font-mono">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold font-mono">
                <Lock className="w-3 h-3 text-emerald-600" />
                256-Bit SSL
              </span>
            )}
            <button
              id="cart-close-btn"
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-950 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* STEP 1: CART ITEMS VIEW */}
        {step === 'cart' && (
          <>
            {/* Free Shipping Progress Indicator */}
            {cart.length > 0 && (
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 shrink-0">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-medium">
                    {remainingForFreeShipping === 0 ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                        Unlocked Free Insured UK Delivery!
                      </span>
                    ) : (
                      <>
                        Add <strong className="text-slate-950 font-mono font-bold">£{remainingForFreeShipping.toLocaleString()}</strong> for Free Delivery
                      </>
                    )}
                  </span>
                  <span className="font-mono text-slate-500 text-[11px] font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-lime-500 to-emerald-500 transition-all duration-300 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-950">Your bag is currently empty</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
                      Explore our high-performance electric dirt bikes, genuine parts, and riding accessories.
                    </p>
                  </div>
                  <a
                    href="#shop"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs font-mono transition-all shadow-xs"
                  >
                    <span>Browse Electric Dirt Bikes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    id={`cart-item-${item.id}`}
                    className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 shadow-2xs flex gap-3 relative transition-all"
                  >
                    {/* Item Image */}
                    <div className="relative w-20 h-20 rounded-xl bg-slate-50 border border-slate-100 shrink-0 overflow-hidden flex items-center justify-center p-1">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Info */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-950 truncate">{item.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {item.selectedColor && (
                          <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-white/60 shadow-xs"
                              style={{ backgroundColor: item.selectedColor.hex }}
                            />
                            <span>{item.selectedColor.name}</span>
                            {item.frameSize && (
                              <>
                                <span>•</span>
                                <span className="truncate">{item.frameSize.split('(')[0].trim()}</span>
                              </>
                            )}
                          </div>
                        )}

                        {item.selectedAccessories && item.selectedAccessories.length > 0 && (
                          <p className="text-[10px] text-lime-700 font-medium mt-0.5">
                            +{item.selectedAccessories.length} upgrades included
                          </p>
                        )}
                      </div>

                      {/* Quantity & Line Total */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-5 h-5 rounded flex items-center justify-center bg-white hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-slate-900 px-1.5">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-5 h-5 rounded flex items-center justify-center bg-white hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-black text-slate-950 font-mono">
                          £{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 space-y-3.5 shrink-0">
                {/* Promo Code Entry */}
                <div className="space-y-1.5">
                  {discountCode ? (
                    <div className="flex items-center justify-between bg-lime-50 border border-lime-200 rounded-xl px-3 py-2 text-xs">
                      <div className="flex items-center gap-1.5 text-lime-900 font-medium">
                        <Tag className="w-3.5 h-3.5 text-lime-700" />
                        <span>Code <strong>{discountCode}</strong> applied (-£{discount.toLocaleString()})</span>
                      </div>
                      <button
                        type="button"
                        onClick={removePromoCode}
                        className="text-xs text-slate-500 hover:text-rose-600 font-bold ml-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : showPromoField ? (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. WELCOME100 or VOLT10"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs text-slate-900 uppercase font-mono focus:outline-none focus:border-slate-900 bg-white"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowPromoField(true)}
                      className="text-xs text-slate-600 hover:text-slate-950 font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Tag className="w-3.5 h-3.5 text-lime-700" />
                      <span>Have a promo or discount voucher?</span>
                    </button>
                  )}
                  {discountError && (
                    <p className="text-[11px] text-rose-600">{discountError}</p>
                  )}
                </div>

                {/* Costs Breakdown */}
                <div className="space-y-1.5 text-xs text-slate-600 pt-1 border-t border-slate-200/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-slate-950 font-bold">£{subtotal.toLocaleString()}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-lime-700 font-semibold">
                      <span>Promo Discount</span>
                      <span className="font-mono">-£{discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Insured Delivery</span>
                    <span className="font-mono text-slate-950">
                      {subtotal >= freeShippingThreshold || discountCode === 'FREESHIP' ? (
                        <strong className="text-emerald-700">FREE</strong>
                      ) : (
                        '£25'
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-slate-500 text-[11px]">
                    <span>Estimated 20% VAT (Included)</span>
                    <span className="font-mono">£{estimatedVat.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-bold text-slate-950">
                    <span>Grand Total</span>
                    <span className="text-lg sm:text-xl font-black text-slate-950 font-mono">
                      £{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Primary Proceed CTA */}
                <button
                  id="cart-proceed-btn"
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-sm font-mono tracking-wide shadow-md shadow-lime-500/20 transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-slate-900" />
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-slate-900" />
                </button>

                {/* Trust Footer */}
                <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 pt-0.5">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-700" />
                    14-Day Guarantee
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-cyan-700" />
                    Insured UK Dispatch
                  </span>
                </div>
              </div>
            )}
          </>
        )}

        {/* STEP 2: SIMPLE FAST CHECKOUT VIEW */}
        {step === 'checkout' && (
          <form onSubmit={handleCompleteOrder} className="flex-1 flex flex-col justify-between overflow-hidden">
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
              
              {/* Order Summary Mini Bar */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-mono font-bold">Total To Pay</span>
                  <strong className="text-base font-black text-slate-950 font-mono">
                    £{grandTotal.toLocaleString()}
                  </strong>
                </div>
                <div className="text-right text-slate-500">
                  <span className="block font-medium">{itemCount} items in order</span>
                  <span className="text-[11px] text-emerald-700 font-bold">Free UK Returns</span>
                </div>
              </div>

              {/* 1. Contact Info */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-950 uppercase font-mono tracking-wider">
                  <User className="w-3.5 h-3.5 text-lime-700" />
                  <span>1. Contact Details</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (formErrors.name) setFormErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none ${
                        formErrors.name ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 focus:border-slate-900'
                      }`}
                    />
                    {formErrors.name && <p className="text-[11px] text-rose-600 mt-1">{formErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <input
                        type="email"
                        placeholder="Email (for order confirmation) *"
                        value={customerEmail}
                        onChange={(e) => {
                          setCustomerEmail(e.target.value);
                          if (formErrors.email) setFormErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        className={`w-full px-3 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none ${
                          formErrors.email ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 focus:border-slate-900'
                        }`}
                      />
                      {formErrors.email && <p className="text-[11px] text-rose-600 mt-1">{formErrors.email}</p>}
                    </div>

                    <div>
                      <input
                        type="tel"
                        placeholder="Mobile (for delivery updates)"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Shipping Address */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-950 uppercase font-mono tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-lime-700" />
                  <span>2. Delivery Address</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Street Address (e.g. 14 Parkside Mews) *"
                      value={streetAddress}
                      onChange={(e) => {
                        setStreetAddress(e.target.value);
                        if (formErrors.address) setFormErrors((prev) => ({ ...prev, address: '' }));
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none ${
                        formErrors.address ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 focus:border-slate-900'
                      }`}
                    />
                    {formErrors.address && <p className="text-[11px] text-rose-600 mt-1">{formErrors.address}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Town / City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-slate-900"
                    />
                    <div>
                      <input
                        type="text"
                        placeholder="Postcode *"
                        value={postcode}
                        onChange={(e) => {
                          setPostcode(e.target.value);
                          if (formErrors.postcode) setFormErrors((prev) => ({ ...prev, postcode: '' }));
                        }}
                        className={`w-full px-3 py-2.5 rounded-xl border text-xs text-slate-900 bg-white focus:outline-none ${
                          formErrors.postcode ? 'border-rose-500 bg-rose-50/20' : 'border-slate-300 focus:border-slate-900'
                        }`}
                      />
                      {formErrors.postcode && <p className="text-[11px] text-rose-600 mt-1">{formErrors.postcode}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Delivery Method Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-950 uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-lime-700" />
                    <span>3. Delivery Method</span>
                  </span>
                </div>
                <div className="space-y-2">
                  {DELIVERY_OPTIONS.map((opt) => {
                    const isSelected = selectedDeliveryId === opt.id;
                    const optPrice =
                      opt.id === 'standard'
                        ? subtotal >= freeShippingThreshold || discountCode === 'FREESHIP'
                          ? 'FREE'
                          : '£25'
                        : `+£${opt.fee}`;

                    return (
                      <label
                        key={opt.id}
                        onClick={() => setSelectedDeliveryId(opt.id)}
                        className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? 'border-lime-400 bg-lime-400 text-slate-950' : 'border-slate-300'
                            }`}
                          >
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold">{opt.name}</p>
                            <p className={`text-[11px] ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                              {opt.description}
                            </p>
                          </div>
                        </div>
                        <span className={`text-xs font-mono font-bold shrink-0 ml-2 ${isSelected ? 'text-lime-400' : 'text-slate-900'}`}>
                          {optPrice}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 4. Payment Selection */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-950 uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-lime-700" />
                    <span>4. Payment Method</span>
                  </span>
                  <span className="text-[11px] text-emerald-700 font-bold">Zero Hidden Surcharges</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAYMENT_OPTIONS.map((pm) => {
                    const isSelected = selectedPaymentId === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setSelectedPaymentId(pm.id)}
                        className={`p-3 rounded-xl border text-left flex flex-col justify-between gap-1 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs font-bold truncate">{pm.name}</span>
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                              isSelected ? 'bg-lime-400 text-slate-950' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {pm.badge}
                          </span>
                        </div>
                        <p className={`text-[10px] leading-tight ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                          {pm.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Card Fields Preview if Card Selected */}
                {selectedPaymentId === 'card' && (
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 mt-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold">
                      <span>Card Details</span>
                      <span className="text-[10px] font-mono text-slate-400">ENCRYPTED</span>
                    </div>
                    <input
                      type="text"
                      placeholder="Card Number (e.g. 4532 •••• •••• 8890)"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-slate-900 font-mono"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-slate-900 font-mono"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="CVC"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-slate-900 font-mono"
                      />
                    </div>
                  </div>
                )}

                {/* BACS notice */}
                {selectedPaymentId === 'bacs' && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 space-y-1">
                    <p className="font-bold">Direct UK Bank Transfer</p>
                    <p className="text-[11px] text-emerald-800">
                      Sort Code, Account Number, and Order Reference will be provided on your order confirmation screen &amp; sent directly to your email.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Checkout Action Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 space-y-3 shrink-0">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Total Amount Due</span>
                <span className="text-xl font-black text-slate-950 font-mono">
                  £{grandTotal.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                id="checkout-complete-order-btn"
                disabled={isProcessing}
                className="w-full py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 disabled:opacity-50 text-slate-950 font-bold text-sm font-mono tracking-wide shadow-md shadow-lime-500/25 transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
              >
                {isProcessing ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Place Order (£{grandTotal.toLocaleString()})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-slate-500">
                By placing your order, you agree to our 14-day return policy and terms of service. No surprise fees.
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
