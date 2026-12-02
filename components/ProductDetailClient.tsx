'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BikeProduct } from '@/lib/bikes-data';
import { useCart } from '@/lib/cart-context';
import {
  Star,
  Zap,
  Gauge,
  BatteryCharging,
  ShieldCheck,
  Truck,
  RotateCcw,
  ShoppingBag,
  Bike,
  Check,
  ChevronRight,
  Sparkles,
  Award,
  Layers,
  Activity,
  Heart,
  Share2
} from 'lucide-react';

interface Props {
  bike: BikeProduct;
  relatedBikes: BikeProduct[];
}

export function ProductDetailClient({ bike, relatedBikes }: Props) {
  const { addBikeToCart, setIsCartOpen, setIsTestRideOpen, showToast } = useCart();

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  const activeColor = bike.colors[selectedColorIndex] || bike.colors[0];

  const handleAddToCart = () => {
    addBikeToCart(bike, activeColor, 'Standard MX', [], quantity);
    setIsCartOpen(true);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      showToast('Link Copied!', 'Product URL copied to your clipboard.', 'info');
    }
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      {/* Product Top Grid: Main Image on Left, Details on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Main Product Image */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Hero Photo */}
          <div className="relative aspect-4/3 sm:aspect-16/11 bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex items-center justify-center p-6">
            <Image
              src={bike.image}
              alt={`${bike.brand} ${bike.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain p-4 transition-all duration-300"
              referrerPolicy="no-referrer"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {bike.badge && (
                <span className="px-3 py-1 rounded-lg bg-slate-950/90 backdrop-blur-xs text-lime-400 text-xs font-mono font-bold uppercase tracking-wider border border-lime-400/30 shadow-md">
                  {bike.badge}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-md bg-white/90 backdrop-blur-xs text-slate-900 text-xs font-bold font-mono">
                {bike.categoryLabel}
              </span>
            </div>

            {/* Top Right Action (Share) */}
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={handleShare}
                aria-label="Share Product"
                className="p-2.5 rounded-xl bg-white/90 backdrop-blur-xs text-slate-700 hover:text-slate-950 hover:bg-white shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Value Highlights Cards */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100 text-center">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <Truck className="w-5 h-5 text-lime-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">Insured Freight</div>
              <div className="text-[10px] text-slate-500">2-4 Business Days</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <ShieldCheck className="w-5 h-5 text-lime-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">2-Year Warranty</div>
              <div className="text-[10px] text-slate-500">Battery &amp; Motor</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <RotateCcw className="w-5 h-5 text-lime-600 mx-auto mb-1" />
              <div className="text-xs font-bold text-slate-900">14-Day Guarantee</div>
              <div className="text-[10px] text-slate-500">Money Back Safe</div>
            </div>
          </div>
        </div>

        {/* Right Column: Title, Pricing, Color, Options & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div>
            {/* Brand & Reviews */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                {bike.brand} Official Edition
              </span>
              <div className="flex items-center gap-1.5 text-amber-500 text-sm font-bold">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{bike.rating}</span>
                <span className="text-slate-400 font-normal">({bike.reviewCount} verified reviews)</span>
              </div>
            </div>

            {/* Single H1 for the page */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-950 tracking-tight font-mono">
              {bike.name}
            </h1>

            {/* Tagline */}
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {bike.tagline || bike.description}
            </p>

            {/* Quick Specs Highlight Box */}
            <div className="grid grid-cols-3 gap-2 my-5 p-3.5 rounded-2xl bg-slate-900 text-white font-mono text-center">
              <div className="p-2">
                <Gauge className="w-4 h-4 text-lime-400 mx-auto mb-1" />
                <span className="block text-[10px] text-slate-400 uppercase">Top Speed</span>
                <span className="text-sm font-bold text-white">{bike.topSpeed}</span>
              </div>
              <div className="p-2 border-x border-slate-800">
                <Activity className="w-4 h-4 text-lime-400 mx-auto mb-1" />
                <span className="block text-[10px] text-slate-400 uppercase">Range</span>
                <span className="text-sm font-bold text-white">{bike.range}</span>
              </div>
              <div className="p-2">
                <BatteryCharging className="w-4 h-4 text-lime-400 mx-auto mb-1" />
                <span className="block text-[10px] text-slate-400 uppercase">Charge</span>
                <span className="text-sm font-bold text-white">{bike.chargeTime}</span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 mb-6">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-black text-slate-950 font-mono">
                  £{bike.price.toLocaleString()}
                </span>
                {bike.originalPrice && bike.originalPrice > bike.price && (
                  <span className="text-base text-slate-400 line-through font-mono">
                    £{bike.originalPrice.toLocaleString()}
                  </span>
                )}
                {bike.originalPrice && bike.originalPrice > bike.price && (
                  <span className="px-2 py-0.5 rounded-md bg-red-600 text-white text-xs font-mono font-bold">
                    Save £{(bike.originalPrice - bike.price).toLocaleString()}
                  </span>
                )}
              </div>
              {bike.finance && (
                <div className="mt-1 text-xs text-lime-600 font-mono font-bold">
                  Financing available from {bike.finance} (0% APR for 12 months)
                </div>
              )}
            </div>

            {/* Factory Color Finishes */}
            {bike.colors && bike.colors.length > 0 && (
              <div className="mb-6">
                <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-2.5">
                  Factory Finish: <span className="text-slate-950 font-sans font-bold">{activeColor.name}</span>
                </label>
                <div className="flex items-center gap-3">
                  {bike.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`relative w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                        selectedColorIndex === idx
                          ? 'border-slate-950 ring-2 ring-lime-400 scale-105'
                          : 'border-slate-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColorIndex === idx && (
                        <Check
                          className={`w-4 h-4 ${
                            color.hex.toLowerCase() === '#ffffff' ? 'text-slate-950' : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-xl bg-white p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-950 text-base font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-mono font-bold text-sm text-slate-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-950 text-base font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  id="product-add-to-cart-cta"
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-lime-400 hover:bg-lime-300 active:scale-95 text-slate-950 font-bold text-sm font-mono tracking-wide shadow-md shadow-lime-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Crate (£{(bike.price * quantity).toLocaleString()})</span>
                </button>
              </div>

              {/* Book Test Ride Secondary CTA */}
              <button
                onClick={() => setIsTestRideOpen(true)}
                className="w-full py-3 px-4 rounded-xl border border-slate-300 hover:border-slate-900 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs font-mono transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Bike className="w-4 h-4 text-slate-600" />
                <span>Book a Test Ride Demonstration</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Specifications & Highlights Section */}
      <section className="mt-16 pt-12 border-t border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xl font-black text-slate-950 font-mono uppercase tracking-tight">
              Engineering &amp; Performance Highlights
            </h2>
            <div className="space-y-3">
              {bike.highlights && bike.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                  <Sparkles className="w-4 h-4 text-lime-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-800 leading-snug">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-lime-500/10 border border-lime-500/30 text-slate-800 text-xs leading-relaxed">
              <strong className="block font-bold text-slate-950 mb-1">
                UK &amp; US Technical Support Included:
              </strong>
              Every bike is inspected and certified by our certified high-voltage technicians before crating. 
              Comprehensive user guide and toolkits included.
            </div>
          </div>

          {/* Full Technical Specifications Table */}
          <div className="lg:col-span-7">
            <h2 className="text-xl font-black text-slate-950 font-mono uppercase tracking-tight mb-4">
              Complete Technical Specifications
            </h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <table className="w-full text-xs sm:text-sm text-left">
                <tbody>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600 w-1/3">Motor &amp; Peak Power</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.motor}</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Top Speed</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.topSpeed}</td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Operating Range</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.range}</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Battery Architecture</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.battery}</td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Curb Weight</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.weight}</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Payload Capacity</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.payloadCapacity}</td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Charge Duration</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.chargeTime}</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Braking System</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.brakes}</td>
                  </tr>
                  <tr className="border-b border-slate-100 bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Tire Compound</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.tires}</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Chassis &amp; Frame</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.frame}</td>
                  </tr>
                  <tr className="bg-slate-50/70">
                    <th className="py-3 px-4 font-mono font-bold text-slate-600">Transmission &amp; Gears</th>
                    <td className="py-3 px-4 font-semibold text-slate-900">{bike.gears}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Related Bikes Section with Crawlable Internal Links */}
      {relatedBikes.length > 0 && (
        <section className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 font-mono tracking-tight">
                MORE IN {bike.categoryLabel.toUpperCase()}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Explore comparable electric dirt bikes in this performance tier.
              </p>
            </div>
            <Link
              href={`/category/${bike.category}`}
              className="text-xs sm:text-sm font-mono font-bold text-lime-600 hover:text-lime-700 flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedBikes.map((relBike) => (
              <article
                key={relBike.id}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col hover:shadow-lg transition-all"
              >
                <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
                  <Link href={`/product/${relBike.id}`} className="block w-full h-full">
                    <Image
                      src={relBike.image}
                      alt={`${relBike.brand} ${relBike.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-500">{relBike.brand}</div>
                    <h3 className="text-sm font-bold text-slate-950 group-hover:text-lime-600 transition-colors">
                      <Link href={`/product/${relBike.id}`}>{relBike.name}</Link>
                    </h3>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-slate-900">
                      £{relBike.price.toLocaleString()}
                    </span>
                    <Link
                      href={`/product/${relBike.id}`}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-mono font-bold"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
