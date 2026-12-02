'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  Zap,
  Shield,
  Gauge,
  BatteryCharging,
  Compass,
  ArrowRight,
  Flame,
  CheckCircle2,
  Sparkles,
  Layers
} from 'lucide-react';

export function FeaturedImageShowcase() {
  const { setIsTestRideOpen, setIsCartOpen } = useCart();
  const [activeHotspot, setActiveHotspot] = useState<number | null>(0);

  const hotspots = [
    {
      id: 0,
      title: '72V High-Output Powertrain',
      desc: 'Instant brushless PMSM motor delivering up to 12.5kW peak electric torque with zero clutch lag.',
      tag: 'Powertrain',
      x: '35%',
      y: '55%'
    },
    {
      id: 1,
      title: 'Inverted MX Air Suspension',
      desc: 'Fully adjustable compression and rebound damping with 200mm wheel travel for rough trail terrain.',
      tag: 'Chassis',
      x: '70%',
      y: '45%'
    },
    {
      id: 2,
      title: 'Quick-Swap Lithium Battery',
      desc: 'High-density Samsung/LG cells with smart BMS, removable in under 15 seconds for rapid recharging.',
      tag: 'Battery',
      x: '48%',
      y: '40%'
    }
  ];

  return (
    <section id="featured-showcase" className="py-16 sm:py-20 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Neon Grid Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Homepage Showcase</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            The New Era of{' '}
            <span className="bg-gradient-to-r from-lime-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Electric Dirt Bikes
            </span>
          </h2>
          
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Engineered from aerospace-grade alloy with ultra-responsive electric throttles, our electric dirt bikes deliver silent trail exploration and blistering motocross performance without petrol or noise complaints.
          </p>
        </div>

        {/* Featured Image Showcase Display Card */}
        <div className="bg-slate-900/90 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
          
          {/* Main Visual Banner */}
          <div className="relative h-[360px] sm:h-[480px] lg:h-[540px] w-full overflow-hidden group">
            <Image
              src="/featured-dirtbike.jpg"
              alt="Featured Electric Dirt Bike in Motion on Off-Road Mountain Terrain"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              priority
              referrerPolicy="no-referrer"
            />
            
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/50" />

            {/* Top Left Floating Tag */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex flex-wrap items-center gap-2 z-10">
              <span className="px-3 py-1 rounded-xl bg-lime-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-current" />
                Featured Electric Dirt Bike
              </span>
              <span className="px-3 py-1 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white font-mono text-xs font-semibold">
                Off-Road Trail MX Edition
              </span>
            </div>

            {/* Interactive Hotspot Buttons on Image */}
            {hotspots.map((spot) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => setActiveHotspot(spot.id)}
                style={{ top: spot.y, left: spot.x }}
                aria-label={`Inspect ${spot.title}`}
                className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 group/spot cursor-pointer transition-all duration-300 ${
                  activeHotspot === spot.id ? 'scale-125' : 'hover:scale-110'
                }`}
              >
                <span className="relative flex h-8 w-8 items-center justify-center">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    activeHotspot === spot.id ? 'bg-lime-400' : 'bg-cyan-400'
                  }`} />
                  <span className={`relative inline-flex rounded-full h-7 w-7 items-center justify-center font-mono text-xs font-black shadow-lg border-2 ${
                    activeHotspot === spot.id
                      ? 'bg-lime-400 text-slate-950 border-white'
                      : 'bg-slate-950 text-cyan-300 border-cyan-400'
                  }`}>
                    {spot.id + 1}
                  </span>
                </span>
              </button>
            ))}

            {/* Bottom Overlay Content */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-xl space-y-1">
                <p className="text-xs font-mono font-bold text-lime-400 uppercase tracking-wider">
                  Flagship Performance
                </p>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Silent Stealth. Unstoppable Torque.
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
                  Ride where petrol dirt bikes are banned. Instant 100% torque from 0 RPM with regenerative braking and zero air emissions.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  id="featured-image-book-ride-btn"
                  onClick={() => setIsTestRideOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
                >
                  <Compass className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Book Demo Ride</span>
                </button>
                <a
                  id="featured-image-shop-cta"
                  href="#shop"
                  className="px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-xs font-black font-mono tracking-wide shadow-lg shadow-lime-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View 4 Featured Bikes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Hotspot Info & Technical Specs Bar */}
          <div className="p-6 sm:p-8 bg-slate-950/95 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotspots.map((spot) => {
              const isSelected = activeHotspot === spot.id;
              return (
                <div
                  key={spot.id}
                  onClick={() => setActiveHotspot(spot.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-lime-400 ring-1 ring-lime-400/40 shadow-lg'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${
                      isSelected ? 'bg-lime-400 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}>
                      Feature #{spot.id + 1} • {spot.tag}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                    )}
                  </div>
                  <h4 className={`text-sm font-bold mb-1 ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {spot.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {spot.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 4 Feature Badges Bottom Ribbon */}
          <div className="px-6 py-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-300">
              <Zap className="w-4 h-4 text-lime-400" />
              <span>Instant Electric Torque (0 RPM)</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <BatteryCharging className="w-4 h-4 text-emerald-400" />
              <span>Fast 3-Hour Rapid Charging</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>2-Year Battery &amp; Frame Warranty</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-lime-400" />
              <span>90% Pre-Assembled Delivery</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
