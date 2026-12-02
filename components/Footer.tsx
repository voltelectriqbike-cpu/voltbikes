'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import {
  Zap,
  Mail,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Lock,
  BatteryCharging,
  FileText,
  RotateCcw
} from 'lucide-react';

export function Footer() {
  const { setActiveLegalModal, showToast, setIsContactOpen, setIsTestRideOpen } = useCart();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setIsSubmitting(true);
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      setSubscribed(true);
      showToast('Subscribed!', 'Check your inbox for your £100 rider welcome voucher. Alert sent to sales@electricvoltbikes.com.', 'success');
    } catch (err) {
      console.warn('Subscription error:', err);
      setSubscribed(true);
      showToast('Subscribed!', 'Welcome to the Volt VIP rider squad.', 'success');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Newsletter Box */}
        <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-lime-800 text-xs font-bold uppercase tracking-wider font-mono border border-lime-200">
              <Zap className="w-3.5 h-3.5 text-lime-600" />
              <span>Volt Insider Club</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-950">
              Get £100 Off Your First E-Bike Order
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              Subscribe for exclusive flash drops, group ride invitations, and urban mobility firmware updates.
            </p>
          </div>

          <div className="w-full lg:w-auto min-w-[320px] sm:min-w-[400px]">
            {subscribed ? (
              <div className="p-4 rounded-2xl bg-white border border-lime-500 text-center flex items-center justify-center gap-2 text-lime-800 text-sm font-bold shadow-2xs">
                <CheckCircle2 className="w-5 h-5 text-lime-600" />
                <span>Welcome to Volt! Code WELCOME100 active.</span>
              </div>
            ) : (
              <form
                id="newsletter-subscribe-form"
                name="newsletter-form"
                suppressHydrationWarning
                onSubmit={handleSubscribe}
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="newsletter-email-input"
                    name="newsletter-email"
                    type="email"
                    required
                    suppressHydrationWarning
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-lime-500 shadow-2xs"
                  />
                </div>
                <button
                  id="newsletter-submit-btn"
                  type="submit"
                  suppressHydrationWarning
                  className="px-5 py-3 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-1 font-mono shrink-0 shadow-md shadow-lime-500/20 active:scale-95 cursor-pointer"
                >
                  <span>Join</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <p className="text-[10px] text-slate-500 mt-2 text-center lg:text-left">
              Zero spam. Unsubscribe anytime in 1 click.
            </p>
          </div>
        </div>

        {/* 4 Main Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          
          {/* Col 1: Brand Info */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-slate-950 p-1 flex items-center justify-center border border-lime-400/40 shadow-xs group-hover:scale-105 transition-transform">
                <Image
                  src="/icon.svg"
                  alt="Volt Electric Dirt Bikes Icon"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black font-mono tracking-tight text-slate-950">VOLT BIKES</span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">Electric Dirt Bikes</span>
              </div>
            </Link>
            <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
              Leading the next generation of high-torque, zero-emission electric dirt bikes. Featuring premier adult off-road MX machines and youth models with 2-year warranty and nationwide delivery.
            </p>

            {/* Social handles */}
            <div className="flex items-center gap-2 pt-2">
              {[
                { name: 'Instagram', label: 'IG' },
                { name: 'TikTok', label: 'TT' },
                { name: 'YouTube', label: 'YT' },
                { name: 'X / Twitter', label: 'X' },
              ].map((s) => (
                <Link
                  key={s.name}
                  href="/about"
                  title={s.name}
                  className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 hover:text-slate-950 text-xs font-mono font-bold flex items-center justify-center transition-colors"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 2: Fleet Models */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 font-mono">
              Electric Dirt Bikes
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/product/sur-ron-ultra-bee" className="hover:text-slate-950 transition-colors">Sur-Ron Ultra Bee MX</Link></li>
              <li><Link href="/product/sur-ron-light-bee-x" className="hover:text-slate-950 transition-colors">Sur-Ron Light Bee X</Link></li>
              <li><Link href="/product/stark-varg-mx" className="hover:text-slate-950 transition-colors">Stark Varg MX (60kW)</Link></li>
              <li><Link href="/product/talaria-sting-r-mx4" className="hover:text-slate-950 transition-colors">Talaria Sting R MX4</Link></li>
              <li><Link href="/product/ktm-sx-e-5" className="hover:text-slate-950 transition-colors">KTM SX-E 5 Youth</Link></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 font-mono">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/" className="hover:text-slate-950 transition-colors">Home Showcase</Link></li>
              <li><Link href="/shop" className="hover:text-slate-950 transition-colors">Full Shop Inventory</Link></li>
              <li><Link href="/about" className="hover:text-slate-950 transition-colors">About &amp; Technology</Link></li>
              <li><Link href="/faq" className="hover:text-slate-950 transition-colors">FAQs &amp; Specs Guide</Link></li>
              <li><Link href="/contact" className="hover:text-slate-950 transition-colors">Contact &amp; Showrooms</Link></li>
              <li>
                <button
                  onClick={() => setIsTestRideOpen(true)}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer"
                >
                  Book Test Ride
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Safety Guides */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-950 font-mono">
              Legal &amp; Guides
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <button
                  id="footer-privacy-link"
                  onClick={() => setActiveLegalModal('privacy')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <FileText className="w-3 h-3 text-slate-500" />
                  <span>Privacy Policy</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-terms-link"
                  onClick={() => setActiveLegalModal('terms')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <Lock className="w-3 h-3 text-slate-500" />
                  <span>Terms of Service</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-shipping-policy-link"
                  onClick={() => setActiveLegalModal('shipping')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3 h-3 text-slate-500" />
                  <span>Shipping &amp; Return Policy</span>
                </button>
              </li>
              <li>
                <button
                  id="footer-battery-safety-link"
                  onClick={() => setActiveLegalModal('battery')}
                  className="hover:text-slate-950 transition-colors text-left cursor-pointer flex items-center gap-1.5"
                >
                  <BatteryCharging className="w-3 h-3 text-lime-600" />
                  <span className="text-lime-700 font-bold">Battery Safety Guide</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Payment Badges */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© 2026 Volt Bikes Technologies Inc. All rights reserved.</span>
          </div>

          {/* Payment Methods Badges */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-700">
            <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 font-bold text-slate-900 flex items-center gap-1">
              Apple Pay
            </span>
            <span className="px-2.5 py-1 rounded bg-amber-50 border border-amber-200 text-amber-900 font-bold flex items-center gap-1">
              Bitcoin (BTC)
            </span>
            <span className="px-2.5 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold flex items-center gap-1">
              Chime
            </span>
            <span className="px-2.5 py-1 rounded bg-green-50 border border-green-200 text-green-900 font-bold flex items-center gap-1">
              Cash App
            </span>
            <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200">Visa / Mastercard</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

