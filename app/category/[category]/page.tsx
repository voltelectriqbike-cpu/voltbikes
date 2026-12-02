import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BIKE_PRODUCTS, BikeProduct } from '@/lib/bikes-data';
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
import { ChevronRight, ShieldCheck, Zap, Truck, Star, Eye, ShoppingBag } from 'lucide-react';
import { CategoryListingClient } from '@/components/CategoryListingClient';

interface Props {
  params: Promise<{ category: string }>;
}

const CATEGORY_META: Record<
  string,
  {
    title: string;
    description: string;
    heading: string;
    subheading: string;
  }
> = {
  'adult-offroad': {
    title: 'Adult Off-Road MX Electric Dirt Bikes | 11kW - 60kW Motocross',
    description:
      'High-performance adult electric motocross and off-road dirt bikes. Explore Sur-Ron Ultra Bee, Storm Bee, Stark Varg, and Talaria Sting with nationwide freight delivery.',
    heading: 'ADULT OFF-ROAD MX BIKES',
    subheading:
      'Engineered for enduro trails, motocross circuits, and steep climbs. Experience instant electric torque, multi-link inverted suspension, and zero oil changes.',
  },
  'road-legal': {
    title: 'Road Legal Electric Dirt Bikes (L1e & L3e) | Type Approved UK/US',
    description:
      'Factory road-legal electric dirt bikes equipped with mirrors, indicators, headlights, and registration packages. Ride on road and trails legally.',
    heading: 'ROAD LEGAL DUAL-SPORT (L1e)',
    subheading:
      'Type-approved for 16+ riders with CBT or standard license. Dual-purpose all-terrain tires, full street lighting kits, and silent commuter efficiency.',
  },
  'kids-youth': {
    title: 'Kids & Youth Electric Dirt Bikes | Safe Speed Limiters (Ages 6-14)',
    description:
      'Purpose-built electric dirt bikes for kids and youth riders. Featuring adjustable throttle governors, safety disc brakes, and lightweight durable frames.',
    heading: 'KIDS & YOUTH ELECTRIC DIRT BIKES',
    subheading:
      'Safe, confidence-building electric dirt bikes designed for young champions aged 6 to 14. Adjustable power settings and zero hot exhaust hazards.',
  },
  'balance-bikes': {
    title: 'Kids Electric Balance Bikes | Ages 2 to 10 (Revvi & Stacyc)',
    description:
      'Lightweight electric balance bikes for toddlers and juniors. Progressive throttle control, lightweight alloy frames, and swappable lithium batteries.',
    heading: 'ELECTRIC BALANCE BIKES',
    subheading:
      'The ideal first step into two-wheeled riding. Ultra-lightweight frames, gentle power curves, and high-density battery packs for hours of fun.',
  },
};

export async function generateStaticParams() {
  const categories = Array.from(new Set(BIKE_PRODUCTS.map((b) => b.category)));
  return categories.map((cat) => ({
    category: cat,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category] || {
    title: `Electric Dirt Bikes — ${category.toUpperCase()}`,
    description: `Browse premier ${category} electric dirt bikes with nationwide insured shipping and warranty.`,
    heading: category.toUpperCase(),
    subheading: 'High-performance electric dirt bikes.',
  };

  const canonicalUrl = `/category/${category}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${meta.title} | ${SITE_NAME}`,
      description: meta.description,
      url: `${SITE_URL}${canonicalUrl}`,
      type: 'website',
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const bikes = BIKE_PRODUCTS.filter((b) => b.category === category);

  if (bikes.length === 0 && !CATEGORY_META[category]) {
    notFound();
  }

  const meta = CATEGORY_META[category] || {
    title: `Electric Dirt Bikes — ${category.toUpperCase()}`,
    description: `Browse premier ${category} electric dirt bikes.`,
    heading: `${category.toUpperCase()} DIRT BIKES`,
    subheading: 'Engineered for off-road excellence.',
  };

  const categoryLabel = bikes[0]?.categoryLabel || category;
  const itemListSchema = getItemListSchema(bikes, meta.heading);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Shop', url: '/shop' },
    { name: categoryLabel, url: `/category/${category}` },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="category-catalog-main" className="flex-1">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href="/shop" className="hover:text-slate-900 transition-colors">
                Shop
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">{categoryLabel}</span>
            </div>
          </nav>

          {/* Category Banner Hero */}
          <section className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <Zap className="w-3.5 h-3.5" />
                <span>{bikes.length} Models Available</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-mono">
                {meta.heading}
              </h1>
              <p className="mt-3 text-slate-400 max-w-3xl text-sm sm:text-base leading-relaxed">
                {meta.subheading}
              </p>
            </div>
          </section>

          {/* Product Listing */}
          <CategoryListingClient bikes={bikes} categoryLabel={categoryLabel} />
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
