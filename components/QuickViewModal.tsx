'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import {
  X,
  Star,
  Zap,
  BatteryCharging,
  Gauge,
  Timer,
  Weight,
  ShieldCheck,
  Disc,
  ShoppingBag,
  SlidersHorizontal,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export function QuickViewModal() {
  const { quickViewBike, setQuickViewBike, addBikeToCart, setIsCartOpen, showToast } = useCart();
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  if (!quickViewBike) return null;

  const activeColor = quickViewBike.colors[selectedColorIndex] || quickViewBike.colors[0];

  const handleAddToCart = () => {
    addBikeToCart(quickViewBike, activeColor);
    setQuickViewBike(null);
    setIsCartOpen(true);
    showToast('Added to Cart', `${quickViewBike.name} added to your crate.`, 'success');
  };

  return (
    <div
      id="quick-view-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in"
      onClick={() => setQuickViewBike(null)}
    >
      <div
        id="quick-view-modal-content"
        className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden relative my-8 animate-in zoom-in-95 duration-200 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewBike(null)}
          className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-slate-900 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          
          {/* Left: Main Product Image */}
          <div className="md:col-span-6 p-6 sm:p-8 bg-slate-50 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-xs font-bold font-mono border border-lime-200 uppercase">
                  {quickViewBike.brand} • {quickViewBike.categoryLabel}
                </span>
                <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  In Stock UK
                </span>
              </div>

              {/* Main Product Image (Single Image Only) */}
              <div className="relative h-64 sm:h-76 w-full rounded-2xl bg-white p-4 flex items-center justify-center border border-slate-200 overflow-hidden shadow-2xs">
                <Image
                  src={quickViewBike.image}
                  alt={`${quickViewBike.brand} ${quickViewBike.name}`}
                  fill
                  className="object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Quick badges */}
            <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-slate-200 text-[11px] text-slate-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-lime-600" />
                <span className="font-medium">1-Year Warranty Included</span>
              </div>
              <div className="flex items-center gap-2">
                <Disc className="w-4 h-4 text-cyan-600" />
                <span className="font-medium">Hydraulic Disc Brakes</span>
              </div>
            </div>
          </div>

          {/* Right: Specs, Color Selection & Checkout */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-amber-500 text-xs mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(quickViewBike.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-slate-900 font-mono">{quickViewBike.rating}</span>
                <span className="text-slate-400 font-mono">({quickViewBike.reviewCount} reviews)</span>
              </div>

              <h2 className="text-2xl font-black text-slate-950 tracking-tight leading-tight">
                {quickViewBike.name}
              </h2>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Model ID: <span className="uppercase text-slate-700">{quickViewBike.id}</span>
              </p>

              {/* Price Row */}
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-black text-slate-950 font-mono">
                  £{quickViewBike.price.toLocaleString()}
                </span>
                {quickViewBike.originalPrice && (
                  <span className="text-sm text-slate-400 line-through font-mono">
                    £{quickViewBike.originalPrice.toLocaleString()}
                  </span>
                )}
                {quickViewBike.finance && (
                  <span className="text-xs bg-lime-100 text-lime-900 px-2 py-0.5 rounded-md font-mono font-semibold">
                    {quickViewBike.finance}
                  </span>
                )}
              </div>

              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                {quickViewBike.description}
              </p>

              {/* Quick Spec Pills */}
              <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] text-slate-500 block">Top Speed</span>
                  <strong className="text-slate-900 font-bold">{quickViewBike.topSpeed}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] text-slate-500 block">Est. Range</span>
                  <strong className="text-slate-900 font-bold">{quickViewBike.range}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] text-slate-500 block">Motor Output</span>
                  <strong className="text-slate-900 font-bold truncate block">{quickViewBike.motor}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-[10px] text-slate-500 block">Charge Time</span>
                  <strong className="text-slate-900 font-bold">{quickViewBike.chargeTime}</strong>
                </div>
              </div>

              {/* Color Swatches */}
              {quickViewBike.colors && quickViewBike.colors.length > 0 && (
                <div className="mt-5">
                  <label className="text-xs font-mono font-bold text-slate-700 block mb-2">
                    Select Colour: <span className="text-slate-950">{activeColor.name}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {quickViewBike.colors.map((color, idx) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColorIndex(idx)}
                        className={`w-7 h-7 rounded-full transition-all cursor-pointer ${color.bgClass} ${
                          selectedColorIndex === idx
                            ? 'ring-2 ring-slate-950 ring-offset-2 scale-110 shadow-sm'
                            : 'opacity-80 hover:opacity-100 hover:scale-105'
                        }`}
                        title={color.name}
                        aria-label={`Select ${color.name}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-900 text-lime-400 font-mono font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Basket – £{quickViewBike.price.toLocaleString()}</span>
              </button>

              <Link
                href={`/product/${quickViewBike.id}`}
                onClick={() => setQuickViewBike(null)}
                className="w-full py-2.5 text-center text-xs font-mono font-semibold text-slate-600 hover:text-slate-950 transition-colors flex items-center justify-center gap-1"
              >
                <span>View Full Technical Specifications & Delivery Info</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
