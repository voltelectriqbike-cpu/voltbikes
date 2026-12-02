import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BIKE_PRODUCTS, BikeProduct } from '@/lib/bikes-data';
import { SITE_URL, SITE_NAME, getProductSchema, getBreadcrumbSchema } from '@/lib/seo';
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
import { ProductDetailClient } from '@/components/ProductDetailClient';
import {
  ChevronRight,
  ShieldCheck,
  Zap,
  Truck,
  RotateCcw,
  Star,
  Gauge,
  BatteryCharging,
  Layers,
  Award
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BIKE_PRODUCTS.map((bike) => ({
    slug: bike.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const bike = BIKE_PRODUCTS.find((b) => b.id === slug);

  if (!bike) {
    return {
      title: 'Product Not Found',
    };
  }

  const title = `${bike.brand} ${bike.name} — Electric Dirt Bike (${bike.topSpeed}, ${bike.range})`;
  const description = `${bike.description || bike.tagline} Order online with fast UK/US delivery, 2-year warranty, and 0% finance options.`;
  const canonicalUrl = `/product/${bike.id}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonicalUrl}`,
      type: 'website',
      images: [
        {
          url: bike.image,
          width: 1200,
          height: 800,
          alt: `${bike.brand} ${bike.name} Electric Dirt Bike`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [bike.image],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const bike = BIKE_PRODUCTS.find((b) => b.id === slug);

  if (!bike) {
    notFound();
  }

  const relatedBikes = BIKE_PRODUCTS.filter(
    (b) => b.id !== bike.id && (b.category === bike.category || b.brand === bike.brand)
  ).slice(0, 4);

  const productSchema = getProductSchema(bike);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Shop', url: '/shop' },
    { name: bike.categoryLabel, url: `/category/${bike.category}` },
    { name: bike.name, url: `/product/${bike.id}` },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="product-detail-main" className="flex-1">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500 overflow-x-auto whitespace-nowrap">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link href="/shop" className="hover:text-slate-900 transition-colors">
                Shop
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link
                href={`/category/${bike.category}`}
                className="hover:text-slate-900 transition-colors"
              >
                {bike.categoryLabel}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-900 font-bold truncate">{bike.name}</span>
            </div>
          </nav>

          {/* Interactive Client Product Section */}
          <ProductDetailClient bike={bike} relatedBikes={relatedBikes} />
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
