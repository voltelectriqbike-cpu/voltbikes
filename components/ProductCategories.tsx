'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { BIKE_PRODUCTS, ACCESSORIES_DATA } from '@/lib/bikes-data';
import {
  Layers,
  Zap,
  Gauge,
  BatteryCharging,
  ArrowRight,
  Shield,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal,
  Compass,
  Bike,
  Mountain,
  PackageCheck,
  ShoppingBag
} from 'lucide-react';

interface CategoryCardInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  accentColor: string;
  badge: string;
  image: string;
  specs: {
    label: string;
    value: string;
  }[];
  keyFeatures: string[];
  associatedBikeId?: string;
  priceStart: number;
}

const CATEGORY_ITEMS: CategoryCardInfo[] = [
  {
    id: 'adult-offroad',
    title: 'Adult Off-Road MX',
    subtitle: '11kW - 60kW Race-Ready Electric Dirt Bikes',
    description: 'Engineered for motocross tracks, enduro trails, and extreme climbs. Instant electric torque, adjustable inverted suspension forks, and zero clutch maintenance.',
    icon: Mountain,
    accentColor: 'text-lime-500 border-lime-500/30 bg-lime-500/10',
    badge: 'Motocross & Trail',
    image: 'https://volttrail.org/images/product-ultra-bee.jpg',
    specs: [
      { label: 'Peak Power', value: '11kW - 60kW' },
      { label: 'Top Speed', value: '55 - 68 MPH' },
      { label: 'Range', value: '50 - 70 Miles' },
      { label: 'Weight', value: '58 - 85 kg' },
    ],
    keyFeatures: [
      'Sur-Ron, Talaria, Stark Varg & E Ride Pro flagship models',
      'Hydraulic 4-piston disc brakes with oversized 203mm rotors',
      'Fast-swap lithium battery architecture with multi-mode throttle curves'
    ],
    associatedBikeId: 'ultra-bee',
    priceStart: 3199
  },
  {
    id: 'road-legal',
    title: 'Road Legal Dual-Sport (L1e)',
    subtitle: 'Type-Approved for UK/EU Roads & Trails',
    description: 'Factory road-legal models equipped with mirrors, indicators, horn, high-beam headlights, and license plate mounts. Perfect for CBT/L-plate riders aged 16+.',
    icon: Bike,
    accentColor: 'text-cyan-500 border-cyan-500/30 bg-cyan-500/10',
    badge: 'Road Legal L1e',
    image: 'https://volttrail.org/images/product-lbx-road.jpg',
    specs: [
      { label: 'Approval', value: 'L1e / Dual-Sport' },
      { label: 'Top Speed', value: '28 MPH / Unrestricted' },
      { label: 'Range', value: '45 - 73 Miles' },
      { label: 'Charge Time', value: '3.0 Hours' },
    ],
    keyFeatures: [
      'Full road lighting kit, direction indicators & horn',
      'Type-approved for 16+ riders with CBT or AM/A1 license',
      'Dual-purpose knobbly all-weather street and off-road tyres'
    ],
    associatedBikeId: 'lbx-road',
    priceStart: 3499
  },
  {
    id: 'kids-youth',
    title: 'Kids & Youth Dirt Bikes',
    subtitle: 'Safe, Adjustable Speed Limiters for Ages 6–14',
    description: 'Purpose-built electric dirt bikes designed to build confidence. Features adjustable speed and throttle limiters, responsive disc brakes, and rugged steel/alloy frames.',
    icon: SlidersHorizontal,
    accentColor: 'text-amber-500 border-amber-500/30 bg-amber-500/10',
    badge: 'Youth & Junior MX',
    image: 'https://volttrail.org/images/product-ktm-sxe5.jpg',
    specs: [
      { label: 'Motor', value: '350W - 5kW' },
      { label: 'Top Speed', value: '15 - 28 MPH' },
      { label: 'Age Group', value: 'Ages 6 - 14' },
      { label: 'Safety', value: 'Parent Limiters' },
    ],
    keyFeatures: [
      'KTM SX-E, RFN Warrior & FunBikes MXR youth ranges',
      'Key-controlled parent speed & power throttle limiters',
      'Lightweight low standover height with knobbly grip tyres'
    ],
    associatedBikeId: 'ktm-sxe5',
    priceStart: 325
  },
  {
    id: 'balance-bikes',
    title: 'Electric Balance Bikes',
    subtitle: 'Revvi 12" to 20" For Toddlers & Kids (Ages 2–10)',
    description: 'The ultimate training bikes for young riders. Lightweight frames, low seat heights, dual speed modes, and freewheel balance training.',
    icon: PackageCheck,
    accentColor: 'text-violet-500 border-violet-500/30 bg-violet-500/10',
    badge: 'Revvi Training',
    image: 'https://volttrail.org/images/product-revvi-16.jpg',
    specs: [
      { label: 'Wheel Sizes', value: '12" / 16" / 20"' },
      { label: 'Top Speed', value: '10 - 22 MPH' },
      { label: 'Weight', value: '9 - 12 kg' },
      { label: 'Ages', value: '2 to 10 Yrs' },
    ],
    keyFeatures: [
      'Revvi genuine electric balance bikes with quick-release batteries',
      'Dual & triple speed limiter settings for progression',
      'Rear disc brake with easy-reach youth brake lever'
    ],
    associatedBikeId: 'revvi-16',
    priceStart: 325
  }
];

export function ProductCategories() {
  const { setQuickViewBike, addBikeToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('adult-offroad');

  const activeCategoryData = CATEGORY_ITEMS.find((c) => c.id === selectedCategory) || CATEGORY_ITEMS[0];
  const matchingBike = BIKE_PRODUCTS.find((b) => b.id === activeCategoryData.associatedBikeId) || BIKE_PRODUCTS[0];

  return (
    <section id="categories" className="py-20 bg-white text-slate-900 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider mb-2 border border-cyan-200 font-mono">
              <Layers className="w-3.5 h-3.5 text-cyan-600" />
              <span>Engineered Lineups</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
              Electric Dirt Bike Categories
            </h2>
            <p className="text-slate-600 text-base max-w-2xl mt-2">
              From championship-winning adult motocross machines to street-legal commuters and youth electric balance bikes, find the exact ride tailored to your skill and terrain.
            </p>
          </div>

          <a
            href="#shop"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-lime-700 font-mono"
          >
            <span>View All {BIKE_PRODUCTS.length} Scraped Models</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Category Navigation Pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {CATEGORY_ITEMS.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`category-select-card-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 text-white border-slate-950 shadow-lg scale-[1.02]'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-lime-400 text-slate-950' : 'bg-white text-slate-700 border border-slate-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ${
                      isSelected ? 'bg-slate-800 text-lime-400' : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    From £{cat.priceStart.toLocaleString()}
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-snug">{cat.title}</h3>
                  <p
                    className={`text-xs mt-0.5 line-clamp-1 ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {cat.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Showcase Bento */}
        <div className="bg-slate-50 rounded-3xl border border-slate-200 p-6 lg:p-10 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Showcase Copy & Specs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold font-mono">
                <span className="w-2 h-2 rounded-full bg-lime-500" />
                <span>{activeCategoryData.badge}</span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
                  {activeCategoryData.title}
                </h3>
                <p className="text-sm font-semibold text-lime-700 mt-1 font-mono">
                  {activeCategoryData.subtitle}
                </p>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  {activeCategoryData.description}
                </p>
              </div>

              {/* Category Benchmark Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 border-y border-slate-200">
                {activeCategoryData.specs.map((spec) => (
                  <div key={spec.label} className="bg-white p-3 rounded-xl border border-slate-200/80 text-center">
                    <p className="text-[10px] uppercase font-bold text-slate-500 font-mono">{spec.label}</p>
                    <p className="text-sm font-extrabold text-slate-950 font-mono mt-0.5">{spec.value}</p>
                  </div>
                ))}
              </div>

              {/* Key Features List */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase text-slate-700 font-mono tracking-wider">
                  Category Highlights:
                </p>
                {activeCategoryData.keyFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-lime-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  id={`view-category-page-${activeCategoryData.id}`}
                  href={`/category/${activeCategoryData.id}`}
                  className="px-5 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs tracking-wider uppercase font-mono shadow-md shadow-lime-500/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Explore All {activeCategoryData.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {matchingBike && (
                  <Link
                    id={`category-detail-link-${matchingBike.id}`}
                    href={`/product/${matchingBike.id}`}
                    className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>View {matchingBike.name}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Showcase Image Card */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 w-full rounded-2xl bg-white border border-slate-200 overflow-hidden p-6 flex items-center justify-center shadow-inner group">
                <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-500">
                  <Image
                    src={activeCategoryData.image}
                    alt={activeCategoryData.title}
                    fill
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {matchingBike && (
                  <div className="absolute bottom-4 right-4 bg-slate-900/90 text-white backdrop-blur-md px-3.5 py-2 rounded-xl text-xs flex items-center gap-2 border border-slate-700">
                    <span className="font-mono text-lime-400 font-bold">Featured:</span>
                    <span className="font-semibold">{matchingBike.name}</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
