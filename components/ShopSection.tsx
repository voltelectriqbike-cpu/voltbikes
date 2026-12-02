'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { BIKE_PRODUCTS } from '@/lib/bikes-data';
import {
  Zap,
  Gauge,
  BatteryCharging,
  Eye,
  ShoppingBag,
  Star,
  Sparkles,
  ShieldCheck,
  Check,
  Flame,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export function ShopSection() {
  const { addBikeToCart, setQuickViewBike, setIsCartOpen } = useCart();
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, number>>({});

  // Strictly 4 Featured Electric Dirt Bikes
  const featuredIds = ['ultra-bee', 'stark-ex', 'talaria-sting-r', 'eride-ss'];
  const featuredBikes = BIKE_PRODUCTS.filter((b) => featuredIds.includes(b.id));
  const displayProducts = featuredBikes.length === 4 ? featuredBikes : BIKE_PRODUCTS.slice(0, 4);

  const handleColorSelect = (bikeId: string, colorIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedColorMap((prev) => ({ ...prev, [bikeId]: colorIndex }));
  };

  return (
    <section id="shop" className="py-20 bg-slate-50/80 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-xs font-bold uppercase tracking-wider mb-3 border border-lime-200 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-lime-600" />
              <span>4 Premier Featured Models In Stock</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950">
              Featured{' '}
              <span className="bg-gradient-to-r from-lime-600 to-emerald-600 bg-clip-text text-transparent">
                Electric Dirt Bikes
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
              Our curated lineup of flagship electric dirt bikes from Sur-Ron, Stark Future, Talaria, and E Ride Pro. Each model delivers instant electric acceleration, whisper-quiet off-road capability, and nationwide delivery.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/shop"
              className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs text-xs font-mono font-bold text-slate-900 flex items-center gap-1.5 transition-colors"
            >
              <span>View All Inventory</span>
              <ChevronRight className="w-3.5 h-3.5 text-lime-600" />
            </Link>
          </div>
        </div>

        {/* 4 Featured Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProducts.map((bike, index) => {
            const selectedColorIndex = selectedColorMap[bike.id] ?? 0;
            const activeColor = bike.colors[selectedColorIndex] || bike.colors[0];

            return (
              <div
                key={bike.id}
                id={`featured-product-card-${bike.id}`}
                className="bg-white rounded-3xl border border-slate-200 hover:border-slate-300 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group justify-between"
              >
                <div>
                  {/* Card Image Area */}
                  <div className="relative h-64 w-full bg-gradient-to-b from-slate-100 to-slate-50 flex items-center justify-center p-4 overflow-hidden border-b border-slate-100">
                    
                    {/* Featured Number & Badge */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-black font-mono tracking-wider uppercase bg-slate-950 text-white shadow-xs">
                        #{index + 1}
                      </span>
                      {bike.badge && (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono tracking-wider uppercase bg-lime-400 text-slate-950 shadow-xs">
                          {bike.badge}
                        </span>
                      )}
                    </div>

                    {/* Quick View Button */}
                    <button
                      id={`quick-view-btn-${bike.id}`}
                      onClick={() => setQuickViewBike(bike)}
                      className="absolute top-3 right-3 z-10 min-w-[40px] min-h-[40px] p-2 rounded-xl bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 backdrop-blur-md border border-slate-200 transition-all shadow-xs cursor-pointer flex items-center justify-center"
                      title="Quick View Specs"
                      aria-label={`Quick View Specs for ${bike.name}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {/* Product Image */}
                    <Link
                      href={`/product/${bike.id}`}
                      className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-500 block"
                    >
                      <Image
                        src={bike.image}
                        alt={`${bike.brand} ${bike.name} Electric Dirt Bike`}
                        fill
                        className="object-contain drop-shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                    </Link>

                    {/* Category & Brand at bottom */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 pointer-events-none">
                      <span className="text-[10px] font-bold text-slate-900 font-mono bg-white/95 px-2 py-0.5 rounded shadow-2xs border border-slate-200">
                        {bike.brand}
                      </span>
                      <span className="text-[10px] font-medium text-slate-600 font-mono bg-white/90 px-1.5 py-0.5 rounded border border-slate-200">
                        {bike.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-4">
                    
                    {/* Rating & Review */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{bike.rating}</span>
                        <span className="text-slate-400 font-normal">({bike.reviewCount})</span>
                      </div>
                      <span className="text-emerald-700 font-mono font-bold text-[11px] flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        In Stock (UK &amp; US)
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-lg font-black text-slate-950 tracking-tight leading-snug group-hover:text-lime-700 transition-colors">
                        <Link href={`/product/${bike.id}`} className="hover:underline">
                          {bike.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {bike.tagline}
                      </p>
                    </div>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 p-2.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs">
                      <div>
                        <div className="flex items-center gap-1 text-slate-500 text-[10px] uppercase font-bold tracking-wider font-mono">
                          <Gauge className="w-3 h-3 text-cyan-600" />
                          <span>Top Speed</span>
                        </div>
                        <p className="font-mono font-black text-slate-900 mt-0.5">{bike.topSpeed}</p>
                      </div>

                      <div>
                        <div className="flex items-center gap-1 text-slate-500 text-[10px] uppercase font-bold tracking-wider font-mono">
                          <BatteryCharging className="w-3 h-3 text-lime-600" />
                          <span>Range</span>
                        </div>
                        <p className="font-mono font-black text-slate-900 mt-0.5">{bike.range}</p>
                      </div>

                      <div className="col-span-2 pt-1 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                        <span className="text-slate-500 font-medium">Motor / Power:</span>
                        <span className="font-mono font-bold text-slate-800 truncate max-w-[140px]">{bike.motor}</span>
                      </div>
                    </div>

                    {/* Color Swatches */}
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1.5">
                        Selected Finish: <span className="text-slate-900">{activeColor?.name}</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        {bike.colors.map((c, cIdx) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={(e) => handleColorSelect(bike.id, cIdx, e)}
                            className={`w-6 h-6 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                              selectedColorIndex === cIdx
                                ? 'ring-2 ring-lime-500 ring-offset-2 scale-110 border-slate-800'
                                : 'border-slate-300 hover:scale-105'
                            }`}
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                            aria-label={`Select ${c.name} color for ${bike.name}`}
                          >
                            {selectedColorIndex === cIdx && (
                              <Check className={`w-3 h-3 stroke-[3] ${c.hex === '#ffffff' || c.hex === '#aaff00' ? 'text-slate-950' : 'text-white'}`} />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Card Footer: Price & CTA */}
                <div className="p-5 pt-0 border-t border-slate-100 mt-2 space-y-3">
                  <div className="flex items-baseline justify-between pt-3">
                    <div>
                      <span className="text-2xl font-black text-slate-950 font-mono">
                        £{bike.price.toLocaleString()}
                      </span>
                      {bike.originalPrice && bike.originalPrice > bike.price && (
                        <span className="ml-2 text-xs line-through text-slate-400 font-mono">
                          £{bike.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    {bike.finance && (
                      <span className="text-[11px] font-mono font-bold text-lime-700 bg-lime-50 px-2 py-0.5 rounded border border-lime-200">
                        {bike.finance}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      id={`card-view-details-${bike.id}`}
                      href={`/product/${bike.id}`}
                      className="py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all text-center flex items-center justify-center min-h-[44px]"
                    >
                      View Specs
                    </Link>
                    <button
                      id={`card-add-to-cart-${bike.id}`}
                      onClick={() => {
                        addBikeToCart(bike, activeColor);
                        setIsCartOpen(true);
                      }}
                      className="py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-xs font-black font-mono tracking-wide shadow-md shadow-lime-500/20 transition-all flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer min-h-[44px]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Guaranteed Delivery & Customizer Notice */}
        <div className="mt-12 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-950 text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2">
              <Zap className="w-4 h-4 text-lime-600" />
              <span>Looking for custom power controllers, suspension, or battery upgrades?</span>
            </h4>
            <p className="text-xs text-slate-500">
              All featured electric dirt bikes are backed by our 2-Year UK &amp; US warranty and 90% pre-assembled delivery.
            </p>
          </div>

          <Link
            href="/shop"
            className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-mono text-xs font-bold transition-all shrink-0 flex items-center gap-2 cursor-pointer shadow-md"
          >
            <span>Explore Full Catalog (8 Models)</span>
            <ArrowRight className="w-3.5 h-3.5 text-lime-400" />
          </Link>
        </div>

      </div>
    </section>
  );
}

