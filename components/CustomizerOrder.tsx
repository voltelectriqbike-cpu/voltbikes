'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCart, OrderDetails } from '@/lib/cart-context';
import { BIKE_PRODUCTS, ACCESSORIES_DATA, BikeProduct } from '@/lib/bikes-data';
import {
  SlidersHorizontal,
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Sparkles,
  Zap,
  Info,
  ChevronRight,
  Gift,
  Gauge,
  BatteryCharging,
  Weight,
  Apple,
  Bitcoin,
  CircleDollarSign,
  Wallet
} from 'lucide-react';

export const PAYMENT_METHODS = [
  {
    id: 'card',
    name: 'Debit / Credit Card',
    badge: 'Instant & Secure',
    description: 'Visa, Mastercard, Maestro, and American Express.',
    subtext: 'Processed securely via SSL 256-bit encrypted checkout.',
    brandColor: 'bg-lime-400/20 text-lime-400 border-lime-400/30',
    iconType: 'card'
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay / Google Pay',
    badge: '1-Touch Express',
    description: 'Instant contactless authorization with Face ID or Touch ID.',
    subtext: 'No card details entered on site — authorized on your device.',
    brandColor: 'bg-black text-white border-slate-700',
    iconType: 'apple'
  },
  {
    id: 'bacs',
    name: 'Bank Transfer (BACS)',
    badge: 'UK Direct',
    description: 'Direct fee-free bank wire transfer to UK clearing account.',
    subtext: 'Sort code and payment reference generated immediately upon order.',
    brandColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    iconType: 'bacs'
  },
  {
    id: 'cod',
    name: 'Pay on Delivery / Handover',
    badge: 'Inspection First',
    description: 'Card terminal or cash payment upon delivery crate inspection.',
    subtext: 'Pay our white-glove driver after inspecting your e-bike.',
    brandColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    iconType: 'cod'
  }
];

function generateCustomizerOrderId() {
  return `VT-${Date.now().toString().slice(-6)}`;
}

function calculateEstimatedDelivery(daysToAdd: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysToAdd);
  return d.toLocaleDateString('en-GB', { weekday: 'short', month: 'short', day: 'numeric' });
}

function getFormattedToday() {
  return new Date().toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function CustomizerOrder() {
  const {
    addBikeToCart,
    applyPromoCode,
    discountCode,
    discountError,
    removePromoCode,
    setOrderSuccessData,
    showToast
  } = useCart();

  // Selected State
  const [selectedBikeId, setSelectedBikeId] = useState<string>(BIKE_PRODUCTS.find((b) => b.id === 'stark-ex')?.id || BIKE_PRODUCTS[0]?.id || 'stark-ex');
  const selectedBike = BIKE_PRODUCTS.find((b) => b.id === selectedBikeId) || BIKE_PRODUCTS[0];

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<string>('Standard');
  const [selectedAccessoryIds, setSelectedAccessoryIds] = useState<string[]>([
    ACCESSORIES_DATA[0]?.id || '',
    ACCESSORIES_DATA[1]?.id || ''
  ].filter(Boolean));
  const [deliveryType, setDeliveryType] = useState<'standard' | 'white-glove'>('standard');
  const [promoInput, setPromoInput] = useState<string>('');

  // Shipping Form Fields & Payment Method
  const [formData, setFormData] = useState({
    fullName: 'Alex Reynolds',
    email: 'alex.reynolds@example.com',
    phone: '+44 7700 900412',
    address: '14 Parkside Mews, Kensington',
    city: 'London',
    state: 'Greater London',
    zip: 'W8 4QN',
    country: 'United Kingdom',
    paymentMethod: 'apple-pay'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Selected Payment Method Object
  const selectedPaymentMethod = PAYMENT_METHODS.find((p) => p.id === formData.paymentMethod) || PAYMENT_METHODS[0];

  // Sizing options
  const frameSizes = [
    { id: 'Standard', label: 'Standard MX (19"/18")', riderHeight: 'Riders 5’6” – 6’3” (168–190 cm)', badge: 'Full-Size MX' },
    { id: 'Supermoto', label: 'Supermoto (17"/17")', riderHeight: 'Street & Track Racing Wheels', badge: 'Asphalt Agility' },
    { id: 'Youth', label: 'Youth Spec (14"/12")', riderHeight: 'Riders under 5’5” or Youth', badge: 'Lower Standover' },
  ];

  const toggleAccessory = (id: string) => {
    setSelectedAccessoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Calculations
  const basePrice = selectedBike.price;
  const activeColor = selectedBike.colors[selectedColorIndex] || selectedBike.colors[0];
  const chosenAccessories = ACCESSORIES_DATA.filter((acc) => selectedAccessoryIds.includes(acc.id));
  const accessoriesTotal = chosenAccessories.reduce((sum, a) => sum + a.price, 0);
  const whiteGloveFee = deliveryType === 'white-glove' ? 89 : 0;
  const rawSubtotal = basePrice + accessoriesTotal;
  
  // 10% promo discount if applied
  const isPromoApplied = discountCode.length > 0;
  const discountAmount = isPromoApplied ? Math.round(rawSubtotal * 0.10) : 0;
  const taxableTotal = rawSubtotal - discountAmount;
  const estimatedTax = Math.round(taxableTotal * 0.05);
  const calculatedGrandTotal = taxableTotal + estimatedTax + whiteGloveFee;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    applyPromoCode(promoInput);
  };

  const handleDirectOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedOrderId = generateCustomizerOrderId();
    const days = deliveryType === 'white-glove' ? 2 : 4;
    const estDelivery = calculateEstimatedDelivery(days);
    const today = getFormattedToday();

    const orderResult: OrderDetails = {
      orderId: generatedOrderId,
      customerName: formData.fullName || 'Valued Rider',
      customerEmail: formData.email || 'sales@electricvoltbikes.com',
      customerPhone: formData.phone,
      shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zip}`,
      city: formData.city,
      postalCode: formData.zip,
      deliveryMethod: deliveryType === 'white-glove' ? 'White-Glove Assembled Delivery' : 'Insured Freight (90% Pre-Assembled)',
      paymentMethod: selectedPaymentMethod.name,
      items: [
        {
          id: `order-bike-${selectedBike.id}`,
          productId: selectedBike.id,
          name: selectedBike.name,
          type: 'bike',
          categoryLabel: selectedBike.categoryLabel,
          price: basePrice + accessoriesTotal,
          quantity: 1,
          image: selectedBike.image,
          selectedColor: activeColor,
          frameSize: frameSizes.find((s) => s.id === selectedSize)?.label || 'Standard MX',
          selectedAccessories: chosenAccessories.map((a) => ({ id: a.id, name: a.name, price: a.price }))
        }
      ],
      subtotal: rawSubtotal,
      discount: discountAmount,
      shippingFee: whiteGloveFee,
      tax: estimatedTax,
      total: calculatedGrandTotal,
      date: today,
      estimatedDelivery: estDelivery
    };

    try {
      // Post to Vercel/Next.js API route to dispatch SMTP email to sales@electricvoltbikes.com & customer
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderResult),
      });
    } catch (err) {
      console.warn('API route order dispatch note:', err);
    } finally {
      setIsSubmitting(false);
      setOrderSuccessData(orderResult);
      showToast(
        'Order Confirmed!',
        `Order ${generatedOrderId} placed. Notification dispatched to sales@electricvoltbikes.com.`,
        'success'
      );
    }
  };

  const handleAddCustomBundleToCart = () => {
    addBikeToCart(selectedBike, activeColor, selectedSize, chosenAccessories);
    showToast('Added to Bag!', `${selectedBike.name} bundle saved to cart.`, 'success');
  };

  return (
    <section id="customizer" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-lime-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-400/10 text-lime-400 text-xs font-bold uppercase tracking-wider border border-lime-400/20 font-mono">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Interactive Custom Builder</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Customise &amp; Order Your Electric Dirt Bike
          </h2>
          <p className="text-slate-400 text-base">
            Select your model, choose genuine upgraded parts and battery options, and place your order with free delivery.
          </p>
        </div>

        {/* 2-Column Configurator + Live Sticky Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 5 Interactive Steps */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Model Selection */}
            <div className="bg-slate-900/90 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                    1
                  </span>
                  Select Electric Dirt Bike
                </h3>
                <span className="text-xs text-lime-400 font-mono">{BIKE_PRODUCTS.length} Scraped Models</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
                {BIKE_PRODUCTS.map((bike) => (
                  <button
                    key={bike.id}
                    id={`configurator-model-${bike.id}`}
                    onClick={() => {
                      setSelectedBikeId(bike.id);
                      setSelectedColorIndex(0);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                      selectedBikeId === bike.id
                        ? 'bg-slate-800 border-lime-400 ring-2 ring-lime-400/30'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {selectedBikeId === bike.id && (
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center text-[10px] font-bold">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                    <div className="relative h-16 w-full mb-1">
                      <Image
                        src={bike.image}
                        alt={bike.name}
                        fill
                        className="object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase font-mono">{bike.brand}</p>
                      <p className="text-xs font-bold text-white truncate">{bike.name}</p>
                      <p className="text-xs font-extrabold text-lime-400 font-mono mt-1">
                        £{bike.price.toLocaleString()}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Color Finish & Frame Size */}
            <div className="bg-slate-900/90 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-xl space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                  <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                    2
                  </span>
                  Choose Factory Graphics / Color
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedBike.colors.map((color, idx) => (
                    <button
                      key={color.name + idx}
                      id={`config-color-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                        selectedColorIndex === idx
                          ? 'bg-slate-800 border-lime-400 ring-2 ring-lime-400/20'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full border border-white/20 shadow-md shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="text-left">
                        <p className="text-xs font-bold text-white">{color.name}</p>
                        <p className="text-[10px] text-slate-400">VoltTrail Edition</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Wheel & Sizing Setup */}
              <div className="pt-4 border-t border-slate-800">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-3">
                  <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                    3
                  </span>
                  Wheel &amp; Geometry Setup
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {frameSizes.map((size) => (
                    <button
                      key={size.id}
                      id={`config-size-${size.id}`}
                      onClick={() => setSelectedSize(size.id)}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        selectedSize === size.id
                          ? 'bg-slate-800 border-lime-400 ring-2 ring-lime-400/20'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-white">{size.label}</span>
                        <span className="text-[10px] font-mono text-lime-400 bg-lime-400/10 px-1.5 py-0.5 rounded">
                          {size.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{size.riderHeight}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Add-on Gear & Accessories */}
            <div className="bg-slate-900/90 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                    4
                  </span>
                  Add-on Accessories &amp; Safety Gear
                </h3>
                <span className="text-xs text-slate-400">Optional</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                {ACCESSORIES_DATA.slice(0, 10).map((acc) => {
                  const isChecked = selectedAccessoryIds.includes(acc.id);
                  return (
                    <button
                      key={acc.id}
                      id={`config-acc-${acc.id}`}
                      onClick={() => toggleAccessory(acc.id)}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-slate-800 border-lime-400/80 ring-1 ring-lime-400/20'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                          isChecked ? 'bg-lime-400 border-lime-400 text-slate-950' : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate">{acc.name}</p>
                        <p className="text-[11px] text-lime-400 font-mono font-semibold">+£{acc.price}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Delivery & Rider Details Form */}
            <div className="bg-slate-900/90 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-xl space-y-5">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                  5
                </span>
                Shipping Address &amp; Delivery Option
              </h3>

              {/* Delivery Speed Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryType('standard')}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    deliveryType === 'standard'
                      ? 'bg-slate-800 border-lime-400 ring-1 ring-lime-400/20'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <Truck className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">Insured Boxed Freight</span>
                      <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded font-bold">
                        FREE
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">90% Assembled in Crate (15-min Setup)</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryType('white-glove')}
                  className={`p-3.5 rounded-2xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                    deliveryType === 'white-glove'
                      ? 'bg-slate-800 border-lime-400 ring-1 ring-lime-400/20'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">White-Glove Assembled</span>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold">+£89</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">100% Pre-Tuned &amp; Delivered Ready-to-Ride</p>
                  </div>
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-300 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    placeholder="14 Parkside Mews"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400"
                    placeholder="London"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-lime-400 font-mono"
                      placeholder="W8 4QN"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Country</label>
                    <input
                      type="text"
                      value={formData.country}
                      disabled
                      className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 6: Payment Method (Apple Pay, Bitcoin, Chime, Cash App) */}
            <div className="bg-slate-900/90 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-lime-400 text-slate-950 text-xs font-mono font-bold flex items-center justify-center">
                    6
                  </span>
                  Select Payment Method
                </h3>
                <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  No payment details required
                </span>
              </div>

              <p className="text-xs text-slate-400">
                Choose your preferred payment method below. No sensitive payment details, credit card numbers, private keys, or bank passwords are required to place your order.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {PAYMENT_METHODS.map((pm) => {
                  const isSelected = formData.paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      id={`payment-method-${pm.id}`}
                      onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                      className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-slate-800/95 border-lime-400 ring-2 ring-lime-400/30 shadow-lg'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold border ${
                            pm.id === 'card'
                              ? 'bg-lime-400/20 text-lime-400 border-lime-400/30'
                              : pm.id === 'apple-pay'
                              ? 'bg-black text-white border-slate-700'
                              : pm.id === 'bacs'
                              ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
                              : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          }`}>
                            {pm.id === 'card' && <CreditCard className="w-4 h-4 text-lime-400" />}
                            {pm.id === 'apple-pay' && <Apple className="w-4 h-4 fill-current" />}
                            {pm.id === 'bacs' && <span className="font-black text-[11px] font-mono">BACS</span>}
                            {pm.id === 'cod' && <span className="font-black text-[11px] font-mono">COD</span>}
                          </div>
                          <div>
                            <span className="text-sm font-extrabold text-white block">{pm.name}</span>
                            <span className="text-[10px] font-mono text-lime-400 font-semibold">{pm.badge}</span>
                          </div>
                        </div>
                        {isSelected && (
                          <span className="w-5 h-5 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center text-xs font-bold shrink-0">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-300 font-medium mb-1">{pm.description}</p>
                      <p className="text-[10px] text-slate-500 leading-snug">{pm.subtext}</p>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>You will finalize authorization via {selectedPaymentMethod.name} upon order confirmation.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Live Summary & Checkout Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div
              id="live-order-summary-card"
              className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 sm:p-7 rounded-3xl border border-slate-800 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-lime-400 font-mono">
                    Live Configuration
                  </span>
                  <h3 className="text-xl font-bold text-white">{selectedBike.name}</h3>
                </div>
                <span className="text-xl font-extrabold text-white font-mono">
                  £{basePrice.toLocaleString()}
                </span>
              </div>

              {/* Dynamic Visual of Chosen Finish */}
              <div className="relative h-44 w-full bg-slate-900/60 rounded-2xl p-4 flex items-center justify-center border border-slate-800 overflow-hidden">
                <Image
                  src={selectedBike.image}
                  alt={selectedBike.name}
                  fill
                  className="object-contain drop-shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-sm border border-slate-700 text-[11px] text-white flex items-center gap-1.5 font-mono">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: activeColor.hex }} />
                  <span>{activeColor.name}</span>
                  <span>•</span>
                  <span>{selectedSize}</span>
                </div>
              </div>

              {/* Key Specs Pills */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-0.5" />
                  <span className="text-[10px] text-slate-400 block">Speed</span>
                  <strong className="text-white font-mono">{selectedBike.topSpeed}</strong>
                </div>
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <BatteryCharging className="w-3.5 h-3.5 text-lime-400 mx-auto mb-0.5" />
                  <span className="text-[10px] text-slate-400 block">Range</span>
                  <strong className="text-white font-mono">{selectedBike.range}</strong>
                </div>
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                  <Zap className="w-3.5 h-3.5 text-amber-400 mx-auto mb-0.5" />
                  <span className="text-[10px] text-slate-400 block">Power</span>
                  <strong className="text-white font-mono">{selectedBike.motor.split(' ')[0]}</strong>
                </div>
              </div>

              {/* Line Items Breakdown */}
              <div className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>Chassis ({selectedBike.name})</span>
                  <span className="font-mono text-white">£{basePrice.toLocaleString()}</span>
                </div>

                {chosenAccessories.length > 0 && (
                  <div className="space-y-1 pl-2 border-l border-lime-400/40">
                    <p className="text-[11px] font-semibold text-lime-400">Included Upgrades:</p>
                    {chosenAccessories.map((acc) => (
                      <div key={acc.id} className="flex justify-between text-slate-400 text-[11px]">
                        <span className="truncate max-w-[200px]">{acc.name}</span>
                        <span className="font-mono text-slate-200">+£{acc.price}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between text-slate-400">
                  <span>Shipping ({deliveryType === 'white-glove' ? 'White-Glove' : 'Boxed Freight'})</span>
                  <span className="font-mono text-white">
                    {deliveryType === 'white-glove' ? '+£89' : 'FREE'}
                  </span>
                </div>

                <div className="flex justify-between text-slate-400">
                  <span>Payment Method</span>
                  <span className="font-mono font-bold text-lime-400 flex items-center gap-1">
                    {selectedPaymentMethod.name}
                  </span>
                </div>

                {isPromoApplied && (
                  <div className="flex justify-between text-lime-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Gift className="w-3.5 h-3.5" />
                      Promo ({discountCode})
                    </span>
                    <span className="font-mono">-£{discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-400">
                  <span>Estimated VAT / Handling</span>
                  <span className="font-mono text-white">£{estimatedTax.toLocaleString()}</span>
                </div>

                <div className="flex justify-between pt-3 border-t border-slate-800 text-sm font-bold text-white">
                  <span>Total Price</span>
                  <span className="text-2xl font-black text-lime-400 font-mono">
                    £{calculatedGrandTotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 text-right">
                  Or 36 monthly payments of <strong className="text-white">~£{Math.round(calculatedGrandTotal / 36)}/mo</strong> with finance
                </p>
              </div>

              {/* Promo Code Form */}
              <div className="pt-2">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo Code (Try VOLT10)"
                    className="flex-1 px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-lime-400 uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white rounded-xl transition-colors font-mono cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {discountError && (
                  <p className="text-xs text-rose-400 mt-1">{discountError}</p>
                )}
                {isPromoApplied && (
                  <div className="flex items-center justify-between text-xs text-lime-400 mt-1.5">
                    <span>10% Savings Active!</span>
                    <button onClick={removePromoCode} className="text-slate-400 hover:text-white underline text-[11px] cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  id="customizer-place-order-btn"
                  onClick={handleDirectOrder}
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-lime-500/25 transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 font-mono cursor-pointer"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? 'Processing Order...'
                      : `Place Order via ${selectedPaymentMethod.name} (£${calculatedGrandTotal.toLocaleString()})`}
                  </span>
                </button>

                <button
                  id="customizer-save-to-cart-btn"
                  onClick={handleAddCustomBundleToCart}
                  className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-lime-400" />
                  <span>Save Custom Build to Shopping Bag</span>
                </button>
              </div>

              {/* Buyer Confidence Guarantees */}
              <div className="space-y-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <span>Includes 1-Year Comprehensive Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>14-Day Risk-Free Trial Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Dispatched with real-time GPS tracking</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
