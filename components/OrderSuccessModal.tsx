'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  CheckCircle2,
  X,
  Printer,
  Truck,
  ShieldCheck,
  Zap,
  Calendar,
  MapPin,
  Sparkles,
  CreditCard,
  Apple,
  Bitcoin
} from 'lucide-react';

export function OrderSuccessModal() {
  const { orderSuccessData, setOrderSuccessData } = useCart();

  if (!orderSuccessData) return null;

  const handlePrint = () => {
    window.print();
  };

  const paymentMethodName = orderSuccessData.paymentMethod || 'Apple Pay';

  return (
    <div
      id="order-success-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={() => setOrderSuccessData(null)}
    >
      <div
        id="order-success-modal-content"
        className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8 animate-in zoom-in-95 max-h-[90vh] overflow-y-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOrderSuccessData(null)}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-950 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Celebration Header */}
        <div className="text-center space-y-3 pb-6 border-b border-slate-200">
          <div className="w-16 h-16 rounded-full bg-lime-100 text-lime-800 mx-auto flex items-center justify-center border border-lime-300">
            <CheckCircle2 className="w-10 h-10 text-lime-700" />
          </div>
          <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            ORDER PLACED &amp; CONFIRMED
          </div>
          <h2 className="text-3xl font-black text-slate-950">Welcome to the Volt Fleet!</h2>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Your e-bike order has been received by our fulfillment center and is being prepped for dispatch.
          </p>
        </div>

        {/* Order Reference Bar */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 my-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Order ID</span>
            <strong className="text-slate-950 font-mono text-xs font-bold">{orderSuccessData.orderId}</strong>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Date</span>
            <span className="text-slate-950 font-mono font-medium">{orderSuccessData.date}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Est. Delivery</span>
            <strong className="text-slate-950 font-mono font-bold">{orderSuccessData.estimatedDelivery}</strong>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Status</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Processing
            </span>
          </div>
        </div>

        {/* Shipping & Payment Method Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700 mb-6">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center gap-1.5 text-lime-800 font-bold text-xs">
              <MapPin className="w-3.5 h-3.5 text-lime-700" />
              <span>Deliver To</span>
            </div>
            <p className="font-bold text-slate-950">{orderSuccessData.customerName}</p>
            <p className="text-slate-600">{orderSuccessData.shippingAddress}</p>
            <p className="text-slate-600">{orderSuccessData.customerEmail}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center gap-1.5 text-cyan-800 font-bold text-xs">
              <CreditCard className="w-3.5 h-3.5 text-cyan-700" />
              <span>Payment Method</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold">
                {paymentMethodName.toLowerCase().includes('apple') && <Apple className="w-3.5 h-3.5 fill-current" />}
                {paymentMethodName.toLowerCase().includes('card') && <CreditCard className="w-3.5 h-3.5 text-lime-400" />}
                {paymentMethodName.toLowerCase().includes('bank') && <span className="text-[10px] font-black text-cyan-400">BACS</span>}
                {paymentMethodName.toLowerCase().includes('usdt') && <span className="text-xs font-black text-emerald-400">USDT</span>}
                {paymentMethodName}
              </span>
              <span className="text-emerald-700 font-bold text-[11px] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Confirmed
              </span>
            </div>
            <p className="text-slate-500 text-[11px]">
              {paymentMethodName.toLowerCase().includes('apple') && 'Authorized seamlessly via biometric payment on device.'}
              {paymentMethodName.toLowerCase().includes('card') && 'Payment securely processed via SSL 256-bit encrypted gateway.'}
              {paymentMethodName.toLowerCase().includes('bank') && 'BACS transfer reference generated. Check email for bank wiring details.'}
              {paymentMethodName.toLowerCase().includes('usdt') && 'Send USDT (TRC20/ERC20) to our secure multi-sig wallet.'}
            </p>
          </div>
        </div>

        {/* BACS Wire Instructions if selected */}
        {paymentMethodName.toLowerCase().includes('bank') && (
          <div className="bg-cyan-50/80 border border-cyan-200 rounded-2xl p-4 mb-6 text-xs text-cyan-950 space-y-2">
            <div className="flex items-center justify-between">
              <strong className="font-bold text-cyan-900">BACS Direct Bank Transfer Instructions</strong>
              <span className="text-[10px] font-mono bg-cyan-200/70 text-cyan-900 px-2 py-0.5 rounded font-bold">Sort: 20-00-00</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
              <div>
                <span className="text-cyan-700 text-[10px] block">Account Name</span>
                <strong>Electric Volt Bikes UK Ltd</strong>
              </div>
              <div>
                <span className="text-cyan-700 text-[10px] block">Account Number</span>
                <strong>83920144</strong>
              </div>
              <div>
                <span className="text-cyan-700 text-[10px] block">Payment Reference</span>
                <strong className="text-slate-950">{orderSuccessData.orderId}</strong>
              </div>
            </div>
          </div>
        )}

        {/* USDT Crypto Transfer Instructions if selected */}
        {paymentMethodName.toLowerCase().includes('usdt') && (
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 mb-6 text-xs text-emerald-950 space-y-2">
            <div className="flex items-center justify-between">
              <strong className="font-bold text-emerald-900">USDT Stablecoin Transfer Instructions</strong>
              <span className="text-[10px] font-mono bg-emerald-200/70 text-emerald-900 px-2 py-0.5 rounded font-bold">TRC20 / ERC20</span>
            </div>
            <div className="space-y-1 font-mono text-[11px]">
              <div>
                <span className="text-emerald-700 text-[10px] block">Official Vault Wallet Address</span>
                <strong className="text-slate-950 break-all bg-emerald-100/60 p-1.5 rounded block">0x71C8a4Bf92E3c10a8281F264319808b41C90e2D1</strong>
              </div>
              <div className="pt-1">
                <span className="text-emerald-700 text-[10px] block">Order Ref Memo / Tag</span>
                <strong className="text-slate-950">{orderSuccessData.orderId}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Line Items */}
        <div className="space-y-3 mb-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 font-mono">
            Purchased Equipment
          </h4>

          {orderSuccessData.items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-4 shadow-2xs"
            >
              <div className="relative w-16 h-16 rounded-xl bg-white shrink-0 overflow-hidden border border-slate-200 flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-1"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-bold text-slate-950 truncate">{item.name}</h5>
                {item.selectedColor && (
                  <p className="text-xs text-slate-500">
                    Finish: {item.selectedColor.name} • Frame: {item.frameSize}
                  </p>
                )}
                {item.selectedAccessories && item.selectedAccessories.length > 0 && (
                  <p className="text-[11px] text-lime-700 font-bold font-mono">
                    Includes: {item.selectedAccessories.map((a) => a.name).join(', ')}
                  </p>
                )}
              </div>

              <div className="text-right">
                <span className="text-sm font-extrabold text-slate-950 font-mono">
                  £{item.price.toLocaleString()}
                </span>
                <span className="text-[10px] text-slate-500 block">Qty: {item.quantity}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Invoice Cost Breakdown */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-mono font-bold text-slate-950">£{orderSuccessData.subtotal.toLocaleString()}</span>
          </div>
          {orderSuccessData.discount > 0 && (
            <div className="flex justify-between text-lime-700 font-semibold">
              <span>Promotion Discount</span>
              <span className="font-mono font-bold">-£{orderSuccessData.discount.toLocaleString()}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-500">
            <span>Freight &amp; Delivery</span>
            <span className="font-mono font-bold text-slate-950">
              {orderSuccessData.shippingFee === 0 ? 'FREE' : `+£${orderSuccessData.shippingFee}`}
            </span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Estimated VAT (Included)</span>
            <span className="font-mono font-bold text-slate-950">£{orderSuccessData.tax.toLocaleString()}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-bold text-slate-950">
            <span>Total Paid ({paymentMethodName})</span>
            <span className="text-xl font-black text-slate-950 font-mono">
              £{orderSuccessData.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 flex items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Receipt</span>
          </button>

          <button
            onClick={() => setOrderSuccessData(null)}
            className="px-6 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs font-mono shadow-md shadow-lime-500/20 cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
