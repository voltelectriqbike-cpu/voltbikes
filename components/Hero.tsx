'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { BIKE_PRODUCTS } from '@/lib/bikes-data';
import {
  Zap,
  BatteryCharging,
  Gauge,
  Timer,
  Compass,
  ArrowRight,
  Shield,
  Sparkles,
  CheckCircle2,
  Flame,
  Star,
  ChevronRight
} from 'lucide-react';

export function Hero() {
  const { setIsTestRideOpen, addBikeToCart, setQuickViewBike, setIsCartOpen } = useCart();
  
  // 4 premier featured electric dirt bikes for quick preview (Ultra Bee removed per user request)
  const featuredFour = BIKE_PRODUCTS.filter((b) =>
    ['stark-ex', 'talaria-sting-r', 'eride-ss', 'storm-bee'].includes(b.id)
  );
  const featuredBikes = featuredFour.length === 4 ? featuredFour : BIKE_PRODUCTS.filter((b) => b.id !== 'ultra-bee').slice(0, 4);

  const [selectedHeroIndex, setSelectedHeroIndex] = useState(0);
  const currentBike = featuredBikes[selectedHeroIndex] || featuredBikes[0];

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] bg-slate-950 text-white overflow-hidden flex flex-col justify-between border-b border-slate-800"
    >
      {/* 1. Full Length Cover Image Layer */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <Image
          src="/hero-cover.jpg"
          alt="High-Performance Electric Dirt Bikes on Off-Road Terrain"
          fill
          priority
          className="object-cover object-center scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Subtle Dark & Vignette Gradients for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/50 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-slate-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-lime-500/10 via-transparent to-transparent" />
      </div>

      {/* 2. Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Hero Main Copy & Keyword Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Keyword Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-lime-400/40 text-lime-400 backdrop-blur-md shadow-lg">
              <span className="flex h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">
                Electric Dirt Bikes • Sur-Ron &amp; Talaria
              </span>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">| 4 Featured Models</span>
            </div>

            {/* Main Primary Keyword H1 Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
              Unleash Raw Electric Power:{' '}
              <span className="bg-gradient-to-r from-lime-400 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                Electric Dirt Bikes
              </span>{' '}
              &amp; Off-Road Motocross.
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Experience explosive 0-RPM torque, whisper-quiet trail access, and zero petrol maintenance. Explore our 4 premier featured electric dirt bikes built for brutal jumps, single-track exploration, and off-road domination.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                id="hero-explore-featured-btn"
                href="/shop"
                className="px-7 py-4 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-sm tracking-wide shadow-xl shadow-lime-500/25 transition-all duration-200 flex items-center gap-2 font-mono group active:scale-95 cursor-pointer"
              >
                <span>Shop 4 Featured Bikes</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                id="hero-view-featured-image-btn"
                href="#featured-showcase"
                className="px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 font-bold text-sm transition-all duration-200 flex items-center gap-2 backdrop-blur-md shadow-md cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Featured Tech Showcase</span>
              </a>

              <button
                id="hero-book-test-ride-btn"
                onClick={() => setIsTestRideOpen(true)}
                className="px-5 py-4 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/80 text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer backdrop-blur-md"
              >
                <Compass className="w-4 h-4 text-lime-400" />
                <span>Book Demo Ride</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800/80 text-left">
              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                  <Gauge className="w-3.5 h-3.5 text-lime-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Top Speed</span>
                </div>
                <p className="text-sm font-black text-white font-mono">Up to 60+ MPH</p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                  <BatteryCharging className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Range</span>
                </div>
                <p className="text-sm font-black text-white font-mono">Up to 65+ Miles</p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Peak Power</span>
                </div>
                <p className="text-sm font-black text-white font-mono">12.5kW PMSM</p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
                <div className="flex items-center gap-1 text-slate-400 mb-0.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Warranty</span>
                </div>
                <p className="text-sm font-black text-white font-mono">2-Year Full</p>
              </div>
            </div>

          </div>

          {/* Right Column: Featured Dirt Bike Interactive Live Spotlight Card */}
          <div className="lg:col-span-5 space-y-4">
            <div
              id="hero-featured-bike-card"
              className="bg-slate-900/90 backdrop-blur-xl p-6 rounded-3xl border border-slate-800 shadow-2xl space-y-4 relative overflow-hidden"
            >
              {/* Card Top Info */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-lime-400 text-slate-950">
                      Featured #{selectedHeroIndex + 1}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {currentBike.brand} • {currentBike.categoryLabel}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    <Link href={`/product/${currentBike.id}`} className="hover:underline">
                      {currentBike.name}
                    </Link>
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-2xl font-black text-lime-400 font-mono">
                    £{currentBike.price.toLocaleString()}
                  </span>
                  {currentBike.originalPrice && currentBike.originalPrice > currentBike.price && (
                    <span className="block text-xs line-through text-slate-500 font-mono">
                      £{currentBike.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {/* Bike Image Display */}
              <div className="relative h-48 sm:h-56 w-full rounded-2xl bg-gradient-to-b from-slate-950/80 to-slate-900/60 border border-slate-800 flex items-center justify-center p-3 overflow-hidden group/img">
                <Link href={`/product/${currentBike.id}`} className="relative w-full h-full block">
                  <Image
                    src={currentBike.image}
                    alt={`${currentBike.brand} ${currentBike.name} Electric Dirt Bike`}
                    fill
                    className="object-contain drop-shadow-2xl group-hover/img:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                
                {/* Floating Tag */}
                <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-1.5 backdrop-blur-md max-w-[85%] truncate pointer-events-none">
                  <Flame className="w-3 h-3 text-lime-400 shrink-0" />
                  <span className="font-medium truncate">{currentBike.tagline}</span>
                </div>
              </div>

              {/* Spec Pill Highlights */}
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">Top Speed</span>
                  <span className="font-bold text-white">{currentBike.topSpeed}</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">Range</span>
                  <span className="font-bold text-lime-400">{currentBike.range}</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block uppercase">Motor</span>
                  <span className="font-bold text-cyan-400 truncate block">{currentBike.motor.split(' ')[0]}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-1">
                <Link
                  id="hero-preview-quick-view-btn"
                  href={`/product/${currentBike.id}`}
                  className="w-1/2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all text-center flex items-center justify-center"
                >
                  View Full Specs
                </Link>
                <button
                  id="hero-preview-add-to-bag-btn"
                  onClick={() => {
                    addBikeToCart(currentBike);
                    setIsCartOpen(true);
                  }}
                  className="w-1/2 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-xs font-black font-mono shadow-md shadow-lime-500/20 transition-all text-center active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Order Now</span>
                </button>
              </div>

              {/* Switch Between 4 Featured Models */}
              <div className="pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono text-slate-400 uppercase font-bold">
                    4 Featured Electric Dirt Bikes:
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {featuredBikes.map((bike, idx) => (
                    <button
                      key={bike.id}
                      type="button"
                      id={`hero-switch-featured-${bike.id}`}
                      onClick={() => setSelectedHeroIndex(idx)}
                      className={`p-1.5 rounded-xl text-center text-[10px] font-mono transition-all cursor-pointer border truncate ${
                        selectedHeroIndex === idx
                          ? 'bg-lime-400 text-slate-950 border-lime-300 font-black shadow-md'
                          : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      <span className="block truncate font-bold">#{idx + 1}</span>
                      <span className="block truncate text-[9px]">{bike.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* 3. Bottom Guarantee Ribbon */}
      <div className="w-full bg-slate-950/90 border-t border-slate-800/90 py-3.5 px-4 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime-400" />
            <span className="text-slate-300 font-bold">Main Focus: High-Performance Electric Dirt Bikes</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">✓ Instant 0-RPM Torque</span>
            <span className="hidden md:inline">✓ Zero Petrol / Silent Access</span>
            <span className="text-lime-400 font-bold">✓ 4 Featured Models In Stock</span>
          </div>
        </div>
      </div>
    </section>
  );
}

