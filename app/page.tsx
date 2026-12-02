import React from 'react';
import type { Metadata } from 'next';
import { CartProvider } from '@/lib/cart-context';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ShopSection } from '@/components/ShopSection';
import { FeaturedImageShowcase } from '@/components/FeaturedImageShowcase';
import { ProductCategories } from '@/components/ProductCategories';
import { FAQSection } from '@/components/FAQSection';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { TestRideModal } from '@/components/TestRideModal';
import { ContactModal } from '@/components/ContactModal';
import { LegalModal } from '@/components/LegalModal';
import { OrderSuccessModal } from '@/components/OrderSuccessModal';
import { ToastContainer } from '@/components/Toast';
import { BIKE_PRODUCTS, FAQS_DATA } from '@/lib/bikes-data';
import { getItemListSchema, getFAQPageSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Electric Volt Bikes — High-Performance Electric Dirt Bikes & Off-Road Motocross',
  description:
    'Explore high-performance electric dirt bikes from Sur-Ron, Talaria, Stark Varg, and KTM. Featuring instant PMSM torque, long-range swappable batteries, and nationwide crate delivery.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const featuredBikes = BIKE_PRODUCTS.slice(0, 4);
  const itemListSchema = getItemListSchema(
    featuredBikes,
    'Featured Electric Dirt Bikes'
  );
  const homeFaqSchema = getFAQPageSchema(FAQS_DATA.slice(0, 4));

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      <main id="volt-bikes-app" suppressHydrationWarning className="min-h-screen bg-white text-slate-900 flex flex-col">
        {/* Sticky Header & Nav */}
        <Header />

        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Featured Products (4) */}
        <ShopSection />

        {/* 3. Homepage Featured Image Showcase */}
        <FeaturedImageShowcase />

        {/* 4. Product Categories */}
        <ProductCategories />

        {/* 5. FAQs Section */}
        <FAQSection />

        {/* Footer & Legal Modals Triggers */}
        <Footer />

        {/* Global Slide-Overs & Modals */}
        <CartDrawer />
        <QuickViewModal />
        <TestRideModal />
        <ContactModal />
        <LegalModal />
        <OrderSuccessModal />
        <ToastContainer />
      </main>
    </CartProvider>
  );
}
