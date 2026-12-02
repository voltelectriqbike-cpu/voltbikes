'use client';

import React from 'react';
import { TESTIMONIALS_DATA } from '@/lib/bikes-data';
import { Star, CheckCircle2, Quote, ShieldCheck } from 'lucide-react';

export function Testimonials() {
  const pressQuotes = [
    { source: 'Wired Magazine', quote: 'The Volt Urban Apex redefines what an electric commuter should feel like — nimble, silent, and effortlessly fast.' },
    { source: 'TechRadar Mobility', quote: 'Rated Best All-Terrain E-Bike 2026 for the TrailStorm X with an incredible 95Nm of hill-climbing torque.' },
    { source: 'CleanTechnica', quote: 'Volt Bikes has mastered the holy trinity of e-bikes: automotive-grade batteries, hydraulic safety, and honest pricing.' },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-lime-400 font-mono">
            Real Rider Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Over 25,000+ City &amp; Trail Miles Logged
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Hear from daily urban commuters, gravel explorers, and technology editors.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-slate-900/80 p-7 rounded-3xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all shadow-lg"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-lime-400 bg-lime-400/10 px-2 py-0.5 rounded-full border border-lime-400/20">
                    {t.model}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-slate-700" />

                <p className="text-sm text-slate-300 leading-relaxed italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{t.name}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
                {t.verified && (
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Owner</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Press Quotes Grid */}
        <div className="pt-10 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pressQuotes.map((p, idx) => (
            <div key={idx} className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/60">
              <p className="text-xs text-slate-300 italic leading-relaxed">&ldquo;{p.quote}&rdquo;</p>
              <p className="text-xs font-bold text-cyan-400 font-mono mt-3 uppercase tracking-wider">— {p.source}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
