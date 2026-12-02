import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SHOWROOMS_DATA } from '@/lib/bikes-data';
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
import { ContactPageClient } from '@/components/ContactPageClient';
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Electric Volt Bikes | Sales, Support & Showrooms',
  description:
    'Contact the Electric Volt Bikes technical advisory team. Visit our UK and US experience centers, book a test ride, or get bespoke custom build support.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Volt Bikes | Support & Showroom Hubs',
    description:
      'Reach our certified electric motocross specialists. Call +44 7473 929335 or email sales@electricvoltbikes.com.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE_URL}/contact/#contact`,
    url: `${SITE_URL}/contact`,
    name: `Contact ${SITE_NAME}`,
    description: 'Get in touch with our sales, technical support, and showroom demo team.',
    mainEntity: {
      '@type': 'Organization',
      name: SITE_NAME,
      telephone: '+44 7473 929335',
      email: 'sales@electricvoltbikes.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '450 Mission Street, Suite 100',
        addressLocality: 'San Francisco',
        addressRegion: 'CA',
        postalCode: '94105',
        addressCountry: 'US',
      },
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="contact-page-main" className="flex-1">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">Contact &amp; Showrooms</span>
            </div>
          </nav>

          {/* Hero Banner */}
          <section className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Expert Technical Advisory</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-mono">
                GET IN TOUCH WITH OUR TEAM
              </h1>
              <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Whether you need advice selecting the right electric dirt bike, have questions about road legality, or want to schedule a track test ride.
              </p>
            </div>
          </section>

          {/* Showroom Hubs Cards */}
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
            <h2 className="text-xl font-black text-slate-950 font-mono tracking-tight mb-6">
              OFFICIAL EXPERIENCE HUBS &amp; SERVICE CENTERS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SHOWROOMS_DATA.map((showroom, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="inline-block px-2 py-0.5 rounded-md bg-lime-500/10 text-lime-700 text-[10px] font-mono font-bold uppercase mb-2">
                      {showroom.status}
                    </div>
                    <h3 className="text-base font-bold text-slate-950 font-mono">{showroom.name}</h3>
                    <div className="mt-3 space-y-2 text-xs text-slate-600">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <span>{showroom.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                        <a href={`tel:${showroom.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-slate-950 font-bold">
                          {showroom.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>{showroom.hours}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Form Client Component */}
          <ContactPageClient />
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
