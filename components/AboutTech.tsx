'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  BatteryCharging,
  ShieldCheck,
  Smartphone,
  Disc,
  Zap,
  Gauge,
  Sliders,
  Sparkles,
  Layers,
  Cpu,
  RefreshCw,
  Award
} from 'lucide-react';

export function AboutTech() {
  // Interactive Range Calculator State
  const [riderWeight, setRiderWeight] = useState<number>(165); // in lbs
  const [assistMode, setAssistMode] = useState<'eco' | 'tour' | 'turbo'>('tour');
  const [terrain, setTerrain] = useState<'flat' | 'rolling' | 'steep'>('rolling');

  // Calculation formula
  const baseRange = 60; // 60 miles on baseline
  const weightFactor = (180 - riderWeight) * 0.12;
  const assistMultiplier = assistMode === 'eco' ? 1.35 : assistMode === 'tour' ? 1.0 : 0.72;
  const terrainMultiplier = terrain === 'flat' ? 1.2 : terrain === 'rolling' ? 1.0 : 0.75;
  const calculatedEstimatedRange = Math.round(
    Math.max(25, (baseRange + weightFactor) * assistMultiplier * terrainMultiplier)
  );

  return (
    <section id="about-tech" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Story Header */}
        <div className="max-w-3xl mb-16" id="about">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-cyan-400/20 font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>The Volt Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Accelerating Clean Urban Mobility &amp; Engineering Mastery
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
            Founded with a singular conviction: cities shouldn&apos;t be suffocated by gridlock, noise, and fossil fuels. Volt designs electric bicycles that combine aerospace metallurgy, automotive battery safety, and instantaneous electric torque to transform daily commuting into the highlight of your day.
          </p>
        </div>

        {/* 4 Technical Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          
          {/* Pillar 1 */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400">
              <BatteryCharging className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Removable Samsung 21700 Cells</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automotive-grade lithium battery array with smart thermal BMS protection. Fast-charge to 80% in 90 minutes, lockable with key, rated for 1,000+ full recharge cycles.
            </p>
            <div className="pt-2 text-[11px] font-mono text-lime-400 font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3" />
              <span>IPX6 Weather-Sealed</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <Disc className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Quad-Piston Hydraulic Brakes</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              203mm heat-dissipation rotors paired with electronic motor cut-off sensors. Provides 40% shorter wet-weather stopping distance and zero hand fatigue.
            </p>
            <div className="pt-2 text-[11px] font-mono text-cyan-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>Instant Power Cutoff</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">VoltOS Smart App &amp; GPS Lock</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Bluetooth auto-unlock, cellular GPS anti-theft tracking, custom power tuning curves, ride telemetry history, and over-the-air firmware upgrades.
            </p>
            <div className="pt-2 text-[11px] font-mono text-amber-400 font-semibold flex items-center gap-1">
              <RefreshCw className="w-3 h-3" />
              <span>OTA Firmware Updates</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">2-Year Comprehensive Warranty</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full bumper-to-bumper protection on frame, motor, battery, and controller. Backed by 150+ certified local service partner bike shops across the country.
            </p>
            <div className="pt-2 text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" />
              <span>150+ Partner Shops</span>
            </div>
          </div>

        </div>

        {/* Interactive Battery Range Calculator */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-lime-400 font-mono">
                  Real-World Range Simulator
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  How Far Can You Ride on a Single Charge?
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  Adjust rider weight, pedal assist mode, and hill gradient to preview real battery performance.
                </p>
              </div>

              {/* Slider 1: Rider Weight */}
              <div className="space-y-2 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-slate-300">Rider + Cargo Weight:</span>
                  <span className="font-mono text-lime-400 font-bold">{riderWeight} lbs ({Math.round(riderWeight * 0.453)} kg)</span>
                </div>
                <input
                  type="range"
                  min="110"
                  max="280"
                  step="5"
                  value={riderWeight}
                  onChange={(e) => setRiderWeight(Number(e.target.value))}
                  className="w-full accent-lime-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>110 lbs</span>
                  <span>195 lbs (Avg)</span>
                  <span>280 lbs</span>
                </div>
              </div>

              {/* Selector 2: Assist Level */}
              <div className="space-y-2 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs font-semibold text-slate-300 block mb-2">Pedal Assist Mode:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'eco', label: 'Eco (Level 1-2)', desc: 'Max Efficiency' },
                    { id: 'tour', label: 'Tour (Level 3)', desc: 'Balanced City' },
                    { id: 'turbo', label: 'Turbo (Level 5)', desc: 'Full 32 MPH' },
                  ].map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setAssistMode(mode.id as any)}
                      className={`p-2.5 rounded-xl text-left border transition-all ${
                        assistMode === mode.id
                          ? 'bg-slate-800 border-lime-400 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <p className="text-xs font-bold">{mode.label}</p>
                      <p className="text-[10px] opacity-75">{mode.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector 3: Terrain Type */}
              <div className="space-y-2 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs font-semibold text-slate-300 block mb-2">Elevation &amp; Route Profile:</span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'flat', label: 'Flat Pavement', desc: 'Coastal / City' },
                    { id: 'rolling', label: 'Rolling Hills', desc: 'Urban Incline' },
                    { id: 'steep', label: 'Mountain Trails', desc: 'Steep Climbing' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTerrain(t.id as any)}
                      className={`p-2.5 rounded-xl text-left border transition-all ${
                        terrain === t.id
                          ? 'bg-slate-800 border-cyan-400 text-white'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <p className="text-xs font-bold">{t.label}</p>
                      <p className="text-[10px] opacity-75">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right: Calculated Output Card */}
            <div className="lg:col-span-5 bg-slate-950 p-8 rounded-3xl border border-slate-800 text-center space-y-6 flex flex-col justify-center items-center">
              <div className="w-16 h-16 rounded-3xl bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400">
                <Gauge className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Estimated Range Per Full Charge
                </span>
                <div className="flex items-baseline justify-center gap-1 mt-2">
                  <span className="text-6xl sm:text-7xl font-black text-lime-400 font-mono tracking-tight">
                    {calculatedEstimatedRange}
                  </span>
                  <span className="text-2xl font-bold text-white font-mono">Miles</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  ≈ {Math.round(calculatedEstimatedRange * 1.609)} Kilometers of continuous powered riding
                </p>
              </div>

              <div className="w-full pt-4 border-t border-slate-800 grid grid-cols-2 gap-3 text-left text-xs">
                <div className="p-3 rounded-xl bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Weekly Commute:</span>
                  <strong className="text-white">5 Days without plug-in</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-900">
                  <span className="text-[10px] text-slate-400 block">Electricity Cost:</span>
                  <strong className="text-emerald-400">~£0.15 per full charge</strong>
                </div>
              </div>

              <a
                href="#shop"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all text-center block font-mono"
              >
                Find High-Range Models →
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
