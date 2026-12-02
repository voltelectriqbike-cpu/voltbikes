import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FAQS_DATA } from '@/lib/bikes-data';
import { SITE_URL, SITE_NAME, getFAQPageSchema, getBreadcrumbSchema } from '@/lib/seo';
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
import { FAQPageClient } from '@/components/FAQPageClient';
import { ChevronRight, HelpCircle, PhoneCall, Mail, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ) | Electric Dirt Bikes UK & US',
  description:
    'Got questions about electric dirt bike range, battery charging, road legal compliance (L1e/L3e), warranty, and freight delivery? Find all answers here.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'Electric Dirt Bikes FAQ | Electric Volt Bikes',
    description:
      'Answers to common questions about Sur-Ron, Talaria, Stark Varg charging, road legality, maintenance, and nationwide delivery.',
    url: `${SITE_URL}/faq`,
    type: 'website',
  },
};

export default function FAQPage() {
  const faqSchema = getFAQPageSchema(FAQS_DATA);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'FAQ', url: '/faq' },
  ]);

  return (
    <CartProvider>
       
       

      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />

        <main id="faq-page-main" className="flex-1">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="bg-slate-50 border-b border-slate-200/80 py-3 px-4 sm:px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
              <Link href="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold">Frequently Asked Questions</span>
            </div>
          </nav>

          {/* Hero Banner */}
          <section className="bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#a3e635_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="max-w-4xl mx-auto relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Knowledge Base &amp; Support</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white font-mono">
                FREQUENTLY ASKED QUESTIONS
              </h1>
              <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Everything you need to know about battery care, road legal regulations, crated freight delivery, and manufacturer warranties.
              </p>
            </div>
          </section>

          {/* FAQ Interactive Client Component */}
          <FAQPageClient faqs={FAQS_DATA} />

          {/* Still Have Questions CTA */}
          <section className="py-12 bg-slate-50 border-t border-slate-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <h2 className="text-2xl font-black text-slate-950 font-mono tracking-tight">
                HAVE A SPECIFIC QUESTION ABOUT A BUILD?
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
                Our high-voltage motorcycle technicians are available Monday through Saturday to answer any technical or compatibility questions.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-mono font-bold text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Sales &amp; Support</span>
                </Link>
                <a
                  href="tel:+447473929335"
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-sm transition-all flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call +44 7473 929335</span>
                </a>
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
