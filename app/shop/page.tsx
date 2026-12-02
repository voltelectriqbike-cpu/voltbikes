import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { BIKE_PRODUCTS, ACCESSORIES_DATA } from '@/lib/bikes-data';
import { SITE_URL, SITE_NAME, getItemListSchema, getBreadcrumbSchema } from '@/lib/seo';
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
import { ShopCatalogClient } from '@/components/ShopCatalogClient';
import { ChevronRight, ShieldCheck, Zap, Truck, Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shop All Electric Dirt Bikes & Motocross E-Bikes',
  description:
    'Explore the complete lineup of Sur-Ron, Talaria, Stark Varg, and KTM electric dirt bikes. Compare power, top speed, range, and fast charging with UK & US nationwide insured freight.',
  alternates: {
    canonical: '/shop',
  },
  openGraph: {
    title: 'Shop All Electric Dirt Bikes | Electric Volt Bikes',
    description:
      'Compare high-performance electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM. 11kW to 60kW peak power with 2-year warranty.',
    url: `${SITE_URL}/shop`,
    type: 'website',
  },
};

export default function ShopPage() {
  const itemListSchema = getItemListSchema(BIKE_PRODUCTS, 'Electric Dirt Bikes Catalog');
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Shop Catalog', url: '/shop' },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="shop-catalog-main" className="flex-1">
          {/* Breadcrumb Navigation Bar */}
          <div className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">Shop Bikes</span>
            </div>
          </div>

          {/* Shop Hero Header */}
          <section className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <Zap className="w-3.5 h-3.5" />
                <span>Full Official Range In Stock</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-mono">
                ELECTRIC DIRT BIKES CATALOG
              </h1>
              <p className="mt-3 text-slate-400 max-w-3xl text-sm sm:text-base leading-relaxed">
                Discover the world&apos;s leading high-output electric motocross machines. Featuring factory-backed warranties, 
                plug-and-play lithium battery architecture, and zero emissions trail performance.
              </p>

              {/* Guarantees Bar */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Insured Crate Delivery</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>2-Year Comprehensive Warranty</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Certified UK/US Dealer</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>0% Finance Available</span>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Filter & Server-rendered Products Listing */}
          <ShopCatalogClient initialBikes={BIKE_PRODUCTS} />
        </main>

        <Footer />

        {/* Global Modals */}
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
