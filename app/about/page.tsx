import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { TESTIMONIALS_DATA } from '@/lib/bikes-data';
import { SITE_URL, SITE_NAME, getBreadcrumbSchema } from '@/lib/seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartProvider } from '@/lib/cart-context';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { TestRideModal } from '@/components/TestRideModal';
import { ContactModal } from '@/components/ContactModal';
import { LegalModal } from '@/components/LegalModal';
import { OrderSuccessModal } from '@/components/OrderSuccessModal';
import { ToastContainer } from '@/components/Toast';
import {
  ChevronRight,
  Zap,
  ShieldCheck,
  Award,
  Cpu,
  BatteryCharging,
  Gauge,
  Star,
  CheckCircle2,
  Wrench
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Electric Volt Bikes | Electric Motocross Engineering & Innovation',
  description:
    'Learn about Electric Volt Bikes: our dedication to next-generation electric dirt bikes, zero-emission high-output PMSM motors, high-density lithium battery systems, and factory-backed warranties.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Volt Bikes | Electric Motocross Innovation',
    description:
      'Pioneering the electric dirt bike revolution with Sur-Ron, Talaria, Stark Varg, and KTM high-voltage engineering.',
    url: `${SITE_URL}/about`,
    type: 'website',
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${SITE_URL}/about/#about`,
    url: `${SITE_URL}/about`,
    name: `About ${SITE_NAME}`,
    description:
      'Premier distributor and technical customizer of high-performance electric dirt bikes and e-mobility machines.',
    mainEntity: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About & Technology', url: '/about' },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="about-page-main" className="flex-1">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">About &amp; Technology</span>
            </div>
          </nav>

          {/* Hero Banner */}
          <section className="bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <Cpu className="w-3.5 h-3.5" />
                <span>Next-Gen Powertrain Architecture</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-mono">
                THE ELECTRIC DIRT BIKE REVOLUTION
              </h1>
              <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Electric Volt Bikes was founded by passionate motocross riders and electrical engineers with one mission: 
                to replace loud, high-maintenance combustion engines with unmatched electric torque, instant throttle response, 
                and zero emissions.
              </p>
            </div>
          </section>

          {/* Core Technology Pillars */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 font-mono tracking-tight">
                OUR ENGINEERING PILLARS
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Why high-output electric powertrains dominate the future of trail and track riding.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-lime-400 flex items-center justify-center text-slate-950 mb-4 shadow-sm">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-950 font-mono">Instant Linear Torque</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Permanent magnet synchronous motors (PMSM) deliver 100% of maximum torque from zero RPM. No clutch slipping, no stall anxiety, and explosive corner exits.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-lime-400 mb-4 shadow-sm">
                  <BatteryCharging className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-950 font-mono">High-Drain Lithium BMS</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  High-capacity 60V, 72V, and 360V lithium packs with active thermal balancing. Charge to 80% in under 2 hours via standard domestic sockets or fast-chargers.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/90 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-2xl bg-lime-400 flex items-center justify-center text-slate-950 mb-4 shadow-sm">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-950 font-mono">Near-Zero Maintenance</h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No oil changes, no piston top-ends, no spark plugs, and no carburettor jets to clean. Spend your weekends riding instead of rebuilding engines.
                </p>
              </div>
            </div>
          </section>

          {/* Testimonials */}
          <section className="py-16 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                  TRUSTED BY PROFESSIONAL RIDERS
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Read firsthand feedback from enduro champions and weekend trail riders.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {TESTIMONIALS_DATA.map((t) => (
                  <div
                    key={t.id}
                    className="p-6 rounded-3xl bg-slate-800/70 border border-slate-700/80 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-amber-400 mb-3">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-sm text-slate-300 italic leading-relaxed mb-4">
                        &ldquo;{t.comment}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-700/80">
                      <div className="font-bold text-white text-sm font-mono">{t.name}</div>
                      <div className="text-xs text-lime-400">{t.role}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-1">Riding {t.model}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Action CTA Banner */}
          <section className="py-16 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <h2 className="text-3xl font-black text-slate-950 font-mono tracking-tight">
                READY TO EXPERIENCE ELECTRIC TORQUE?
              </h2>
              <p className="mt-3 text-sm text-slate-600 max-w-lg mx-auto">
                Explore our full inventory with nationwide insured crate delivery and 2-year warranty.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/shop"
                  className="px-8 py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-mono font-bold text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <span>Explore Bike Inventory</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-sm transition-all"
                >
                  <span>Visit a Showroom</span>
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {/* Global Slide-Overs & Modals */}
        <CartDrawer />
        <QuickViewModal />
        <TestRideModal />
        <ContactModal />
        <LegalModal />
        <OrderSuccessModal />
        <ToastContainer />
      </div>
    </CartProvider>
  );
}
